import React, { useCallback, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  FlatList,
  RefreshControl,
  TextInput,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useExpenses } from '../hooks/useExpenses';
import { Loading, EmptyState, ExpenseItem, AddExpenseFab } from '../components';
import { COLORS } from '../constants/colors';
import { EXPENSE_CATEGORIES } from '../constants/payment';
import { formatCurrency, calculateTotal } from '../utils/validators';

interface ExpenseListScreenProps {
  navigation: any;
}

const ExpenseListScreen: React.FC<ExpenseListScreenProps> = ({ navigation }) => {
  const { expenses, isLoading, fetchExpenses } = useExpenses();
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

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

  const goToAddExpense = () => navigation.navigate('AddExpense');

  const displayedExpenses = expenses.filter((expense) => {
    if (searchQuery && !expense.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (selectedCategory && expense.categoryId !== selectedCategory) {
      return false;
    }
    return true;
  });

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
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: COLORS.white,
      marginBottom: 4,
    },
    totalExpenses: {
      fontSize: 12,
      color: 'rgba(255, 255, 255, 0.85)',
    },
    searchContainer: {
      marginHorizontal: 20,
      marginTop: 16,
      marginBottom: 16,
    },
    searchInput: {
      backgroundColor: COLORS.white,
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 10,
      fontSize: 14,
      color: COLORS.textPrimary,
      borderWidth: 1,
      borderColor: COLORS.border,
    },
    filterContainer: {
      marginHorizontal: 20,
      marginBottom: 16,
      flexDirection: 'row',
      gap: 8,
    },
    filterButton: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: COLORS.primary,
      backgroundColor: COLORS.white,
    },
    filterButtonText: {
      fontSize: 12,
      fontWeight: '500',
      color: COLORS.primaryDark,
    },
    filterButtonActive: {
      backgroundColor: COLORS.primary,
      borderColor: COLORS.primary,
    },
    filterButtonTextActive: {
      color: COLORS.white,
    },
    content: {
      flex: 1,
      paddingHorizontal: 20,
    },
  });

  if (isLoading && expenses.length === 0) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>All Expenses</Text>
        <Text style={styles.totalExpenses}>
          Total: {formatCurrency(calculateTotal(displayedExpenses))}
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search expenses..."
          placeholderTextColor={COLORS.textLight}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
      >
        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedCategory === null && styles.filterButtonActive,
          ]}
          onPress={() => setSelectedCategory(null)}
        >
          <Text
            style={[
              styles.filterButtonText,
              selectedCategory === null && styles.filterButtonTextActive,
            ]}
          >
            All
          </Text>
        </TouchableOpacity>
        {EXPENSE_CATEGORIES.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.filterButton,
              selectedCategory === String(category.id) && styles.filterButtonActive,
            ]}
            onPress={() => setSelectedCategory(String(category.id))}
          >
            <Text
              style={[
                styles.filterButtonText,
                selectedCategory === String(category.id) &&
                  styles.filterButtonTextActive,
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.content}>
        {displayedExpenses.length === 0 ? (
          <EmptyState
            icon="📭"
            title="No Expenses Found"
            message="Try adjusting your filters or add a new expense"
            actionText="Add Expense"
            onAction={goToAddExpense}
          />
        ) : (
          <FlatList
            data={displayedExpenses}
            keyExtractor={(item, index) => item.id || `expense-${index}`}
            renderItem={({ item }) => (
              <ExpenseItem
                expense={item}
                onPress={() => {
                  navigation.navigate('ExpenseDetail', { expenseId: item.id });
                }}
              />
            )}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          />
        )}
      </View>

      <AddExpenseFab onPress={goToAddExpense} />
    </View>
  );
};

export default ExpenseListScreen;
