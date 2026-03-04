import { apiClient } from './client';
import { AuthResponse } from '../types';

export const authApi = {
  login: async (username: string, password: string): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/login', { username, password });
    return response.data;
  },

  register: async (data: {
    username: string;
    password: string;
    email: string;
    first_name: string;
    last_name: string;
    phone_number?: string;
  }): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/register', data);
    return response.data;
  },
};
