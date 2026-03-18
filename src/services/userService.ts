import api from './api';
import type { User } from '@/types';

export const userService = {
  getAll: async () => {
    const { data } = await api.get<User[]>('/users');
    return data.map(({ password: _, ...u }) => u as User);
  },

  getById: async (id: string) => {
    const { data } = await api.get<User>(`/users/${id}`);
    const { password: _, ...safeUser } = data as User & { password?: string };
    return safeUser as User;
  },

  update: async (id: string, payload: Partial<User>) => {
    const { data } = await api.patch<User>(`/users/${id}`, payload);
    return data;
  },

  delete: async (id: string) => {
    await api.delete(`/users/${id}`);
  },
};
