import axios, { AxiosInstance, AxiosError } from 'axios';
import config from '../config/env';
import { getAuthToken, removeAuthToken, removeUserInfo } from '../utils/storage';

const API_BASE_URL = config.API_BASE_URL;

class ApiService {
  private api: AxiosInstance;
  private onUnauthorized: (() => void) | null = null;

  setUnauthorizedHandler(handler: () => void) {
    this.onUnauthorized = handler;
  }

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      timeout: config.API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add token
    this.api.interceptors.request.use(
      async (config) => {
        const token = await getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.api.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          const requestUrl = error.config?.url ?? '';
          const isAuthRequest =
            requestUrl.includes('/auth/login') || requestUrl.includes('/auth/register');
          if (!isAuthRequest) {
            await removeAuthToken();
            await removeUserInfo();
            this.onUnauthorized?.();
          }
        }
        return Promise.reject(error);
      }
    );
  }

  // Authentication endpoints
  async register(data: { name: string; email: string; password: string }) {
    return this.api.post('/auth/register', data);
  }

  async login(data: { email: string; password: string }) {
    return this.api.post('/auth/login', data);
  }

  async getProfile() {
    return this.api.get('/auth/profile');
  }

  // Expense endpoints
  async getExpenses(filters?: any) {
    return this.api.get('/expenses', { params: filters });
  }

  async getExpenseById(id: string) {
    return this.api.get(`/expenses/${id}`);
  }

  async createExpense(data: any) {
    return this.api.post('/expenses', data);
  }

  async updateExpense(id: string, data: any) {
    return this.api.put(`/expenses/${id}`, data);
  }

  async deleteExpense(id: string) {
    return this.api.delete(`/expenses/${id}`);
  }

  // Category endpoints
  async getCategories() {
    return this.api.get('/categories');
  }

  async createCategory(data: { name: string; color: string; icon?: string }) {
    return this.api.post('/categories', data);
  }

  // Analytics endpoints
  async getExpenseStats(filters?: any) {
    return this.api.get('/expenses/stats', { params: filters });
  }
}

export default new ApiService();
