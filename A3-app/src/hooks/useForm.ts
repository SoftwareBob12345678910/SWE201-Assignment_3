import { useState, useCallback } from 'react';
import { isValidEmail, isValidPassword, isValidAmount } from '../utils/validators';
import { MESSAGES } from '../constants/messages';

interface FormErrors {
  [key: string]: string;
}

export const useForm = (initialValues: any, onSubmit: (values: any) => void | Promise<void>) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = useCallback((email: string): string => {
    if (!email) {
      return MESSAGES.REQUIRED_FIELD;
    }
    if (!isValidEmail(email)) {
      return MESSAGES.INVALID_EMAIL;
    }
    return '';
  }, []);

  const validatePassword = useCallback((password: string): string => {
    if (!password) {
      return MESSAGES.REQUIRED_FIELD;
    }
    if (!isValidPassword(password)) {
      return MESSAGES.PASSWORD_TOO_SHORT;
    }
    return '';
  }, []);

  const validateAmount = useCallback((amount: any): string => {
    if (!amount) {
      return MESSAGES.REQUIRED_FIELD;
    }
    if (!isValidAmount(amount)) {
      return MESSAGES.INVALID_AMOUNT;
    }
    return '';
  }, []);

  const validateRequired = useCallback((value: any): string => {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      return MESSAGES.REQUIRED_FIELD;
    }
    return '';
  }, []);

  const validate = useCallback((field: string, value: any): string => {
    switch (field) {
      case 'email':
        return validateEmail(value);
      case 'password':
      case 'confirmPassword':
        return validatePassword(value);
      case 'amount':
        return validateAmount(value);
      default:
        return validateRequired(value);
    }
  }, [validateEmail, validatePassword, validateAmount, validateRequired]);

  const handleChange = useCallback((field: string, value: any) => {
    setValues(prev => ({
      ...prev,
      [field]: value,
    }));

    if (touched[field]) {
      const error = validate(field, value);
      setErrors(prev => ({
        ...prev,
        [field]: error,
      }));
    }
  }, [touched, validate]);

  const handleBlur = useCallback((field: string) => {
    setTouched(prev => ({
      ...prev,
      [field]: true,
    }));

    const error = validate(field, values[field]);
    setErrors(prev => ({
      ...prev,
      [field]: error,
    }));
  }, [values, validate]);

  const handleSubmit = useCallback(async () => {
    const newErrors: FormErrors = {};
    Object.keys(values).forEach(key => {
      const error = validate(key, values[key]);
      if (error) {
        newErrors[key] = error;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      try {
        await onSubmit(values);
      } finally {
        setIsSubmitting(false);
      }
    }
  }, [values, validate, onSubmit]);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    setValues,
    setErrors,
  };
};
