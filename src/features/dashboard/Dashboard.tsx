import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../../stores/authStore';
import { financialHealthApi } from '../../api/financialHealth';
import { expenseApi } from '../../api/expenses';

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const { data: healthData } = useQuery({
    queryKey: ['financial-health'],
    queryFn: financialHealthApi.getScore,
  });

  const { data: expenses } = useQuery({
    queryKey: ['expenses'],
    queryFn: expenseApi.getAll,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Spend Wise</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-700">Welcome, {user?.first_name}</span>
            <button
              onClick={logout}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {healthData && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-bold mb-4">Financial Health</h2>
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {healthData.overall_score}
              </div>
              <div className="text-gray-600">{healthData.health_level}</div>
            </div>
          )}

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Recent Expenses</h2>
            <div className="space-y-2">
              {expenses?.slice(0, 5).map((expense) => (
                <div key={expense.id} className="flex justify-between border-b pb-2">
                  <span>{expense.description || expense.category}</span>
                  <span className="font-semibold">${expense.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
