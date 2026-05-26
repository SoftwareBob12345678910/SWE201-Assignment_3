import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { useForm } from '../hooks/useForm';
import { Button, Input, Card, Toast } from '../components';
import { COLORS } from '../constants/colors';
import { MESSAGES, PLACEHOLDER } from '../constants/messages';

interface SignUpScreenProps {
  navigation: any;
}

const SignUpScreen: React.FC<SignUpScreenProps> = ({ navigation }) => {
  const { signup } = useAuth();
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const form = useForm(
    { name: '', email: '', password: '', confirmPassword: '' },
    async (values) => {
      if (values.password !== values.confirmPassword) {
        form.setErrors({ confirmPassword: MESSAGES.PASSWORDS_NOT_MATCH });
        return;
      }

      try {
        await signup(values);
        setToastMessage(MESSAGES.SIGNUP_SUCCESS);
        setToastType('success');
        setToastVisible(true);
      } catch (error: any) {
        const message = error.response?.data?.message || MESSAGES.SOMETHING_WENT_WRONG;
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
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Start tracking your expenses</Text>
        </View>

        <Card>
          <Input
            placeholder={PLACEHOLDER.NAME}
            value={form.values.name}
            onChangeText={(name) => form.handleChange('name', name)}
            onBlur={() => form.handleBlur('name')}
            error={form.errors.name}
            touched={form.touched.name}
          />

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

          <Input
            placeholder="Confirm Password"
            value={form.values.confirmPassword}
            onChangeText={(confirmPassword) =>
              form.handleChange('confirmPassword', confirmPassword)
            }
            onBlur={() => form.handleBlur('confirmPassword')}
            secureTextEntry
            error={form.errors.confirmPassword}
            touched={form.touched.confirmPassword}
          />

          <Button
            title="Sign Up"
            onPress={form.handleSubmit}
            loading={form.isSubmitting}
            style={{ marginTop: 16 }}
          />
        </Card>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>Login</Text>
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

export default SignUpScreen;
