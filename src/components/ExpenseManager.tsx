import React, { useState } from 'react';
import type { Expense } from '../types';
import { ExpenseForm } from './ExpenseForm';
import { ExpenseList } from './ExpenseList';
import { Modal } from './Modal';
import { Button } from './Button';
import { Input } from './Input';
import { useAppContext } from '../contexts/AppContext';

interface ExpenseManagerProps {
  expenses: Expense[];
  onAdd: (expense: Expense) => void;
  onUpdate: (id: string, expense: Expense) => void;
  onDelete: (id: string) => void;
}

export const ExpenseManager: React.FC<ExpenseManagerProps> = ({
  expenses,
  onAdd,
  onUpdate,
  onDelete,
}) => {
  const { t } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || expense.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setIsModalOpen(true);
  };

  const handleSubmit = (expense: Expense) => {
    if (editingExpense) {
      onUpdate(editingExpense.id, expense);
    } else {
      onAdd(expense);
    }
    setIsModalOpen(false);
    setEditingExpense(undefined);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setEditingExpense(undefined);
  };

  const categories = ['all', 'Food', 'Transport', 'Bills', 'Entertainment', 'Other'];

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{t.app.expenses}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t.app.trackSpending}</p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          ➕ {t.app.addExpense}
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Input
            placeholder={`🔍 ${t.app.search} ${t.app.expenses.toLowerCase()}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 font-medium shadow-sm hover:border-gray-400 dark:hover:border-gray-500"
        >
          {categories.map((cat) => {
            if (cat === 'all') {
              return (
                <option key={cat} value={cat}>
                  🏷️ {t.app.allCategories}
                </option>
              );
            }
            const categoryMap: Record<string, string> = {
              Food: t.app.food,
              Transport: t.app.transport,
              Bills: t.app.bills,
              Entertainment: t.app.entertainment,
              Other: t.app.other,
            };
            return (
              <option key={cat} value={cat}>
                {categoryMap[cat] || cat}
              </option>
            );
          })}
        </select>
      </div>

      {filteredExpenses.length > 0 && (
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          {t.app.showing} {filteredExpenses.length} {t.app.of} {expenses.length} {t.app.expenses.toLowerCase()}
        </div>
      )}

      <ExpenseList expenses={filteredExpenses} onEdit={handleEdit} onDelete={onDelete} />

      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        title={editingExpense ? `${t.app.edit} ${t.app.expenses}` : t.app.addExpense}
      >
        <ExpenseForm expense={editingExpense} onSubmit={handleSubmit} onCancel={handleClose} />
      </Modal>
    </div>
  );
};

