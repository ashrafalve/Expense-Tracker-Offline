import React from 'react';
import type { Income } from '../types';
import { Button } from './Button';
import { useAppContext } from '../contexts/AppContext';
import { formatCurrency } from '../utils/currency';

interface IncomeListProps {
  income: Income[];
  onEdit: (income: Income) => void;
  onDelete: (id: string) => void;
}

export const IncomeList: React.FC<IncomeListProps> = ({ income, onEdit, onDelete }) => {
  const { currency, t } = useAppContext();
  
  if (income.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
          <span className="text-4xl">💰</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{t.app.noIncomeYet}</h3>
        <p className="text-gray-500 dark:text-gray-400">{t.app.addFirstIncome}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {income.map((item, index) => (
        <div
          key={item.id}
          className="group flex items-center justify-between p-5 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-gray-200/50 dark:border-gray-700/50 rounded-xl hover:shadow-xl hover:border-green-300 dark:hover:border-green-700 transition-all duration-300 hover:scale-[1.02] animate-slideIn"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex items-center gap-4 flex-1">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 flex items-center justify-center text-2xl shadow-md">
              💰
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1">{item.name}</h3>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                <span className="font-bold text-green-600 dark:text-green-400">+{formatCurrency(item.amount, currency)}</span>
                <span className="w-1 h-1 rounded-full bg-gray-400"></span>
                <span>{new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 ml-4">
            <Button 
              variant="secondary" 
              onClick={() => onEdit(item)}
              className="px-4 py-2 text-sm"
            >
              ✏️ {t.app.edit}
            </Button>
            <Button 
              variant="danger" 
              onClick={() => onDelete(item.id)}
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

