import React, { useState } from 'react';
import type { Income } from '../types';
import { IncomeForm } from './IncomeForm';
import { IncomeList } from './IncomeList';
import { Modal } from './Modal';
import { Button } from './Button';
import { Input } from './Input';
import { useAppContext } from '../contexts/AppContext';

interface IncomeManagerProps {
  income: Income[];
  onAdd: (income: Income) => void;
  onUpdate: (id: string, income: Income) => void;
  onDelete: (id: string) => void;
}

export const IncomeManager: React.FC<IncomeManagerProps> = ({
  income,
  onAdd,
  onUpdate,
  onDelete,
}) => {
  const { t } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIncome, setEditingIncome] = useState<Income | undefined>();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredIncome = income.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (item: Income) => {
    setEditingIncome(item);
    setIsModalOpen(true);
  };

  const handleSubmit = (item: Income) => {
    if (editingIncome) {
      onUpdate(editingIncome.id, item);
    } else {
      onAdd(item);
    }
    setIsModalOpen(false);
    setEditingIncome(undefined);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setEditingIncome(undefined);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{t.app.income}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t.app.trackIncome}</p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          ➕ {t.app.addIncome}
        </Button>
      </div>

      <Input
        placeholder={`🔍 ${t.app.search} ${t.app.income.toLowerCase()}...`}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      
      {filteredIncome.length > 0 && (
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          {t.app.showing} {filteredIncome.length} {t.app.of} {income.length} {t.app.income.toLowerCase()} {t.app.entries}
        </div>
      )}

      <IncomeList income={filteredIncome} onEdit={handleEdit} onDelete={onDelete} />

      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        title={editingIncome ? `${t.app.edit} ${t.app.income}` : t.app.addIncome}
      >
        <IncomeForm income={editingIncome} onSubmit={handleSubmit} onCancel={handleClose} />
      </Modal>
    </div>
  );
};

