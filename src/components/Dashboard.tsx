import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Expense, Income, ExpenseCategory } from '../types';
import { Button } from './Button';
import { useAppContext } from '../contexts/AppContext';
import { formatCurrency } from '../utils/currency';

interface DashboardProps {
  expenses: Expense[];
  income: Income[];
}

const COLORS = {
  Food: '#0088FE',
  Transport: '#00C49F',
  Bills: '#FFBB28',
  Entertainment: '#FF8042',
  Other: '#8884D8',
};

export const Dashboard: React.FC<DashboardProps> = ({ expenses, income }) => {
  const { currency, t } = useAppContext();
  
  const totalIncome = useMemo(() => {
    return income.reduce((sum, item) => sum + item.amount, 0);
  }, [income]);

  const totalExpenses = useMemo(() => {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [expenses]);

  const balance = totalIncome - totalExpenses;

  const categoryData = useMemo(() => {
    const categoryMap = new Map<ExpenseCategory, number>();
    expenses.forEach((expense) => {
      const current = categoryMap.get(expense.category) || 0;
      categoryMap.set(expense.category, current + expense.amount);
    });

    return Array.from(categoryMap.entries()).map(([name, value]) => ({
      name,
      value: Number(value.toFixed(2)),
    }));
  }, [expenses]);

  const monthlyData = useMemo(() => {
    const monthMap = new Map<string, number>();
    expenses.forEach((expense) => {
      const date = new Date(expense.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const current = monthMap.get(monthKey) || 0;
      monthMap.set(monthKey, current + expense.amount);
    });

    return Array.from(monthMap.entries())
      .map(([name, value]) => ({
        name,
        value: Number(value.toFixed(2)),
      }))
      .sort((a, b) => a.name.localeCompare(b.name))
      .slice(-6); // Last 6 months
  }, [expenses]);

  const handleExportCSV = () => {
    // CSV export functionality will be implemented in the main App component
    const event = new CustomEvent('exportCSV');
    window.dispatchEvent(event);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{t.app.dashboard}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t.app.trackSpending}</p>
        </div>
        <Button variant="primary" onClick={handleExportCSV}>
          📥 {t.app.exportCSV}
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="group relative bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-2xl shadow-lg border border-green-200/50 dark:border-green-800/50 hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-200/20 dark:bg-green-800/20 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-green-700 dark:text-green-400 uppercase tracking-wide">{t.app.totalIncome}</h3>
              <span className="text-2xl">💰</span>
            </div>
            <p className="text-4xl font-bold text-green-600 dark:text-green-400 mb-1">
              {formatCurrency(totalIncome, currency)}
            </p>
            <p className="text-xs text-green-600/70 dark:text-green-400/70">{income.length} {t.app.entries}</p>
          </div>
        </div>
        
        <div className="group relative bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20 p-6 rounded-2xl shadow-lg border border-red-200/50 dark:border-red-800/50 hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-200/20 dark:bg-red-800/20 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-red-700 dark:text-red-400 uppercase tracking-wide">{t.app.totalExpenses}</h3>
              <span className="text-2xl">💸</span>
            </div>
            <p className="text-4xl font-bold text-red-600 dark:text-red-400 mb-1">
              {formatCurrency(totalExpenses, currency)}
            </p>
            <p className="text-xs text-red-600/70 dark:text-red-400/70">{expenses.length} {t.app.entries}</p>
          </div>
        </div>
        
        <div className={`group relative bg-gradient-to-br p-6 rounded-2xl shadow-lg border hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden ${
          balance >= 0
            ? 'from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200/50 dark:border-blue-800/50'
            : 'from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 border-orange-200/50 dark:border-orange-800/50'
        }`}>
          <div className={`absolute top-0 right-0 w-32 h-32 rounded-full -mr-16 -mt-16 blur-2xl ${
            balance >= 0
              ? 'bg-blue-200/20 dark:bg-blue-800/20'
              : 'bg-orange-200/20 dark:bg-orange-800/20'
          }`}></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <h3 className={`text-sm font-semibold uppercase tracking-wide ${
                balance >= 0
                  ? 'text-blue-700 dark:text-blue-400'
                  : 'text-orange-700 dark:text-orange-400'
              }`}>{t.app.balance}</h3>
              <span className="text-2xl">{balance >= 0 ? '✅' : '⚠️'}</span>
            </div>
            <p className={`text-4xl font-bold mb-1 ${
              balance >= 0
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-orange-600 dark:text-orange-400'
            }`}>
              {formatCurrency(balance, currency)}
            </p>
            <p className={`text-xs ${
              balance >= 0
                ? 'text-blue-600/70 dark:text-blue-400/70'
                : 'text-orange-600/70 dark:text-orange-400/70'
            }`}>
              {balance >= 0 ? t.app.inTheGreen : t.app.overBudget}
            </p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Pie Chart */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl">📊</span>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {t.app.expensesByCategory}
            </h3>
          </div>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }: { name: string; percent: number }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  innerRadius={40}
                  fill="#8884d8"
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={800}
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[entry.name as ExpenseCategory] || COLORS.Other}
                    />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => formatCurrency(value, currency)}
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    padding: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex flex-col items-center justify-center h-[300px] text-gray-500 dark:text-gray-400">
              <span className="text-4xl mb-2">📭</span>
              <p>{t.app.noData}</p>
              <p className="text-xs mt-1">{t.app.addFirstExpense}</p>
            </div>
          )}
        </div>

        {/* Monthly Trend Bar Chart */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl">📈</span>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {t.app.monthlyTrend}
            </h3>
          </div>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  stroke="#9ca3af"
                />
                <YAxis 
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  stroke="#9ca3af"
                />
                <Tooltip 
                  formatter={(value: number) => formatCurrency(value, currency)}
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    padding: '8px'
                  }}
                />
                <Legend />
                <Bar 
                  dataKey="value" 
                  fill="url(#colorGradient)" 
                  name="Expenses ($)"
                  radius={[8, 8, 0, 0]}
                  animationDuration={800}
                />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.8}/>
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex flex-col items-center justify-center h-[300px] text-gray-500 dark:text-gray-400">
              <span className="text-4xl mb-2">📭</span>
              <p>No expense data available</p>
              <p className="text-xs mt-1">Add expenses to see monthly trends</p>
            </div>
          )}
        </div>
      </div>

      {/* Category Summary */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl">🏷️</span>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {t.app.categoryBreakdown}
            </h3>
          </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {categoryData.length > 0 ? (
            categoryData.map((item, index) => (
              <div
                key={item.name}
                className="group p-5 rounded-xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer animate-slideIn"
                style={{
                  animationDelay: `${index * 100}ms`,
                  borderLeftColor: COLORS[item.name as ExpenseCategory] || COLORS.Other,
                  borderLeftWidth: '5px',
                  borderColor: `${COLORS[item.name as ExpenseCategory] || COLORS.Other}40`,
                  backgroundColor: `${COLORS[item.name as ExpenseCategory] || COLORS.Other}08`,
                }}
              >
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{item.name}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(item.value, currency)}
                </p>
                <div className="mt-2 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${(item.value / totalExpenses) * 100}%`,
                      backgroundColor: COLORS[item.name as ExpenseCategory] || COLORS.Other,
                    }}
                  />
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-8">
              <span className="text-4xl mb-2 block">📭</span>
              <p className="text-gray-500 dark:text-gray-400">{t.app.noData}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

