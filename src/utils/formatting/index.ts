// src/utils/formatting/index.ts
// We'll add these in Phase 2
export const formatters = {
  currency: (amount: number, currency = 'USD') =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(
      amount
    ),

  date: (date: Date) =>
    new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date),

  number: (num: number) => new Intl.NumberFormat('en-US').format(num),
};
