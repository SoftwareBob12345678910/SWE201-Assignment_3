import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/colors';
import { formatCurrency, formatDate } from '../utils/validators';

interface ExpenseItemProps {
  expense: any;
  onPress: () => void;
  onLongPress?: () => void;
}

const ExpenseItem: React.FC<ExpenseItemProps> = ({
  expense,
  onPress,
  onLongPress,
}) => {
  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.white,
      borderRadius: 12,
      padding: 12,
      marginBottom: 8,
      borderLeftWidth: 4,
      borderLeftColor: expense.categoryName ? '#FF6B6B' : COLORS.secondary,
    },
    icon: {
      fontSize: 32,
      marginRight: 12,
    },
    content: {
      flex: 1,
    },
    title: {
      fontSize: 16,
      fontWeight: '600',
      color: COLORS.textPrimary,
      marginBottom: 4,
    },
    category: {
      fontSize: 12,
      color: COLORS.textSecondary,
    },
    amount: {
      fontSize: 18,
      fontWeight: '700',
      color: COLORS.error,
    },
    date: {
      fontSize: 12,
      color: COLORS.textLight,
      marginTop: 4,
    },
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.7}
    >
      <Text style={styles.icon}>💰</Text>
      <View style={styles.content}>
        <Text style={styles.title}>{expense.title}</Text>
        <Text style={styles.category}>{expense.categoryName}</Text>
        <Text style={styles.date}>{formatDate(expense.date)}</Text>
      </View>
      <Text style={styles.amount}>{formatCurrency(expense.amount)}</Text>
    </TouchableOpacity>
  );
};

export default ExpenseItem;
