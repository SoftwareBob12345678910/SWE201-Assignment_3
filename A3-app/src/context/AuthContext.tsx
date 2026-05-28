import React, { createContext, ReactNode, useReducer, useCallback, useEffect } from 'react';
import { authReducer, AUTH_ACTIONS, AuthAction } from '../reducers/authReducer';
import { AuthState, User, AuthCredentials, SignUpData } from '../types';
import apiService from '../api/apiService';
import { saveAuthToken, removeAuthToken, saveUserInfo, removeUserInfo, getAuthToken, getUserInfo } from '../utils/storage';

interface AuthContextType extends AuthState {
  login: (credentials: AuthCredentials) => Promise<void>;
  signup: (data: SignUpData) => Promise<void>;
  logout: () => Promise<void>;
  restoreToken: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    token: null,
    isLoading: false,
    error: null,
    isAuthenticated: false,
  });

  // Restore token on app startup
  const restoreToken = useCallback(async () => {
    dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
    try {
      const token = await getAuthToken();
      const userInfo = await getUserInfo();
      
      if (token && userInfo) {
        dispatch({
          type: AUTH_ACTIONS.RESTORE_TOKEN,
          payload: { user: userInfo, token },
        });
      } else {
        // No token found, just clear loading
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
      }
    } catch (error) {
      console.error('Token restore error:', error);
      // Clear loading on error
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
    }
  }, []);

  // Login function
  const login = useCallback(async (credentials: AuthCredentials) => {
    dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
    try {
      const response = await apiService.login(credentials);
      const { user, token } = response.data.data;
      
      // Save token and user info before dispatching
      await saveAuthToken(token);
      await saveUserInfo(user);
      
      // Dispatch login success
      dispatch({
        type: AUTH_ACTIONS.LOGIN_SUCCESS,
        payload: { user, token },
      });
    } catch (error: any) {
      console.error('Login error:', error);
      const errorMessage = error.response?.data?.message || 'Login failed. Please try again.';
      dispatch({
        type: AUTH_ACTIONS.SET_ERROR,
        payload: errorMessage,
      });
      throw error;
    }
  }, []);

  // Signup function
  const signup = useCallback(async (data: SignUpData) => {
    dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
    try {
      const { name, email, password } = data;
      const response = await apiService.register({ name, email, password });
      const { user, token } = response.data.data;
      
      // Save token and user info before dispatching
      await saveAuthToken(token);
      await saveUserInfo(user);
      
      dispatch({
        type: AUTH_ACTIONS.SIGNUP_SUCCESS,
        payload: { user, token },
      });
    } catch (error: any) {
      console.error('Signup error:', error);
      const errorMessage = error.response?.data?.message || 'Signup failed. Please try again.';
      dispatch({
        type: AUTH_ACTIONS.SET_ERROR,
        payload: errorMessage,
      });
      throw error;
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    try {
      const token = await getAuthToken();
      if (!token) return;

      const response = await apiService.getProfile();
      const user = response.data.data;
      await saveUserInfo(user);
      dispatch({ type: AUTH_ACTIONS.UPDATE_USER, payload: user });
    } catch {
      // Profile refresh is best-effort when screen gains focus
    }
  }, []);

  // Logout function
  const logout = useCallback(async () => {
    dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
    try {
      await removeAuthToken();
      await removeUserInfo();
      dispatch({ type: AUTH_ACTIONS.LOGOUT });
    } catch (error) {
      dispatch({
        type: AUTH_ACTIONS.SET_ERROR,
        payload: 'Logout failed',
      });
    }
  }, []);

  // Restore token on mount and handle expired sessions
  useEffect(() => {
    restoreToken();
    apiService.setUnauthorizedHandler(() => {
      dispatch({ type: AUTH_ACTIONS.LOGOUT });
    });
  }, [restoreToken]);

  const value: AuthContextType = {
    ...state,
    login,
    signup,
    logout,
    restoreToken,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
