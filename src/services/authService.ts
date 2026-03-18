import api from './api';
import type { User } from '@/types';

interface LoginPayload { email: string; password: string; }
interface RegisterPayload { name: string; email: string; password: string; }

export const authService = {
  login: async (payload: LoginPayload) => {
    // Mock JWT auth using json-server
    const { data: users } = await api.get<User[]>(`/users?email=${payload.email}`);
    const user = users.find((u) => u.email === payload.email && u.password === payload.password);
    if (!user) throw new Error('Invalid email or password');
    // Generate mock token
    const token = btoa(JSON.stringify({ id: user.id, role: user.role, exp: Date.now() + 86400000 }));
    const { password: _, ...safeUser } = user;
    return { user: safeUser as User, token };
  },

  register: async (payload: RegisterPayload) => {
    const { data: existing } = await api.get<User[]>(`/users?email=${payload.email}`);
    if (existing.length > 0) throw new Error('Email already registered');
    const newUser: Omit<User, 'id'> & { password: string } = {
      ...payload,
      role: 'user',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${payload.name}`,
      phone: '',
      address: { street: '', city: '', state: '', zip: '' },
      createdAt: new Date().toISOString(),
    };
    const { data: created } = await api.post<User>('/users', newUser);
    const token = btoa(JSON.stringify({ id: created.id, role: created.role, exp: Date.now() + 86400000 }));
    const { password: _, ...safeUser } = created as User & { password: string };
    return { user: safeUser as User, token };
  },

  updateProfile: async (id: string, data: Partial<User>) => {
    const { data: updated } = await api.patch<User>(`/users/${id}`, data);
    return updated;
  },
};
