import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTH_TOKEN_KEY = 'auth_token';
const USER_INFO_KEY = 'user_info';
const EXPENSES_KEY = 'expenses_list';
const FILTERS_KEY = 'expense_filters';

// Auth Storage
export const saveAuthToken = async (token: string | null | undefined): Promise<void> => {
  try {
    if (!token) {
      await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
      return;
    }
    await AsyncStorage.setItem(AUTH_TOKEN_KEY, token);
  } catch (error) {
    console.error('Error saving auth token:', error);
  }
};

export const getAuthToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(AUTH_TOKEN_KEY);
  } catch (error) {
    console.error('Error retrieving auth token:', error);
    return null;
  }
};

export const removeAuthToken = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
  } catch (error) {
    console.error('Error removing auth token:', error);
  }
};

// User Info Storage
export const saveUserInfo = async (userInfo: any): Promise<void> => {
  try {
    if (userInfo == null) {
      await AsyncStorage.removeItem(USER_INFO_KEY);
      return;
    }
    await AsyncStorage.setItem(USER_INFO_KEY, JSON.stringify(userInfo));
  } catch (error) {
    console.error('Error saving user info:', error);
  }
};

export const getUserInfo = async (): Promise<any | null> => {
  try {
    const data = await AsyncStorage.getItem(USER_INFO_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error retrieving user info:', error);
    return null;
  }
};

export const removeUserInfo = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(USER_INFO_KEY);
  } catch (error) {
    console.error('Error removing user info:', error);
  }
};

// Expenses Cache
export const saveExpensesCache = async (expenses: any[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
  } catch (error) {
    console.error('Error saving expenses cache:', error);
  }
};

export const getExpensesCache = async (): Promise<any[] | null> => {
  try {
    const data = await AsyncStorage.getItem(EXPENSES_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error retrieving expenses cache:', error);
    return null;
  }
};

// Filters Storage
export const saveFilters = async (filters: any): Promise<void> => {
  try {
    await AsyncStorage.setItem(FILTERS_KEY, JSON.stringify(filters));
  } catch (error) {
    console.error('Error saving filters:', error);
  }
};

export const getFilters = async (): Promise<any | null> => {
  try {
    const data = await AsyncStorage.getItem(FILTERS_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error retrieving filters:', error);
    return null;
  }
};

// Clear all storage
export const clearAllStorage = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([AUTH_TOKEN_KEY, USER_INFO_KEY, EXPENSES_KEY, FILTERS_KEY]);
  } catch (error) {
    console.error('Error clearing storage:', error);
  }
};
