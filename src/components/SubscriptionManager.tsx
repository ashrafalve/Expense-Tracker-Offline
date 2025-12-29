import React, { useState } from 'react';
import type { Subscription } from '../types';
import { SubscriptionForm } from './SubscriptionForm';
import { SubscriptionList } from './SubscriptionList';
import { Modal } from './Modal';
import { Button } from './Button';
import { Input } from './Input';
import { useAppContext } from '../contexts/AppContext';

interface SubscriptionManagerProps {
  subscriptions: Subscription[];
  onAdd: (subscription: Subscription) => void;
  onUpdate: (id: string, subscription: Subscription) => void;
  onDelete: (id: string) => void;
}

export const SubscriptionManager: React.FC<SubscriptionManagerProps> = ({
  subscriptions,
  onAdd,
  onUpdate,
  onDelete,
}) => {
  const { t } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubscription, setEditingSubscription] = useState<Subscription | undefined>();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSubscriptions = subscriptions.filter((sub) =>
    sub.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (sub: Subscription) => {
    setEditingSubscription(sub);
    setIsModalOpen(true);
  };

  const handleSubmit = (sub: Subscription) => {
    if (editingSubscription) {
      onUpdate(editingSubscription.id, sub);
    } else {
      onAdd(sub);
    }
    setIsModalOpen(false);
    setEditingSubscription(undefined);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setEditingSubscription(undefined);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{t.app.subscriptions}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t.app.manageSubscriptions}</p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          ➕ {t.app.addSubscription}
        </Button>
      </div>

      <Input
        placeholder={`🔍 ${t.app.search} ${t.app.subscriptions.toLowerCase()}...`}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      
      {filteredSubscriptions.length > 0 && (
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          {t.app.showing} {filteredSubscriptions.length} {t.app.of} {subscriptions.length} {t.app.subscriptions.toLowerCase()}
        </div>
      )}

      <SubscriptionList
        subscriptions={filteredSubscriptions}
        onEdit={handleEdit}
        onDelete={onDelete}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        title={editingSubscription ? `${t.app.edit} ${t.app.subscriptions}` : t.app.addSubscription}
      >
        <SubscriptionForm
          subscription={editingSubscription}
          onSubmit={handleSubmit}
          onCancel={handleClose}
        />
      </Modal>
    </div>
  );
};

