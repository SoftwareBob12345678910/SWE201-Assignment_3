import React, { useCallback, useState } from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../hooks/useAuth';
import { Button, ConfirmDialog, Toast } from '../components';
import { COLORS } from '../constants/colors';
import { MESSAGES } from '../constants/messages';

interface ProfileScreenProps {
  navigation: any;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const { user, logout, refreshProfile } = useAuth();

  useFocusEffect(
    useCallback(() => {
      refreshProfile();
    }, [refreshProfile])
  );
  const [logoutConfirmVisible, setLogoutConfirmVisible] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLogoutConfirmVisible(false);
    setIsLoggingOut(true);
    try {
      await logout();
      setToastMessage(MESSAGES.LOGOUT_SUCCESS);
      setToastVisible(true);
    } catch (error) {
      setToastMessage(MESSAGES.SOMETHING_WENT_WRONG);
      setToastVisible(true);
    } finally {
      setIsLoggingOut(false);
    }
  };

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
      alignItems: 'center',
    },
    avatar: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: COLORS.secondary,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 16,
    },
    avatarText: {
      fontSize: 40,
    },
    name: {
      fontSize: 24,
      fontWeight: '700',
      color: COLORS.white,
      marginBottom: 4,
    },
    email: {
      fontSize: 14,
      color: 'rgba(255, 255, 255, 0.8)',
    },
    content: {
      flex: 1,
      padding: 20,
    },
    section: {
      marginBottom: 24,
    },
    sectionTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: COLORS.textSecondary,
      marginBottom: 12,
      textTransform: 'uppercase',
    },
    infoItem: {
      backgroundColor: COLORS.white,
      borderRadius: 8,
      padding: 16,
      marginBottom: 8,
      borderLeftWidth: 4,
      borderLeftColor: COLORS.secondary,
    },
    infoLabel: {
      fontSize: 12,
      color: COLORS.textSecondary,
      marginBottom: 4,
    },
    infoValue: {
      fontSize: 16,
      fontWeight: '600',
      color: COLORS.textPrimary,
    },
    actions: {
      padding: 20,
      gap: 12,
      borderTopWidth: 1,
      borderTopColor: COLORS.border,
    },
  });

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{getInitials(user?.name || 'User')}</Text>
        </View>
        <Text style={styles.name}>{user?.name || 'User'}</Text>
        <Text style={styles.email}>{user?.email || 'email@example.com'}</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Information</Text>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Name</Text>
            <Text style={styles.infoValue}>{user?.name}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{user?.email}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Member Since</Text>
            <Text style={styles.infoValue}>
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : 'N/A'}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>App Version</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Built With</Text>
            <Text style={styles.infoValue}>React Native + Expo</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.actions}>
        <Button
          title="Logout"
          onPress={() => setLogoutConfirmVisible(true)}
          variant="danger"
          loading={isLoggingOut}
        />
      </View>

      <ConfirmDialog
        visible={logoutConfirmVisible}
        title="Logout?"
        message={MESSAGES.LOGOUT_CONFIRMATION}
        confirmText="Logout"
        cancelText="Cancel"
        onConfirm={handleLogout}
        onCancel={() => setLogoutConfirmVisible(false)}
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

export default ProfileScreen;
