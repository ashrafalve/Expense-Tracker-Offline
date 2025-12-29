export type ExpenseCategory = 'Food' | 'Transport' | 'Bills' | 'Entertainment' | 'Other';

export type SubscriptionFrequency = 'weekly' | 'monthly' | 'yearly';

export interface Expense {
  id: string;
  name: string;
  category: ExpenseCategory;
  amount: number;
  date: string;
}

export interface Income {
  id: string;
  name: string;
  amount: number;
  date: string;
}

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  frequency: SubscriptionFrequency;
  startDate: string;
}

export interface AppData {
  expenses: Expense[];
  income: Income[];
  subscriptions: Subscription[];
}

