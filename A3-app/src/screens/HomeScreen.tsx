import React, { useCallback, useState } from 'react';
import { View, StyleSheet, Text, RefreshControl, FlatList, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useExpenses } from '../hooks/useExpenses';
import { Loading, EmptyState, ExpenseItem, AddExpenseFab } from '../components';
import { COLORS } from '../constants/colors';
import { formatCurrency, calculateTotal } from '../utils/validators';

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { expenses, isLoading, fetchExpenses } = useExpenses();
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      fetchExpenses(undefined, { silent: true });
    }, [fetchExpenses])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchExpenses();
    setRefreshing(false);
  };

  const totalAmount = calculateTotal(expenses.slice(0, 5));

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.lightBg,
    },
    header: {
      backgroundColor: COLORS.primary,
      padding: 20,
      paddingTop: 40,
    },
    greeting: {
      fontSize: 24,
      fontWeight: '700',
      color: COLORS.white,
      marginBottom: 4,
    },
    dateText: {
      fontSize: 12,
      color: 'rgba(255, 255, 255, 0.85)',
    },
    summary: {
      marginHorizontal: 20,
      marginTop: -20,
      marginBottom: 20,
    },
    summaryCard: {
      backgroundColor: COLORS.secondary,
      borderRadius: 12,
      padding: 20,
      shadowColor: COLORS.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4,
    },
    summaryLabel: {
      fontSize: 14,
      color: 'rgba(255, 255, 255, 0.9)',
      marginBottom: 8,
    },
    summaryAmount: {
      fontSize: 32,
      fontWeight: '700',
      color: COLORS.white,
    },
    content: {
      flex: 1,
      paddingHorizontal: 20,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: COLORS.textPrimary,
    },
    addButton: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 16,
      backgroundColor: COLORS.primary,
    },
    addButtonText: {
      fontSize: 14,
      fontWeight: '600',
      color: COLORS.white,
    },
  });

  const goToAddExpense = () => navigation.navigate('AddExpense');

  if (isLoading && expenses.length === 0) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Dashboard</Text>
        <Text style={styles.dateText}>{new Date().toLocaleDateString()}</Text>
      </View>

      <View style={styles.summary}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>This Month's Expenses</Text>
          <Text style={styles.summaryAmount}>{formatCurrency(totalAmount)}</Text>
        </View>
      </View>

      <View style={styles.content}>
        {expenses.length === 0 ? (
          <EmptyState
            icon="📭"
            title="No Expenses"
            message="Start by adding your first expense"
            actionText="Add Expense"
            onAction={goToAddExpense}
          />
        ) : (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Expenses</Text>
              <TouchableOpacity style={styles.addButton} onPress={goToAddExpense}>
                <Text style={styles.addButtonText}>+ Add</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={expenses.slice(0, 5)}
              keyExtractor={(item, index) => item.id || `expense-${index}`}
              renderItem={({ item }) => (
                <ExpenseItem
                  expense={item}
                  onPress={() => {
                    navigation.navigate('ExpenseDetail', { expenseId: item.id });
                  }}
                />
              )}
              scrollEnabled={false}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
            />
          </>
        )}
      </View>

      <AddExpenseFab onPress={goToAddExpense} />
    </View>
  );
};

export default HomeScreen;
