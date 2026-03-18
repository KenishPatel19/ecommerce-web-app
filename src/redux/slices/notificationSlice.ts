import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Notification } from '@/types';
import { notificationService } from '@/services/notificationService';

interface NotificationState {
  items: Notification[];
  isLoading: boolean;
}

const initialState: NotificationState = { items: [], isLoading: false };

export const fetchNotifications = createAsyncThunk(
  'notifications/fetch',
  async (userId: string) => notificationService.getByUser(userId)
);

export const markNotificationRead = createAsyncThunk(
  'notifications/markRead',
  async (id: string) => notificationService.markRead(id)
);

export const markAllNotificationsRead = createAsyncThunk(
  'notifications/markAllRead',
  async (userId: string) => { await notificationService.markAllRead(userId); return userId; }
);

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action) => { state.items.unshift(action.payload); },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.fulfilled, (state, action) => { state.items = action.payload; })
      .addCase(markNotificationRead.fulfilled, (state, action) => {
        const idx = state.items.findIndex((n) => n.id === action.payload.id);
        if (idx >= 0) state.items[idx].read = true;
      })
      .addCase(markAllNotificationsRead.fulfilled, (state) => {
        state.items.forEach((n) => { n.read = true; });
      });
  },
});

export const { addNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
