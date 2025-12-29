import type { AppData } from '../types';
import type { Currency } from './currency';
import { formatCurrency } from './currency';

export const exportToCSV = (data: AppData, currency: Currency) => {
  const csvRows: string[] = [];

  // Expenses
  csvRows.push('EXPENSES');
  csvRows.push('Name,Category,Amount,Date');
  data.expenses.forEach((expense) => {
    csvRows.push(
      `"${expense.name}","${expense.category}",${formatCurrency(expense.amount, currency)},"${expense.date}"`
    );
  });
  csvRows.push('');

  // Income
  csvRows.push('INCOME');
  csvRows.push('Name,Amount,Date');
  data.income.forEach((income) => {
    csvRows.push(`"${income.name}",${formatCurrency(income.amount, currency)},"${income.date}"`);
  });
  csvRows.push('');

  // Subscriptions
  csvRows.push('SUBSCRIPTIONS');
  csvRows.push('Name,Amount,Frequency,Start Date');
  data.subscriptions.forEach((subscription) => {
    csvRows.push(
      `"${subscription.name}",${formatCurrency(subscription.amount, currency)},"${subscription.frequency}","${subscription.startDate}"`
    );
  });

  const csvContent = csvRows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `expense-tracker-${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

