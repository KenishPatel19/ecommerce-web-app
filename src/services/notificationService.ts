import api from './api';
import type { Notification } from '@/types';

export const notificationService = {
  getByUser: async (userId: string) => {
    const { data } = await api.get<Notification[]>(`/notifications?userId=${userId}&_sort=createdAt&_order=desc`);
    return data;
  },

  markRead: async (id: string) => {
    const { data } = await api.patch<Notification>(`/notifications/${id}`, { read: true });
    return data;
  },

  markAllRead: async (userId: string) => {
    const { data: notifications } = await api.get<Notification[]>(`/notifications?userId=${userId}&read=false`);
    await Promise.all(notifications.map((n) => api.patch(`/notifications/${n.id}`, { read: true })));
  },

  create: async (notification: Omit<Notification, 'id'>) => {
    const { data } = await api.post<Notification>('/notifications', notification);
    return data;
  },
};
