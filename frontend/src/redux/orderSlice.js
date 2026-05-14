import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orders: [],
  selectedOrder: null,
  isLoading: false,
  error: null,
  pagination: {
    total: 0,
    pages: 0,
    currentPage: 1
  }
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setLoading(state, action) {
      state.isLoading = action.payload;
    },
    setOrders(state, action) {
      state.orders = action.payload.orders;
      if (action.payload.pagination) {
        state.pagination = action.payload.pagination;
      }
    },
    setSelectedOrder(state, action) {
      state.selectedOrder = action.payload;
    },
    addOrder(state, action) {
      state.orders.unshift(action.payload);
    },
    updateOrder(state, action) {
      const index = state.orders.findIndex(o => o._id === action.payload._id);
      if (index !== -1) {
        state.orders[index] = action.payload;
      }
    },
    cancelOrder(state, action) {
      const order = state.orders.find(o => o._id === action.payload);
      if (order) {
        order.orderStatus = 'cancelled';
      }
    },
    setError(state, action) {
      state.error = action.payload;
    }
  }
});

export const {
  setLoading,
  setOrders,
  setSelectedOrder,
  addOrder,
  updateOrder,
  cancelOrder,
  setError
} = orderSlice.actions;

export default orderSlice.reducer;
