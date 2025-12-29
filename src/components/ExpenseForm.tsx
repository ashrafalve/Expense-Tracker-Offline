import { useState } from 'react';
import type { Expense, ExpenseCategory } from '../types';
import { Input } from './Input';
import { Select } from './Select';
import { Button } from './Button';
import { useAppContext } from '../contexts/AppContext';

interface ExpenseFormProps {
  expense?: Expense;
  onSubmit: (expense: Expense) => void;
  onCancel: () => void;
}

const categories: ExpenseCategory[] = ['Food', 'Transport', 'Bills', 'Entertainment', 'Other'];

export const ExpenseForm: React.FC<ExpenseFormProps> = ({ expense, onSubmit, onCancel }) => {
  const { t } = useAppContext();
  const [formData, setFormData] = useState({
    name: expense?.name || '',
    category: expense?.category || 'Food',
    amount: expense?.amount.toString() || '',
    date: expense?.date || new Date().toISOString().split('T')[0],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const getCategoryLabel = (cat: ExpenseCategory): string => {
    const categoryMap: Record<ExpenseCategory, string> = {
      Food: t.app.food,
      Transport: t.app.transport,
      Bills: t.app.bills,
      Entertainment: t.app.entertainment,
      Other: t.app.other,
    };
    return categoryMap[cat] || cat;
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = `${t.app.name} is required`;
    }
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = `${t.app.amount} must be greater than 0`;
    }
    if (!formData.date) {
      newErrors.date = `${t.app.date} is required`;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        id: expense?.id || Date.now().toString(),
        name: formData.name.trim(),
        category: formData.category as ExpenseCategory,
        amount: parseFloat(formData.amount),
        date: formData.date,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label={t.app.expenseName}
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        error={errors.name}
        required
      />
      <Select
        label={t.app.category}
        value={formData.category}
        onChange={(e) => setFormData({ ...formData, category: e.target.value as ExpenseCategory })}
        options={categories.map((cat) => ({ value: cat, label: getCategoryLabel(cat) }))}
        error={errors.category}
        required
      />
      <Input
        label={t.app.amount}
        type="number"
        step="0.01"
        value={formData.amount}
        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
        error={errors.amount}
        required
      />
      <Input
        label={t.app.date}
        type="date"
        value={formData.date}
        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        error={errors.date}
        required
      />
      <div className="flex gap-2 justify-end pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          {t.app.cancel}
        </Button>
        <Button type="submit" variant="primary">
          {expense ? t.app.save : t.app.addExpense}
        </Button>
      </div>
    </form>
  );
};

