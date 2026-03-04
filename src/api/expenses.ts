import { apiClient } from './client';
import { Expense } from '../types';

export const expenseApi = {
  getAll: async (): Promise<Expense[]> => {
    const response = await apiClient.get('/expenses');
    return response.data;
  },

  getById: async (id: number): Promise<Expense> => {
    const response = await apiClient.get(`/expenses/${id}`);
    return response.data;
  },

  create: async (data: Omit<Expense, 'id' | 'user_id'>): Promise<Expense> => {
    const response = await apiClient.post('/expenses', data);
    return response.data;
  },

  update: async (id: number, data: Partial<Expense>): Promise<Expense> => {
    const response = await apiClient.put(`/expenses/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/expenses/${id}`);
  },

  categorize: async (description: string, amount?: number, merchant?: string) => {
    const params = new URLSearchParams({ description });
    if (amount) params.append('amount', amount.toString());
    if (merchant) params.append('merchant', merchant);
    const response = await apiClient.get(`/smart-categorize?${params}`);
    return response.data;
  },
};
