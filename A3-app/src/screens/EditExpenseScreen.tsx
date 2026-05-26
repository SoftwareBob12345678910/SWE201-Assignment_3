import React, { useState, useCallback, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useExpenses } from '../hooks/useExpenses';
import { useForm } from '../hooks/useForm';
import { Button, Input, Card, Loading, Toast } from '../components';
import { COLORS } from '../constants/colors';
import { EXPENSE_CATEGORIES, PAYMENT_METHODS } from '../constants/payment';
import { MESSAGES } from '../constants/messages';
import { formatDate } from '../utils/validators';

interface EditExpenseScreenProps {
  route: any;
  navigation: any;
}

const EditExpenseScreen: React.FC<EditExpenseScreenProps> = ({ route, navigation }) => {
  const { expenseId } = route.params;
  const { expenses, updateExpense, fetchExpenseById } = useExpenses();
  const [expense, setExpense] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('1');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('cash');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [categoryModalVisible, setCategoryModalVisible] = useState(false);
  const [paymentModalVisible, setPaymentModalVisible] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const expensesRef = useRef(expenses);
  expensesRef.current = expenses;

  const fetchExpenseByIdRef = useRef(fetchExpenseById);
  fetchExpenseByIdRef.current = fetchExpenseById;

  const form = useForm(
    { title: '', amount: '', note: '' },
    async (values) => {
      try {
        const category = EXPENSE_CATEGORIES.find((c) => c.id === parseInt(selectedCategory, 10));
        const expenseData = {
          title: values.title,
          amount: parseFloat(values.amount),
          categoryId: String(selectedCategory),
          categoryName: category?.name ?? '',
          date: date.toISOString().split('T')[0],
          note: values.note || '',
          paymentMethod: selectedPaymentMethod,
        };

        await updateExpense(expenseId, expenseData);
        setToastMessage(MESSAGES.EXPENSE_UPDATED);
        setToastType('success');
        setToastVisible(true);

        setTimeout(() => {
          navigation.goBack();
        }, 1500);
      } catch (error: any) {
        const message =
          error.response?.data?.message || error.message || MESSAGES.SOMETHING_WENT_WRONG;
        setToastMessage(message);
        setToastType('error');
        setToastVisible(true);
      }
    }
  );

  const { setValues, handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting } =
    form;

  useFocusEffect(
    useCallback(() => {
      let active = true;

      const load = async () => {
        const cached = expensesRef.current.find((e) => e.id === expenseId);
        const data = cached ?? (await fetchExpenseByIdRef.current(expenseId));
        if (!active || !data) return;

        setExpense(data);
        setSelectedCategory(String(data.categoryId || '1'));
        setSelectedPaymentMethod(data.paymentMethod || 'cash');
        const parsedDate = data.date ? new Date(data.date) : new Date();
        setDate(Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate);
        setValues({
          title: data.title,
          amount: String(data.amount),
          note: data.note || '',
        });
      };

      load();

      return () => {
        active = false;
      };
    }, [expenseId, setValues])
  );

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  if (!expense) {
    return <Loading />;
  }

  const selectedCategoryName =
    EXPENSE_CATEGORIES.find((c) => c.id === parseInt(selectedCategory))?.name || 'Select Category';
  const selectedPaymentMethodName =
    PAYMENT_METHODS.find((p) => p.id === selectedPaymentMethod)?.name || 'Select Method';

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.lightBg,
    },
    content: {
      flexGrow: 1,
      padding: 20,
      paddingTop: 30,
    },
    header: {
      marginBottom: 24,
    },
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: COLORS.textPrimary,
    },
    dropdownButton: {
      borderWidth: 1,
      borderColor: COLORS.border,
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 12,
      marginBottom: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: COLORS.inputBg,
    },
    dropdownButtonText: {
      fontSize: 16,
      color: COLORS.textPrimary,
      fontWeight: '500',
    },
    dropdownIcon: {
      fontSize: 16,
    },
    datePickerButton: {
      borderWidth: 1,
      borderColor: COLORS.border,
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 12,
      marginBottom: 16,
      backgroundColor: COLORS.inputBg,
    },
    datePickerText: {
      fontSize: 16,
      color: COLORS.textPrimary,
      fontWeight: '500',
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: COLORS.overlay,
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: COLORS.white,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      maxHeight: '80%',
      paddingTop: 20,
    },
    modalHeader: {
      fontSize: 18,
      fontWeight: '600',
      color: COLORS.textPrimary,
      paddingHorizontal: 20,
      marginBottom: 16,
    },
    modalItem: {
      paddingHorizontal: 20,
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.border,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    modalItemText: {
      fontSize: 16,
      color: COLORS.textPrimary,
    },
    modalItemIcon: {
      fontSize: 20,
    },
    actions: {
      padding: 20,
      gap: 12,
      borderTopWidth: 1,
      borderTopColor: COLORS.border,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Edit Expense</Text>
        </View>

        <Card>
          <Input
            placeholder="Expense Title"
            value={form.values.title}
            onChangeText={(title) => form.handleChange('title', title)}
            onBlur={() => form.handleBlur('title')}
            error={form.errors.title}
            touched={form.touched.title}
          />

          <Input
            placeholder="Amount"
            value={form.values.amount}
            onChangeText={(amount) => form.handleChange('amount', amount)}
            onBlur={() => form.handleBlur('amount')}
            keyboardType="decimal-pad"
            error={form.errors.amount}
            touched={form.touched.amount}
          />

          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={() => setCategoryModalVisible(true)}
          >
            <Text style={styles.dropdownButtonText}>{selectedCategoryName}</Text>
            <Text style={styles.dropdownIcon}>▼</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={() => setPaymentModalVisible(true)}
          >
            <Text style={styles.dropdownButtonText}>{selectedPaymentMethodName}</Text>
            <Text style={styles.dropdownIcon}>▼</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.datePickerButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={styles.datePickerText}>{formatDate(date)}</Text>
          </TouchableOpacity>

          <Input
            placeholder="Add a note (optional)"
            value={form.values.note}
            onChangeText={(note) => form.handleChange('note', note)}
            multiline
            numberOfLines={3}
          />
        </Card>
      </ScrollView>

      <View style={styles.actions}>
        <Button
          title="Save Changes"
          onPress={form.handleSubmit}
          loading={form.isSubmitting}
        />
        <Button
          title="Cancel"
          onPress={() => navigation.goBack()}
          variant="secondary"
        />
      </View>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
        />
      )}

      <Modal
        visible={categoryModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setCategoryModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalHeader}>Select Category</Text>
            <FlatList
              data={EXPENSE_CATEGORIES}
              keyExtractor={(item) => String(item.id)}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setSelectedCategory(String(item.id));
                    setCategoryModalVisible(false);
                  }}
                >
                  <Text style={styles.modalItemText}>{item.name}</Text>
                  <Text style={styles.modalItemIcon}>{item.icon}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

      <Modal
        visible={paymentModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setPaymentModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalHeader}>Select Payment Method</Text>
            <FlatList
              data={PAYMENT_METHODS}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setSelectedPaymentMethod(item.id);
                    setPaymentModalVisible(false);
                  }}
                >
                  <Text style={styles.modalItemText}>{item.name}</Text>
                  <Text style={styles.modalItemIcon}>{item.icon}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

      <Toast
        message={toastMessage}
        type={toastType}
        visible={toastVisible}
        duration={3000}
      />
    </View>
  );
};

export default EditExpenseScreen;
