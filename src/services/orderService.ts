import api from './api';
import type { Order } from '@/types';

export const orderService = {
  create: async (order: Omit<Order, 'id'>) => {
    const { data } = await api.post<Order>('/orders', order);
    return data;
  },

  getByUser: async (userId: string) => {
    const { data } = await api.get<Order[]>(`/orders?userId=${userId}&_sort=createdAt&_order=desc`);
    return data;
  },

  getById: async (id: string) => {
    const { data } = await api.get<Order>(`/orders/${id}`);
    return data;
  },

  getAll: async () => {
    const { data } = await api.get<Order[]>('/orders?_sort=createdAt&_order=desc');
    return data;
  },

  updateStatus: async (id: string, status: string) => {
    const { data } = await api.patch<Order>(`/orders/${id}`, { status });
    return data;
  },
};
