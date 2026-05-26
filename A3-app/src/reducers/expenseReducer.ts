import { ExpenseState, Expense, Category } from '../types';

export const EXPENSE_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_EXPENSES: 'SET_EXPENSES',
  ADD_EXPENSE: 'ADD_EXPENSE',
  UPDATE_EXPENSE: 'UPDATE_EXPENSE',
  DELETE_EXPENSE: 'DELETE_EXPENSE',
  SET_SELECTED_EXPENSE: 'SET_SELECTED_EXPENSE',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SET_CATEGORIES: 'SET_CATEGORIES',
  FILTER_EXPENSES: 'FILTER_EXPENSES',
  SET_TOTAL_EXPENSES: 'SET_TOTAL_EXPENSES',
  UPSERT_EXPENSE: 'UPSERT_EXPENSE',
};

const initialState: ExpenseState = {
  expenses: [],
  filteredExpenses: [],
  isLoading: false,
  error: null,
  selectedExpense: null,
  totalExpenses: 0,
  categories: [],
};

export type ExpenseAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_EXPENSES'; payload: Expense[] }
  | { type: 'ADD_EXPENSE'; payload: Expense }
  | { type: 'UPDATE_EXPENSE'; payload: Expense }
  | { type: 'DELETE_EXPENSE'; payload: string }
  | { type: 'SET_SELECTED_EXPENSE'; payload: Expense | null }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' }
  | { type: 'SET_CATEGORIES'; payload: Category[] }
  | { type: 'FILTER_EXPENSES'; payload: Expense[] }
  | { type: 'SET_TOTAL_EXPENSES'; payload: number }
  | { type: 'UPSERT_EXPENSE'; payload: Expense };

export const expenseReducer = (state: ExpenseState = initialState, action: ExpenseAction): ExpenseState => {
  switch (action.type) {
    case EXPENSE_ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };

    case EXPENSE_ACTIONS.SET_EXPENSES:
      const total = action.payload.reduce((sum, exp) => sum + exp.amount, 0);
      return {
        ...state,
        expenses: action.payload,
        filteredExpenses: action.payload,
        totalExpenses: total,
        isLoading: false,
        error: null,
      };

    case EXPENSE_ACTIONS.ADD_EXPENSE: {
      const alreadyExists =
        action.payload.id &&
        state.expenses.some((e) => e.id === action.payload.id);
      if (alreadyExists) {
        return { ...state, isLoading: false, error: null };
      }
      return {
        ...state,
        expenses: [action.payload, ...state.expenses],
        filteredExpenses: [action.payload, ...state.filteredExpenses],
        totalExpenses: state.totalExpenses + action.payload.amount,
        isLoading: false,
        error: null,
      };
    }

    case EXPENSE_ACTIONS.UPDATE_EXPENSE:
      const oldExpense = state.expenses.find(e => e.id === action.payload.id);
      const amountDiff = action.payload.amount - (oldExpense?.amount || 0);
      
      return {
        ...state,
        expenses: state.expenses.map(e => e.id === action.payload.id ? action.payload : e),
        filteredExpenses: state.filteredExpenses.map(e => e.id === action.payload.id ? action.payload : e),
        totalExpenses: state.totalExpenses + amountDiff,
        isLoading: false,
      };

    case EXPENSE_ACTIONS.DELETE_EXPENSE:
      const expenseToDelete = state.expenses.find(e => e.id === action.payload);
      return {
        ...state,
        expenses: state.expenses.filter(e => e.id !== action.payload),
        filteredExpenses: state.filteredExpenses.filter(e => e.id !== action.payload),
        totalExpenses: state.totalExpenses - (expenseToDelete?.amount || 0),
        isLoading: false,
        error: null,
      };

    case EXPENSE_ACTIONS.SET_SELECTED_EXPENSE:
      return {
        ...state,
        selectedExpense: action.payload,
      };

    case EXPENSE_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };

    case EXPENSE_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    case EXPENSE_ACTIONS.SET_CATEGORIES:
      return {
        ...state,
        categories: action.payload,
      };

    case EXPENSE_ACTIONS.FILTER_EXPENSES:
      return {
        ...state,
        filteredExpenses: action.payload,
      };

    case EXPENSE_ACTIONS.SET_TOTAL_EXPENSES:
      return {
        ...state,
        totalExpenses: action.payload,
      };

    case EXPENSE_ACTIONS.UPSERT_EXPENSE: {
      const exists = state.expenses.some((e) => e.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          expenses: state.expenses.map((e) =>
            e.id === action.payload.id ? action.payload : e
          ),
          filteredExpenses: state.filteredExpenses.map((e) =>
            e.id === action.payload.id ? action.payload : e
          ),
        };
      }
      return {
        ...state,
        expenses: [action.payload, ...state.expenses],
        filteredExpenses: [action.payload, ...state.filteredExpenses],
        totalExpenses: state.totalExpenses + action.payload.amount,
      };
    }

    default:
      return state;
  }
};
