// User types
export interface User {
  id: string;
  name: string;
  email: string;
  token?: string;
  createdAt?: string;
}

// Authentication types
export interface AuthCredentials {
  email: string;
  password: string;
}

export interface SignUpData extends AuthCredentials {
  name: string;
  confirmPassword?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Expense types
export interface Expense {
  id: string;
  title: string;
  amount: number;
  categoryId: string;
  categoryName: string;
  date: string;
  note: string;
  paymentMethod: string;
  userId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExpenseData {
  title: string;
  amount: number;
  categoryId: string;
  categoryName: string;
  date: string;
  note: string;
  paymentMethod: string;
}

export interface UpdateExpenseData extends CreateExpenseData {
  id: string;
}

// Category types
export interface Category {
  id: string;
  name: string;
  color: string;
  icon?: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// State types
export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

export interface ExpenseState {
  expenses: Expense[];
  filteredExpenses: Expense[];
  isLoading: boolean;
  error: string | null;
  selectedExpense: Expense | null;
  totalExpenses: number;
  categories: Category[];
}

export interface FilterState {
  categoryId?: string;
  startDate?: string;
  endDate?: string;
  paymentMethod?: string;
  searchQuery?: string;
}
