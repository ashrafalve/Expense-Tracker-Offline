import React, { useState } from 'react';
import type { Subscription, SubscriptionFrequency } from '../types';
import { Input } from './Input';
import { Select } from './Select';
import { Button } from './Button';
import { useAppContext } from '../contexts/AppContext';

interface SubscriptionFormProps {
  subscription?: Subscription;
  onSubmit: (subscription: Subscription) => void;
  onCancel: () => void;
}

const frequencies: SubscriptionFrequency[] = ['weekly', 'monthly', 'yearly'];

export const SubscriptionForm: React.FC<SubscriptionFormProps> = ({
  subscription,
  onSubmit,
  onCancel,
}) => {
  const { t } = useAppContext();
  const [formData, setFormData] = useState({
    name: subscription?.name || '',
    amount: subscription?.amount.toString() || '',
    frequency: subscription?.frequency || 'monthly',
    startDate: subscription?.startDate || new Date().toISOString().split('T')[0],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const getFrequencyLabel = (freq: SubscriptionFrequency): string => {
    const freqMap: Record<SubscriptionFrequency, string> = {
      weekly: t.app.weekly,
      monthly: t.app.monthly,
      yearly: t.app.yearly,
    };
    return freqMap[freq] || freq;
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = `${t.app.name} is required`;
    }
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = `${t.app.amount} must be greater than 0`;
    }
    if (!formData.startDate) {
      newErrors.startDate = `${t.app.startDate} is required`;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        id: subscription?.id || Date.now().toString(),
        name: formData.name.trim(),
        amount: parseFloat(formData.amount),
        frequency: formData.frequency as SubscriptionFrequency,
        startDate: formData.startDate,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label={t.app.subscriptionName}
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
      <Select
        label={t.app.frequency}
        value={formData.frequency}
        onChange={(e) => setFormData({ ...formData, frequency: e.target.value as SubscriptionFrequency })}
        options={frequencies.map((freq) => ({
          value: freq,
          label: getFrequencyLabel(freq),
        }))}
        error={errors.frequency}
        required
      />
      <Input
        label={t.app.startDate}
        type="date"
        value={formData.startDate}
        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
        error={errors.startDate}
        required
      />
      <div className="flex gap-2 justify-end pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          {t.app.cancel}
        </Button>
        <Button type="submit" variant="primary">
          {subscription ? t.app.save : t.app.addSubscription}
        </Button>
      </div>
    </form>
  );
};

