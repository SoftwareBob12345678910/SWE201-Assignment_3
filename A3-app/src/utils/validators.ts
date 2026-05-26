// Email validation
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password validation
export const isValidPassword = (password: string): boolean => {
  return password.length >= 6;
};

// Amount validation
export const isValidAmount = (amount: number | string): boolean => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return !isNaN(num) && num > 0;
};

// Date formatting
export const formatDate = (date?: string | Date | null): string => {
  if (date == null) {
    return '—';
  }
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) {
    return '—';
  }
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

// Currency formatting
export const formatCurrency = (amount: number, currency: string = '$'): string => {
  return `${currency}${amount.toFixed(2)}`;
};

// Time formatting (for timestamps)
export const formatTime = (date?: string | Date | null): string => {
  if (date == null) {
    return '—';
  }
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) {
    return '—';
  }
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

// Map Supabase snake_case rows to app camelCase expense shape
export const normalizeExpense = (raw: Record<string, unknown>) => {
  const amount = raw.amount;
  return {
    id: String(raw.id ?? ''),
    title: String(raw.title ?? ''),
    amount: typeof amount === 'string' ? parseFloat(amount) : Number(amount ?? 0),
    categoryId: String(raw.category_id ?? raw.categoryId ?? ''),
    categoryName: String(raw.category_name ?? raw.categoryName ?? ''),
    date: String(raw.date ?? ''),
    note: String(raw.note ?? ''),
    paymentMethod: String(raw.payment_method ?? raw.paymentMethod ?? ''),
    userId: raw.user_id ?? raw.userId,
    createdAt: String(raw.created_at ?? raw.createdAt ?? ''),
    updatedAt: String(raw.updated_at ?? raw.updatedAt ?? ''),
  };
};

// Get date range for filtering
export const getDateRange = (days: number): { startDate: string; endDate: string } => {
  const endDate = new Date();
  const startDate = new Date(endDate.getTime() - days * 24 * 60 * 60 * 1000);
  
  return {
    startDate: startDate.toISOString().split('T')[0],
    endDate: endDate.toISOString().split('T')[0],
  };
};

// Calculate total expenses
export const calculateTotal = (expenses: Array<{ amount: number }>): number => {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0);
};

// Get category name from ID
export const getCategoryName = (categoryId: string, categories: any[]): string => {
  const category = categories.find(c => c.id === categoryId);
  return category?.name || 'Other';
};

// Group expenses by category
export const groupByCategory = (expenses: any[]): Record<string, any[]> => {
  return expenses.reduce((acc, expense) => {
    const categoryName = expense.categoryName || 'Other';
    if (!acc[categoryName]) {
      acc[categoryName] = [];
    }
    acc[categoryName].push(expense);
    return acc;
  }, {});
};

// Group expenses by date
export const groupByDate = (expenses: any[]): Record<string, any[]> => {
  return expenses.reduce((acc, expense) => {
    const date = formatDate(expense.date);
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(expense);
    return acc;
  }, {});
};
