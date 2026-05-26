import React, { createContext, ReactNode, useReducer, useCallback, useRef } from 'react';
import { expenseReducer, EXPENSE_ACTIONS, ExpenseAction } from '../reducers/expenseReducer';
import { ExpenseState, Expense, Category, CreateExpenseData, UpdateExpenseData } from '../types';
import apiService from '../api/apiService';
import { normalizeExpense } from '../utils/validators';

interface FetchExpensesOptions {
  silent?: boolean;
  /** Run even if another fetch is in progress (e.g. right after create) */
  force?: boolean;
}

interface ExpenseContextType extends ExpenseState {
  fetchExpenses: (filters?: any, options?: FetchExpensesOptions) => Promise<void>;
  fetchExpenseById: (id: string) => Promise<Expense | null>;
  createExpense: (data: CreateExpenseData) => Promise<void>;
  updateExpense: (id: string, data: CreateExpenseData) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  selectExpense: (expense: Expense | null) => void;
  fetchCategories: () => Promise<void>;
  filterExpenses: (filters: any) => void;
  clearError: () => void;
}

export const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

interface ExpenseProviderProps {
  children: ReactNode;
}

export const ExpenseProvider: React.FC<ExpenseProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(expenseReducer, {
    expenses: [],
    filteredExpenses: [],
    isLoading: false,
    error: null,
    selectedExpense: null,
    totalExpenses: 0,
    categories: [],
  });

  const fetchInFlightRef = useRef(false);

  // Fetch all expenses
  const fetchExpenses = useCallback(async (filters?: any, options?: FetchExpensesOptions) => {
    if (fetchInFlightRef.current && !options?.force) {
      return;
    }
    fetchInFlightRef.current = true;

    if (!options?.silent) {
      dispatch({ type: EXPENSE_ACTIONS.SET_LOADING, payload: true });
    }

    try {
      const response = await apiService.getExpenses(filters);
      const rawExpenses = response.data.data || response.data;
      const expenses = Array.isArray(rawExpenses)
        ? rawExpenses.map((e) => normalizeExpense(e))
        : [];
      dispatch({
        type: EXPENSE_ACTIONS.SET_EXPENSES,
        payload: expenses,
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch expenses';
      dispatch({
        type: EXPENSE_ACTIONS.SET_ERROR,
        payload: errorMessage,
      });
    } finally {
      fetchInFlightRef.current = false;
    }
  }, []);

  const fetchExpenseById = useCallback(async (id: string): Promise<Expense | null> => {
    try {
      const response = await apiService.getExpenseById(id);
      const raw = response.data.data || response.data;
      const expense = normalizeExpense(raw) as Expense;
      dispatch({ type: EXPENSE_ACTIONS.UPSERT_EXPENSE, payload: expense });
      return expense;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to load expense';
      dispatch({
        type: EXPENSE_ACTIONS.SET_ERROR,
        payload: errorMessage,
      });
      return null;
    }
  }, []);

  // Create expense
  const createExpense = useCallback(
    async (data: CreateExpenseData) => {
      try {
        const response = await apiService.createExpense(data);
        const raw = response.data.data || response.data;
        const newExpense = normalizeExpense(raw) as Expense;

        if (!newExpense.id) {
          throw new Error('Server did not return an expense id');
        }

        dispatch({
          type: EXPENSE_ACTIONS.ADD_EXPENSE,
          payload: newExpense,
        });

        // Sync full list from server so a later focus-fetch cannot drop new rows
        await fetchExpenses(undefined, { silent: true, force: true });
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || 'Failed to create expense';
        dispatch({
          type: EXPENSE_ACTIONS.SET_ERROR,
          payload: errorMessage,
        });
        throw new Error(errorMessage);
      }
    },
    [fetchExpenses]
  );

  // Update expense
  const updateExpense = useCallback(async (id: string, data: CreateExpenseData) => {
    try {
      const response = await apiService.updateExpense(id, data);
      const updatedExpense = response.data.data || response.data;
      dispatch({
        type: EXPENSE_ACTIONS.UPDATE_EXPENSE,
        payload: normalizeExpense(updatedExpense),
      });
      await fetchExpenses(undefined, { silent: true });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to update expense';
      dispatch({
        type: EXPENSE_ACTIONS.SET_ERROR,
        payload: errorMessage,
      });
      throw new Error(errorMessage);
    }
  }, [fetchExpenses]);

  // Delete expense
  const deleteExpense = useCallback(async (id: string) => {
    try {
      await apiService.deleteExpense(id);
      dispatch({
        type: EXPENSE_ACTIONS.DELETE_EXPENSE,
        payload: id,
      });
      await fetchExpenses(undefined, { silent: true });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to delete expense';
      dispatch({
        type: EXPENSE_ACTIONS.SET_ERROR,
        payload: errorMessage,
      });
      throw error;
    }
  }, [fetchExpenses]);

  // Select expense
  const selectExpense = useCallback((expense: Expense | null) => {
    dispatch({
      type: EXPENSE_ACTIONS.SET_SELECTED_EXPENSE,
      payload: expense,
    });
  }, []);

  // Fetch categories
  const fetchCategories = useCallback(async () => {
    try {
      const response = await apiService.getCategories();
      const categories = response.data.data || response.data;
      dispatch({
        type: EXPENSE_ACTIONS.SET_CATEGORIES,
        payload: categories,
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch categories';
      dispatch({
        type: EXPENSE_ACTIONS.SET_ERROR,
        payload: errorMessage,
      });
    }
  }, []);

  // Filter expenses
  const filterExpenses = useCallback((filters: any) => {
    const filtered = state.expenses.filter((expense) => {
      if (filters.categoryId && expense.categoryId !== filters.categoryId) {
        return false;
      }
      if (filters.paymentMethod && expense.paymentMethod !== filters.paymentMethod) {
        return false;
      }
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        if (!expense.title.toLowerCase().includes(query)) {
          return false;
        }
      }
      return true;
    });

    dispatch({
      type: EXPENSE_ACTIONS.FILTER_EXPENSES,
      payload: filtered,
    });
  }, [state.expenses]);

  // Clear error
  const clearError = useCallback(() => {
    dispatch({ type: EXPENSE_ACTIONS.CLEAR_ERROR });
  }, []);

  const value: ExpenseContextType = {
    ...state,
    fetchExpenses,
    fetchExpenseById,
    createExpense,
    updateExpense,
    deleteExpense,
    selectExpense,
    fetchCategories,
    filterExpenses,
    clearError,
  };

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
};
