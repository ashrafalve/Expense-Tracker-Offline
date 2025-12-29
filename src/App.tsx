import { useState, useEffect } from 'react';
import { useAppData } from './hooks/useAppData';
import { useDarkMode } from './hooks/useDarkMode';
import { useAppContext } from './contexts/AppContext';
import { Dashboard } from './components/Dashboard';
import { ExpenseManager } from './components/ExpenseManager';
import { IncomeManager } from './components/IncomeManager';
import { SubscriptionManager } from './components/SubscriptionManager';
import { SettingsDropdown } from './components/SettingsDropdown';
import { exportToCSV } from './utils/csvExport';
import './App.css';

type Tab = 'dashboard' | 'expenses' | 'income' | 'subscriptions';

// Tab config will be created inside component to use translations

function App() {
  const { data, addExpense, updateExpense, deleteExpense, addIncome, updateIncome, deleteIncome, addSubscription, updateSubscription, deleteSubscription } = useAppData();
  const { isDark, toggleDarkMode } = useDarkMode();
  const { currency, t } = useAppContext();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const tabConfig = [
    { id: 'dashboard' as Tab, label: t.app.dashboard, icon: '📊' },
    { id: 'expenses' as Tab, label: t.app.expenses, icon: '💸' },
    { id: 'income' as Tab, label: t.app.income, icon: '💰' },
    { id: 'subscriptions' as Tab, label: t.app.subscriptions, icon: '🔄' },
  ];

  useEffect(() => {
    const handleExportCSV = () => {
      exportToCSV(data, currency);
    };
    window.addEventListener('exportCSV', handleExportCSV);
    return () => window.removeEventListener('exportCSV', handleExportCSV);
  }, [data, currency]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 transition-all duration-300">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-lg border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-2xl">💰</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                  {t.app.title}
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t.app.subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <SettingsDropdown />
              <button
                onClick={toggleDarkMode}
                className="p-3 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 hover:scale-110 shadow-md hover:shadow-lg"
                aria-label="Toggle dark mode"
              >
                <span className="text-xl">{isDark ? '☀️' : '🌙'}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-700/50 sticky top-[73px] z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-2 overflow-x-auto py-2 scrollbar-hide">
            {tabConfig.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group relative px-6 py-3 text-sm font-semibold whitespace-nowrap rounded-xl transition-all duration-300 ${isActive
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30 scale-105'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700/50'
                    }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{tab.icon}</span>
                    <span>{tab.label}</span>
                  </span>
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
        <div className="transition-all duration-300">
          {activeTab === 'dashboard' && (
            <Dashboard expenses={data.expenses} income={data.income} />
          )}
          {activeTab === 'expenses' && (
            <ExpenseManager
              expenses={data.expenses}
              onAdd={addExpense}
              onUpdate={updateExpense}
              onDelete={deleteExpense}
            />
          )}
          {activeTab === 'income' && (
            <IncomeManager
              income={data.income}
              onAdd={addIncome}
              onUpdate={updateIncome}
              onDelete={deleteIncome}
            />
          )}
          {activeTab === 'subscriptions' && (
            <SubscriptionManager
              subscriptions={data.subscriptions}
              onAdd={addSubscription}
              onUpdate={updateSubscription}
              onDelete={deleteSubscription}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-gray-200/50 dark:border-gray-700/50 bg-white/40 dark:bg-gray-800/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            💾 <span className="font-medium">{t.app.offlineFirst}</span> - Your data stays on your device
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
