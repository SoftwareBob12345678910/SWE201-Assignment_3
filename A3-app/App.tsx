import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AuthProvider } from './src/context/AuthContext';
import { ExpenseProvider } from './src/context/ExpenseContext';
import RootNavigator from './src/navigation/RootNavigator';
import SplashScreen from './src/screens/SplashScreen';
import { useAuth } from './src/hooks';
import { useExpenses } from './src/hooks/useExpenses';
import { COLORS } from './src/constants/colors';

const AppContent = () => {
  const { isLoading, isAuthenticated } = useAuth();
  const { fetchExpenses } = useExpenses();

  useEffect(() => {
    if (isAuthenticated) {
      fetchExpenses();
    }
  }, [isAuthenticated, fetchExpenses]);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <>
      <StatusBar style="dark" />
      <RootNavigator isLoading={isLoading} />
    </>
  );
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: COLORS.lightBg }}>
      <SafeAreaProvider>
        <AuthProvider>
          <ExpenseProvider>
            <AppContent />
          </ExpenseProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
