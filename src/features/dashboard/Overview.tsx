import { useQuery } from '@tanstack/react-query';
import { financialHealthApi } from '../../api/financialHealth';
import { expenseApi } from '../../api/expenses';
import { budgetApi } from '../../api/budgets';
import { incomeApi } from '../../api/income';

export default function Overview() {
  const { data: healthData } = useQuery({
    queryKey: ['financial-health'],
    queryFn: financialHealthApi.getScore,
  });

  const { data: expenses } = useQuery({
    queryKey: ['expenses'],
    queryFn: expenseApi.getAll,
  });

  const { data: budgets } = useQuery({
    queryKey: ['budgets'],
    queryFn: budgetApi.getAll,
  });

  const { data: incomeSummary } = useQuery({
    queryKey: ['income-summary'],
    queryFn: incomeApi.getSummary,
  });

  const totalExpenses = expenses?.reduce((sum: number, exp: any) => sum + parseFloat(exp.amount), 0) || 0;
  const totalBudget = budgets?.reduce((sum: number, b: any) => sum + parseFloat(b.amount), 0) || 0;

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Dashboard Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600">Total Expenses</div>
          <div className="text-3xl font-bold text-red-600">${totalExpenses.toFixed(2)}</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600">Total Budget</div>
          <div className="text-3xl font-bold text-blue-600">${totalBudget.toFixed(2)}</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600">Total Income</div>
          <div className="text-3xl font-bold text-green-600">
            ${incomeSummary?.total_income?.toFixed(2) || '0.00'}
          </div>
        </div>

        {healthData && (
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-sm text-gray-600">Financial Health</div>
            <div className="text-3xl font-bold text-purple-600">{healthData.overall_score}</div>
            <div className="text-sm text-gray-500">{healthData.health_level}</div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-4">Recent Expenses</h3>
          <div className="space-y-3">
            {expenses?.slice(0, 5).map((expense: any) => (
              <div key={expense.id} className="flex justify-between items-center border-b pb-2">
                <div>
                  <div className="font-medium">{expense.description || expense.category}</div>
                  <div className="text-sm text-gray-500">{expense.date}</div>
                </div>
                <div className="font-bold text-red-600">${expense.amount}</div>
              </div>
            ))}
          </div>
        </div>

        {healthData && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4">Recommendations</h3>
            <ul className="space-y-2">
              {healthData.recommendations?.map((rec: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-blue-600">💡</span>
                  <span className="text-sm">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
