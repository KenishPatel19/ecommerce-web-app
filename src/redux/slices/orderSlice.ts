import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Order } from '@/types';
import { orderService } from '@/services/orderService';

interface OrderState {
  items: Order[];
  selected: Order | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: OrderState = { items: [], selected: null, isLoading: false, error: null };

export const fetchUserOrders = createAsyncThunk(
  'orders/fetchByUser',
  async (userId: string, { rejectWithValue }) => {
    try { return await orderService.getByUser(userId); }
    catch (err: unknown) { return rejectWithValue(err instanceof Error ? err.message : 'Failed'); }
  }
);

export const fetchAllOrders = createAsyncThunk(
  'orders/fetchAll',
  async (_, { rejectWithValue }) => {
    try { return await orderService.getAll(); }
    catch (err: unknown) { return rejectWithValue(err instanceof Error ? err.message : 'Failed'); }
  }
);

export const fetchOrderById = createAsyncThunk(
  'orders/fetchById',
  async (id: string, { rejectWithValue }) => {
    try { return await orderService.getById(id); }
    catch (err: unknown) { return rejectWithValue(err instanceof Error ? err.message : 'Failed'); }
  }
);

export const createOrder = createAsyncThunk(
  'orders/create',
  async (order: Omit<Order, 'id'>, { rejectWithValue }) => {
    try { return await orderService.create(order); }
    catch (err: unknown) { return rejectWithValue(err instanceof Error ? err.message : 'Failed'); }
  }
);

export const updateOrderStatus = createAsyncThunk(
  'orders/updateStatus',
  async ({ id, status }: { id: string; status: string }, { rejectWithValue }) => {
    try { return await orderService.updateStatus(id, status); }
    catch (err: unknown) { return rejectWithValue(err instanceof Error ? err.message : 'Failed'); }
  }
);

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearSelected: (state) => { state.selected = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserOrders.pending, (state) => { state.isLoading = true; })
      .addCase(fetchUserOrders.fulfilled, (state, action) => { state.isLoading = false; state.items = action.payload; })
      .addCase(fetchUserOrders.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })
      .addCase(fetchAllOrders.pending, (state) => { state.isLoading = true; })
      .addCase(fetchAllOrders.fulfilled, (state, action) => { state.isLoading = false; state.items = action.payload; })
      .addCase(fetchAllOrders.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })
      .addCase(fetchOrderById.fulfilled, (state, action) => { state.selected = action.payload; })
      .addCase(createOrder.fulfilled, (state, action) => { state.items.unshift(action.payload); })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const idx = state.items.findIndex((o) => o.id === action.payload.id);
        if (idx >= 0) state.items[idx] = action.payload;
      });
  },
});

export const { clearSelected } = orderSlice.actions;
export default orderSlice.reducer;
