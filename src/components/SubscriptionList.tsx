import React from 'react';
import type { Subscription } from '../types';
import { Button } from './Button';
import { useAppContext } from '../contexts/AppContext';
import { formatCurrency } from '../utils/currency';

interface SubscriptionListProps {
  subscriptions: Subscription[];
  onEdit: (subscription: Subscription) => void;
  onDelete: (id: string) => void;
}

const frequencyIcons: Record<string, string> = {
  weekly: '📅',
  monthly: '🗓️',
  yearly: '📆',
};

export const SubscriptionList: React.FC<SubscriptionListProps> = ({
  subscriptions,
  onEdit,
  onDelete,
}) => {
  const { currency, t } = useAppContext();
  
  if (subscriptions.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
          <span className="text-4xl">🔄</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{t.app.noSubscriptionsYet}</h3>
        <p className="text-gray-500 dark:text-gray-400">{t.app.addFirstSubscription}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {subscriptions.map((subscription, index) => (
        <div
          key={subscription.id}
          className="group flex items-center justify-between p-5 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-gray-200/50 dark:border-gray-700/50 rounded-xl hover:shadow-xl hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 hover:scale-[1.02] animate-slideIn"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex items-center gap-4 flex-1">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 flex items-center justify-center text-2xl shadow-md">
              {frequencyIcons[subscription.frequency] || '🔄'}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">{subscription.name}</h3>
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 capitalize">
                  {subscription.frequency}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                <span className="font-bold text-purple-600 dark:text-purple-400">{formatCurrency(subscription.amount, currency)}</span>
                <span className="w-1 h-1 rounded-full bg-gray-400"></span>
                <span>Started: {new Date(subscription.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 ml-4">
            <Button 
              variant="secondary" 
              onClick={() => onEdit(subscription)}
              className="px-4 py-2 text-sm"
            >
              ✏️ {t.app.edit}
            </Button>
            <Button 
              variant="danger" 
              onClick={() => onDelete(subscription.id)}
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

