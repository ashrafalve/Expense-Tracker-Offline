import type { AppData, Expense, Income, Subscription } from '../types';

const STORAGE_KEY = 'expense-tracker-data';

const defaultData: AppData = {
  expenses: [],
  income: [],
  subscriptions: [],
};

export const storageService = {
  // Load all data from localStorage
  loadData(): AppData {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('Error loading data from localStorage:', error);
    }
    return { ...defaultData };
  },

  // Save all data to localStorage
  saveData(data: AppData): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data to localStorage:', error);
    }
  },

  // Expenses
  addExpense(expense: Expense): void {
    const data = this.loadData();
    data.expenses.push(expense);
    this.saveData(data);
  },

  updateExpense(id: string, updatedExpense: Expense): void {
    const data = this.loadData();
    const index = data.expenses.findIndex((e) => e.id === id);
    if (index !== -1) {
      data.expenses[index] = updatedExpense;
      this.saveData(data);
    }
  },

  deleteExpense(id: string): void {
    const data = this.loadData();
    data.expenses = data.expenses.filter((e) => e.id !== id);
    this.saveData(data);
  },

  // Income
  addIncome(income: Income): void {
    const data = this.loadData();
    data.income.push(income);
    this.saveData(data);
  },

  updateIncome(id: string, updatedIncome: Income): void {
    const data = this.loadData();
    const index = data.income.findIndex((i) => i.id === id);
    if (index !== -1) {
      data.income[index] = updatedIncome;
      this.saveData(data);
    }
  },

  deleteIncome(id: string): void {
    const data = this.loadData();
    data.income = data.income.filter((i) => i.id !== id);
    this.saveData(data);
  },

  // Subscriptions
  addSubscription(subscription: Subscription): void {
    const data = this.loadData();
    data.subscriptions.push(subscription);
    this.saveData(data);
  },

  updateSubscription(id: string, updatedSubscription: Subscription): void {
    const data = this.loadData();
    const index = data.subscriptions.findIndex((s) => s.id === id);
    if (index !== -1) {
      data.subscriptions[index] = updatedSubscription;
      this.saveData(data);
    }
  },

  deleteSubscription(id: string): void {
    const data = this.loadData();
    data.subscriptions = data.subscriptions.filter((s) => s.id !== id);
    this.saveData(data);
  },

  // Initialize with placeholder data (for testing)
  initializePlaceholderData(): void {
    const data = this.loadData();
    if (data.expenses.length === 0 && data.income.length === 0 && data.subscriptions.length === 0) {
      const placeholderData: AppData = {
        expenses: [
          {
            id: '1',
            name: 'Groceries',
            category: 'Food',
            amount: 150,
            date: new Date().toISOString().split('T')[0],
          },
          {
            id: '2',
            name: 'Uber Ride',
            category: 'Transport',
            amount: 25,
            date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
          },
        ],
        income: [
          {
            id: '1',
            name: 'Salary',
            amount: 3000,
            date: new Date().toISOString().split('T')[0],
          },
        ],
        subscriptions: [
          {
            id: '1',
            name: 'Netflix',
            amount: 15.99,
            frequency: 'monthly',
            startDate: new Date(Date.now() - 30 * 86400000).toISOString().split('T')[0],
          },
        ],
      };
      this.saveData(placeholderData);
    }
  },
};

