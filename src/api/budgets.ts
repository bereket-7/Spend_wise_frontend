import { apiClient } from './client';
import { Budget } from '../types';

export const budgetApi = {
  getAll: async (): Promise<Budget[]> => {
    const response = await apiClient.get('/budgets');
    return response.data;
  },

  getById: async (id: number): Promise<Budget> => {
    const response = await apiClient.get(`/budgets/${id}`);
    return response.data;
  },

  create: async (data: Omit<Budget, 'id' | 'user_id'>): Promise<Budget> => {
    const response = await apiClient.post('/budgets', data);
    return response.data;
  },

  update: async (id: number, data: Partial<Budget>): Promise<Budget> => {
    const response = await apiClient.put(`/budgets/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/budgets/${id}`);
  },
};
