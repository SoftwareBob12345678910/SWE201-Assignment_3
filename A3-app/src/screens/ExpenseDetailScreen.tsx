import React, { useCallback, useRef, useState } from 'react';
import { View, ScrollView, StyleSheet, Text } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useExpenses } from '../hooks/useExpenses';
import { Button, Card, Loading, ConfirmDialog, Toast, EmptyState } from '../components';
import { COLORS } from '../constants/colors';
import { formatCurrency, formatDate } from '../utils/validators';
import { MESSAGES } from '../constants/messages';

interface ExpenseDetailScreenProps {
  route: any;
  navigation: any;
}

const ExpenseDetailScreen: React.FC<ExpenseDetailScreenProps> = ({ route, navigation }) => {
  const { expenseId } = route.params;
  const { expenses, deleteExpense, fetchExpenseById } = useExpenses();
  const [expense, setExpense] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [deleting, setDeleting] = useState(false);

  const expensesRef = useRef(expenses);
  expensesRef.current = expenses;

  const fetchExpenseByIdRef = useRef(fetchExpenseById);
  fetchExpenseByIdRef.current = fetchExpenseById;

  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadExpense = async () => {
        setLoading(true);
        const cached = expensesRef.current.find((e) => e.id === expenseId);
        const data = cached ?? (await fetchExpenseByIdRef.current(expenseId));
        if (active) {
          setExpense(data);
          setLoading(false);
        }
      };

      loadExpense();

      return () => {
        active = false;
      };
    }, [expenseId])
  );

  const handleDelete = async () => {
    setDeleteConfirmVisible(false);
    setDeleting(true);
    try {
      await deleteExpense(expenseId);
      setToastMessage(MESSAGES.EXPENSE_DELETED);
      setToastVisible(true);
      setTimeout(() => {
        navigation.goBack();
      }, 1500);
    } catch (error: any) {
      setToastMessage(error.message || MESSAGES.SOMETHING_WENT_WRONG);
      setToastVisible(true);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (!expense) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.lightBg }}>
        <EmptyState
          icon="❓"
          title="Expense Not Found"
          message="This expense may have been deleted."
          actionText="Go Back"
          onAction={() => navigation.goBack()}
        />
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.lightBg,
    },
    header: {
      backgroundColor: COLORS.primary,
      padding: 20,
      paddingTop: 40,
      paddingBottom: 30,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: COLORS.white,
      marginBottom: 8,
    },
    amount: {
      fontSize: 32,
      fontWeight: '700',
      color: COLORS.white,
    },
    content: {
      flex: 1,
      padding: 20,
    },
    detailRow: {
      marginBottom: 20,
    },
    label: {
      fontSize: 12,
      fontWeight: '600',
      color: COLORS.textSecondary,
      marginBottom: 4,
      textTransform: 'uppercase',
    },
    value: {
      fontSize: 16,
      fontWeight: '500',
      color: COLORS.textPrimary,
    },
    actions: {
      padding: 20,
      gap: 12,
      borderTopWidth: 1,
      borderTopColor: COLORS.border,
      backgroundColor: COLORS.white,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{expense.title}</Text>
        <Text style={styles.amount}>{formatCurrency(expense.amount)}</Text>
      </View>

      <ScrollView style={styles.content}>
        <Card>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Category</Text>
            <Text style={styles.value}>{expense.categoryName || '—'}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Payment Method</Text>
            <Text style={styles.value}>{expense.paymentMethod || '—'}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>{formatDate(expense.date)}</Text>
          </View>

          {expense.note ? (
            <View style={styles.detailRow}>
              <Text style={styles.label}>Note</Text>
              <Text style={styles.value}>{expense.note}</Text>
            </View>
          ) : null}

          <View style={styles.detailRow}>
            <Text style={styles.label}>Created</Text>
            <Text style={styles.value}>{formatDate(expense.createdAt)}</Text>
          </View>
        </Card>
      </ScrollView>

      <View style={styles.actions}>
        <Button
          title="Edit Expense"
          onPress={() => {
            navigation.navigate('EditExpense', { expenseId: expense.id });
          }}
          variant="secondary"
        />
        <Button
          title="Delete Expense"
          onPress={() => setDeleteConfirmVisible(true)}
          variant="danger"
          loading={deleting}
        />
      </View>

      <ConfirmDialog
        visible={deleteConfirmVisible}
        title="Delete Expense?"
        message={MESSAGES.DELETE_CONFIRMATION}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirmVisible(false)}
        variant="danger"
      />

      <Toast
        message={toastMessage}
        type="success"
        visible={toastVisible}
        duration={3000}
      />
    </View>
  );
};

export default ExpenseDetailScreen;
