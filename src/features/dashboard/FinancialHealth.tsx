import { useQuery } from '@tanstack/react-query';
import { financialHealthApi } from '../../api/financialHealth';

export default function FinancialHealth() {
  const { data: healthData, isLoading } = useQuery({
    queryKey: ['financial-health'],
    queryFn: financialHealthApi.getScore,
  });

  if (isLoading) return <div>Loading...</div>;
  if (!healthData) return <div>No data available</div>;

  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthBg = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-blue-100';
    if (score >= 40) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Financial Health Score</h2>

      <div className={`${getHealthBg(healthData.overall_score)} p-8 rounded-lg`}>
        <div className="text-center">
          <div className={`text-6xl font-bold ${getHealthColor(healthData.overall_score)}`}>
            {healthData.overall_score}
          </div>
          <div className="text-2xl font-medium mt-2">{healthData.health_level}</div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-bold mb-4">Score Breakdown</h3>
        <div className="space-y-4">
          {Object.entries(healthData.components).map(([key, value]: [string, any]) => (
            <div key={key}>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium capitalize">{key.replace(/_/g, ' ')}</span>
                <span className="text-sm font-bold">{value}/20</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${getHealthColor(value * 5).replace('text', 'bg')}`}
                  style={{ width: `${(value / 20) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-bold mb-4">💡 Personalized Recommendations</h3>
        <ul className="space-y-3">
          {healthData.recommendations?.map((rec: string, idx: number) => (
            <li key={idx} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
              <span className="text-blue-600 text-xl">✓</span>
              <span className="text-sm">{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-bold mb-4">Understanding Your Score</h3>
        <div className="space-y-2 text-sm">
          <p><strong>Excellent (80-100):</strong> Outstanding financial health. Keep up the great work!</p>
          <p><strong>Good (60-79):</strong> Solid financial foundation with room for improvement.</p>
          <p><strong>Fair (40-59):</strong> Some financial concerns. Focus on the recommendations.</p>
          <p><strong>Poor (0-39):</strong> Significant financial challenges. Prioritize improvements.</p>
        </div>
      </div>
    </div>
  );
}
