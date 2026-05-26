export const MESSAGES = {
  // Success messages
  LOGIN_SUCCESS: 'Login successful!',
  SIGNUP_SUCCESS: 'Account created successfully!',
  LOGOUT_SUCCESS: 'Logged out successfully!',
  EXPENSE_CREATED: 'Expense added successfully!',
  EXPENSE_UPDATED: 'Expense updated successfully!',
  EXPENSE_DELETED: 'Expense deleted successfully!',
  
  // Error messages
  INVALID_EMAIL: 'Please enter a valid email address',
  PASSWORD_TOO_SHORT: 'Password must be at least 6 characters',
  PASSWORDS_NOT_MATCH: 'Passwords do not match',
  REQUIRED_FIELD: 'This field is required',
  INVALID_AMOUNT: 'Amount must be greater than 0',
  INVALID_CREDENTIALS: 'Invalid email or password',
  EMAIL_ALREADY_EXISTS: 'Email already registered',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  SOMETHING_WENT_WRONG: 'Something went wrong. Please try again.',
  
  // Info messages
  LOADING: 'Loading...',
  NO_EXPENSES: 'No expenses found',
  PULL_TO_REFRESH: 'Pull to refresh',
  RETRY: 'Retry',
  
  // Confirmation messages
  DELETE_CONFIRMATION: 'Are you sure you want to delete this expense?',
  LOGOUT_CONFIRMATION: 'Are you sure you want to logout?',
};

export const PLACEHOLDER = {
  EMAIL: 'Enter your email',
  PASSWORD: 'Enter your password',
  NAME: 'Enter your name',
  TITLE: 'Expense title',
  AMOUNT: 'Amount',
  NOTE: 'Add a note (optional)',
};
