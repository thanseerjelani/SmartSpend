// src/types/common.ts
export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export type Theme = 'light' | 'dark' | 'system';

export type Currency = 'USD' | 'EUR' | 'GBP' | 'INR' | 'JPY';

export interface AppSettings {
  theme: Theme;
  currency: Currency;
  dateFormat: string;
  firstDayOfWeek: number;
}

// src/types/expense.ts
export interface Expense extends BaseEntity {
  amount: number;
  description: string;
  category: string;
  date: Date;
  paymentMethod: PaymentMethod;
  tags?: string[];
  note?: string;
}

export type PaymentMethod =
  | 'cash'
  | 'card'
  | 'bank_transfer'
  | 'digital_wallet';

export interface ExpenseCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  budget?: number;
  isCustom: boolean;
}

export interface ExpenseFilters {
  dateRange: {
    start: Date | null;
    end: Date | null;
  };
  categories: string[];
  paymentMethods: PaymentMethod[];
  amountRange: {
    min: number | null;
    max: number | null;
  };
  searchQuery: string;
}
