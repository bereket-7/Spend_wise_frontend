import { apiClient } from './client';
import { FinancialHealth } from '../types';

export const financialHealthApi = {
  getScore: async (): Promise<FinancialHealth> => {
    const response = await apiClient.get('/financial-health');
    return response.data;
  },

  getSubscriptions: async (days: number = 90) => {
    const response = await apiClient.get(`/subscriptions?days=${days}`);
    return response.data;
  },

  getSpendingPatterns: async (days: number = 30) => {
    const response = await apiClient.get(`/spending-patterns?days=${days}`);
    return response.data;
  },
};
