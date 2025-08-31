// src/config/constants.ts
export const APP_CONFIG = {
  name: 'Smart Expense Tracker',
  version: '1.0.0',
  description: 'Track expenses, manage budgets, and analyze spending patterns',
  author: 'Your Name',
  repository: 'https://github.com/yourusername/expense-tracker',
} as const;

export const STORAGE_KEYS = {
  EXPENSES: 'expense-tracker-expenses',
  BUDGETS: 'expense-tracker-budgets',
  CATEGORIES: 'expense-tracker-categories',
  SETTINGS: 'expense-tracker-settings',
  THEME: 'expense-tracker-theme',
} as const;

export const DEFAULT_CATEGORIES = [
  {
    id: '1',
    name: 'Food & Dining',
    icon: '🍽️',
    color: '#ef4444',
    isCustom: false,
  },
  {
    id: '2',
    name: 'Transportation',
    icon: '🚗',
    color: '#3b82f6',
    isCustom: false,
  },
  { id: '3', name: 'Shopping', icon: '🛒', color: '#8b5cf6', isCustom: false },
  {
    id: '4',
    name: 'Entertainment',
    icon: '🎬',
    color: '#06b6d4',
    isCustom: false,
  },
  {
    id: '5',
    name: 'Bills & Utilities',
    icon: '⚡',
    color: '#f59e0b',
    isCustom: false,
  },
  {
    id: '6',
    name: 'Healthcare',
    icon: '🏥',
    color: '#10b981',
    isCustom: false,
  },
  { id: '7', name: 'Education', icon: '📚', color: '#6366f1', isCustom: false },
  { id: '8', name: 'Travel', icon: '✈️', color: '#ec4899', isCustom: false },
  { id: '9', name: 'Groceries', icon: '🛍️', color: '#84cc16', isCustom: false },
  { id: '10', name: 'Other', icon: '📝', color: '#6b7280', isCustom: false },
] as const;

export const PAYMENT_METHODS = [
  { value: 'cash', label: 'Cash', icon: '💵' },
  { value: 'card', label: 'Credit/Debit Card', icon: '💳' },
  { value: 'bank_transfer', label: 'Bank Transfer', icon: '🏦' },
  { value: 'digital_wallet', label: 'Digital Wallet', icon: '📱' },
] as const;

export const BUDGET_PERIODS = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'yearly', label: 'Yearly' },
] as const;

export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
] as const;

export const DATE_FORMATS = [
  'MM/dd/yyyy',
  'dd/MM/yyyy',
  'yyyy-MM-dd',
  'MMM dd, yyyy',
] as const;

export const CHART_COLORS = [
  '#ef4444',
  '#3b82f6',
  '#8b5cf6',
  '#06b6d4',
  '#f59e0b',
  '#10b981',
  '#6366f1',
  '#ec4899',
  '#84cc16',
  '#6b7280',
] as const;
