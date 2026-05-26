import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { COLORS } from '../constants/colors';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  visible?: boolean;
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({
  message,
  type = 'success',
  visible = true,
  duration = 3000,
}) => {
  const opacityAnimation = new Animated.Value(visible ? 1 : 0);

  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.timing(opacityAnimation, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.delay(duration),
        Animated.timing(opacityAnimation, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, duration]);

  const styles = StyleSheet.create({
    container: {
      position: 'absolute',
      bottom: 20,
      left: 20,
      right: 20,
      backgroundColor:
        type === 'success'
          ? COLORS.success
          : type === 'error'
            ? COLORS.error
            : COLORS.info,
      borderRadius: 8,
      padding: 16,
      zIndex: 1000,
    },
    text: {
      color: COLORS.white,
      fontSize: 14,
      fontWeight: '500',
    },
  });

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, { opacity: opacityAnimation }]}>
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
};

export default Toast;
