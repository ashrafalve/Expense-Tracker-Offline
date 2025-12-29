import React from 'react';
import type { Expense } from '../types';
import { Button } from './Button';
import { useAppContext } from '../contexts/AppContext';
import { formatCurrency } from '../utils/currency';

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

const categoryIcons: Record<string, string> = {
  Food: '🍔',
  Transport: '🚗',
  Bills: '📄',
  Entertainment: '🎬',
  Other: '📦',
};

export const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onEdit, onDelete }) => {
  const { currency, t } = useAppContext();
  
  if (expenses.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
          <span className="text-4xl">📭</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{t.app.noExpensesYet}</h3>
        <p className="text-gray-500 dark:text-gray-400">{t.app.addFirstExpense}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map((expense, index) => (
        <div
          key={expense.id}
          className="group flex items-center justify-between p-5 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-gray-200/50 dark:border-gray-700/50 rounded-xl hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 hover:scale-[1.02] animate-slideIn"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex items-center gap-4 flex-1">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 flex items-center justify-center text-2xl shadow-md">
              {categoryIcons[expense.category] || '📦'}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">{expense.name}</h3>
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  {expense.category}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                <span className="font-bold text-red-600 dark:text-red-400">{formatCurrency(expense.amount, currency)}</span>
                <span className="w-1 h-1 rounded-full bg-gray-400"></span>
                <span>{new Date(expense.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 ml-4">
            <Button 
              variant="secondary" 
              onClick={() => onEdit(expense)}
              className="px-4 py-2 text-sm"
            >
              ✏️ {t.app.edit}
            </Button>
            <Button 
              variant="danger" 
              onClick={() => onDelete(expense.id)}
              className="px-4 py-2 text-sm"
            >
              🗑️ {t.app.delete}
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

