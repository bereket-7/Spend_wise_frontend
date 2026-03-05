import { useQuery } from '@tanstack/react-query';
import { financialHealthApi } from '../../api/financialHealth';

export default function Subscriptions() {
  const { data: subscriptions, isLoading } = useQuery({
    queryKey: ['subscriptions'],
    queryFn: () => financialHealthApi.getSubscriptions(90),
  });

  if (isLoading) return <div>Loading...</div>;

  const totalMonthlyCost = subscriptions?.subscriptions?.reduce(
    (sum: number, sub: any) => sum + (sub.monthly_cost || 0),
    0
  ) || 0;

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Subscription Management</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600">Active Subscriptions</div>
          <div className="text-3xl font-bold text-blue-600">
            {subscriptions?.subscriptions?.length || 0}
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600">Monthly Cost</div>
          <div className="text-3xl font-bold text-red-600">${totalMonthlyCost.toFixed(2)}</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm text-gray-600">Annual Cost</div>
          <div className="text-3xl font-bold text-purple-600">${(totalMonthlyCost * 12).toFixed(2)}</div>
        </div>
      </div>

      {subscriptions?.insights && subscriptions.insights.length > 0 && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <h3 className="font-bold text-yellow-800 mb-2">💡 Insights</h3>
          <ul className="space-y-1">
            {subscriptions.insights.map((insight: string, idx: number) => (
              <li key={idx} className="text-sm text-yellow-700">• {insight}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-4">
        {subscriptions?.subscriptions?.map((sub: any, idx: number) => (
          <div key={idx} className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold">{sub.service_name}</h3>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                    {sub.frequency}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Amount: </span>
                    <span className="font-bold">${sub.amount}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Monthly Cost: </span>
                    <span className="font-bold text-red-600">${sub.monthly_cost?.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Annual Cost: </span>
                    <span className="font-bold text-purple-600">${sub.annual_cost?.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Occurrences: </span>
                    <span className="font-bold">{sub.occurrences}</span>
                  </div>
                </div>
                {sub.description && (
                  <p className="text-sm text-gray-600 mt-2">{sub.description}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {(!subscriptions?.subscriptions || subscriptions.subscriptions.length === 0) && (
        <div className="bg-white p-12 rounded-lg shadow text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold mb-2">No Subscriptions Detected</h3>
          <p className="text-gray-600">
            We haven't detected any recurring subscriptions in your expenses yet.
            Keep tracking your expenses and we'll automatically identify them!
          </p>
        </div>
      )}
    </div>
  );
}
