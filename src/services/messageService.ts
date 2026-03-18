import api from './api';
import type { Message } from '@/types';

export const messageService = {
  getConversation: async (userId: string) => {
    const { data: sent } = await api.get<Message[]>(`/messages?senderId=${userId}`);
    const { data: received } = await api.get<Message[]>(`/messages?receiverId=${userId}`);
    return [...sent, ...received].sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  },

  send: async (message: Omit<Message, 'id'>) => {
    const { data } = await api.post<Message>('/messages', message);
    return data;
  },
};
