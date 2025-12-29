import { useState, useEffect } from 'react';
import type { AppData, Expense, Income, Subscription } from '../types';
import { storageService } from '../services/storage';

export const useAppData = () => {
  const [data, setData] = useState<AppData>(() => {
    storageService.initializePlaceholderData();
    return storageService.loadData();
  });

  useEffect(() => {
    // Sync data on mount
    setData(storageService.loadData());
  }, []);

  const refreshData = () => {
    setData(storageService.loadData());
  };

  const addExpense = (expense: Expense) => {
    storageService.addExpense(expense);
    refreshData();
  };

  const updateExpense = (id: string, expense: Expense) => {
    storageService.updateExpense(id, expense);
    refreshData();
  };

  const deleteExpense = (id: string) => {
    storageService.deleteExpense(id);
    refreshData();
  };

  const addIncome = (income: Income) => {
    storageService.addIncome(income);
    refreshData();
  };

  const updateIncome = (id: string, income: Income) => {
    storageService.updateIncome(id, income);
    refreshData();
  };

  const deleteIncome = (id: string) => {
    storageService.deleteIncome(id);
    refreshData();
  };

  const addSubscription = (subscription: Subscription) => {
    storageService.addSubscription(subscription);
    refreshData();
  };

  const updateSubscription = (id: string, subscription: Subscription) => {
    storageService.updateSubscription(id, subscription);
    refreshData();
  };

  const deleteSubscription = (id: string) => {
    storageService.deleteSubscription(id);
    refreshData();
  };

  return {
    data,
    addExpense,
    updateExpense,
    deleteExpense,
    addIncome,
    updateIncome,
    deleteIncome,
    addSubscription,
    updateSubscription,
    deleteSubscription,
    refreshData,
  };
};

