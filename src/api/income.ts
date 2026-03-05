import { apiClient } from './client';

export const incomeApi = {
  getAll: async () => {
    const response = await apiClient.get('/incomes');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await apiClient.get(`/incomes/${id}`);
    return response.data;
  },

  getSummary: async () => {
    const response = await apiClient.get('/incomes/summary');
    return response.data;
  },

  create: async (data: any) => {
    const response = await apiClient.post('/incomes', data);
    return response.data;
  },

  update: async (id: number, data: any) => {
    const response = await apiClient.put(`/incomes/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`/incomes/${id}`);
  },
};

export const notificationApi = {
  getAll: async () => {
    const response = await apiClient.get('/notifications');
    return response.data;
  },

  getUnreadCount: async () => {
    const response = await apiClient.get('/notifications/unread-count');
    return response.data;
  },

  markAsRead: async (id: number) => {
    const response = await apiClient.put(`/notifications/${id}/read`);
    return response.data;
  },

  markAllAsRead: async () => {
    const response = await apiClient.put('/notifications/read-all');
    return response.data;
  },

  delete: async (id: number) => {
    await apiClient.delete(`/notifications/${id}`);
  },
};
