import React, { useState } from 'react';
import type { Income } from '../types';
import { Input } from './Input';
import { Button } from './Button';
import { useAppContext } from '../contexts/AppContext';

interface IncomeFormProps {
  income?: Income;
  onSubmit: (income: Income) => void;
  onCancel: () => void;
}

export const IncomeForm: React.FC<IncomeFormProps> = ({ income, onSubmit, onCancel }) => {
  const { t } = useAppContext();
  const [formData, setFormData] = useState({
    name: income?.name || '',
    amount: income?.amount.toString() || '',
    date: income?.date || new Date().toISOString().split('T')[0],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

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
        id: income?.id || Date.now().toString(),
        name: formData.name.trim(),
        amount: parseFloat(formData.amount),
        date: formData.date,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label={t.app.incomeSource}
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        error={errors.name}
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
          {income ? t.app.save : t.app.addIncome}
        </Button>
      </div>
    </form>
  );
};

