import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../../stores/authStore';
import { financialHealthApi } from '../../api/financialHealth';
import { notificationApi } from '../../api/income';
import Overview from './Overview';
import Expenses from './Expenses';
import Budgets from './Budgets';
import Income from './Income';
import FinancialHealth from './FinancialHealth';
import Subscriptions from './Subscriptions';

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const location = useLocation();

  const { data: unreadCount } = useQuery({
    queryKey: ['notifications-unread'],
    queryFn: notificationApi.getUnreadCount,
    refetchInterval: 30000,
  });

  const navItems = [
    { path: '/dashboard', label: 'Overview', icon: '📊' },
    { path: '/dashboard/expenses', label: 'Expenses', icon: '💸' },
    { path: '/dashboard/budgets', label: 'Budgets', icon: '🎯' },
    { path: '/dashboard/income', label: 'Income', icon: '💰' },
    { path: '/dashboard/health', label: 'Financial Health', icon: '❤️' },
    { path: '/dashboard/subscriptions', label: 'Subscriptions', icon: '🔄' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">💰 Spend Wise</h1>
            <div className="flex items-center gap-4">
              <div className="relative">
                <button className="p-2 hover:bg-gray-100 rounded-full">
                  🔔
                  {unreadCount?.count > 0 && (
                    <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {unreadCount.count}
                    </span>
                  )}
                </button>
              </div>
              <span className="text-gray-700">👤 {user?.first_name}</span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex max-w-7xl mx-auto">
        <aside className="w-64 bg-white min-h-screen shadow-sm p-4">
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  location.pathname === item.path
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-6">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="expenses" element={<Expenses />} />
            <Route path="budgets" element={<Budgets />} />
            <Route path="income" element={<Income />} />
            <Route path="health" element={<FinancialHealth />} />
            <Route path="subscriptions" element={<Subscriptions />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
