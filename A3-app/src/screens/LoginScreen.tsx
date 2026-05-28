import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { useForm } from '../hooks/useForm';
import { Button, Input, Card, Toast } from '../components';
import { COLORS } from '../constants/colors';
import { MESSAGES, PLACEHOLDER } from '../constants/messages';

interface LoginScreenProps {
  navigation: any;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const { login } = useAuth();
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const form = useForm(
    { email: '', password: '' },
    async (values) => {
      try {
        await login(values);
        // Navigation will happen automatically when isAuthenticated changes
        // Show brief success message
        setToastMessage(MESSAGES.LOGIN_SUCCESS);
        setToastType('success');
        setToastVisible(true);
      } catch (error: any) {
        const message = error.response?.data?.message || MESSAGES.INVALID_CREDENTIALS;
        setToastMessage(message);
        setToastType('error');
        setToastVisible(true);
      }
    }
  );

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.lightBg,
    },
    content: {
      flexGrow: 1,
      justifyContent: 'center',
      padding: 20,
    },
    header: {
      marginBottom: 32,
      alignItems: 'center',
    },
    title: {
      fontSize: 32,
      fontWeight: '700',
      color: COLORS.primary,
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 14,
      color: COLORS.textSecondary,
    },
    footer: {
      paddingHorizontal: 20,
      paddingBottom: 20,
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 8,
    },
    footerText: {
      fontSize: 14,
      color: COLORS.textSecondary,
    },
    link: {
      fontSize: 14,
      fontWeight: '600',
      color: COLORS.secondary,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>💰 Expense Tracker</Text>
          <Text style={styles.subtitle}>Manage your finances effortlessly</Text>
        </View>

        <Card>
          <Input
            placeholder={PLACEHOLDER.EMAIL}
            value={form.values.email}
            onChangeText={(email) => form.handleChange('email', email)}
            onBlur={() => form.handleBlur('email')}
            keyboardType="email-address"
            error={form.errors.email}
            touched={form.touched.email}
          />

          <Input
            placeholder={PLACEHOLDER.PASSWORD}
            value={form.values.password}
            onChangeText={(password) => form.handleChange('password', password)}
            onBlur={() => form.handleBlur('password')}
            secureTextEntry
            error={form.errors.password}
            touched={form.touched.password}
          />

          <Button
            title="Login"
            onPress={form.handleSubmit}
            loading={form.isSubmitting}
            style={{ marginTop: 16 }}
          />
        </Card>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <Text style={styles.link}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      <Toast
        message={toastMessage}
        type={toastType}
        visible={toastVisible}
        duration={3000}
      />
    </View>
  );
};

export default LoginScreen;
