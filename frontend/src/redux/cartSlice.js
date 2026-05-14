import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
  isLoading: false,
  error: null,
  couponCode: null,
  discountPercentage: 0,
  shippingCost: 0
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setLoading(state, action) {
      state.isLoading = action.payload;
    },
    setCart(state, action) {
      state.items = action.payload.items;
      state.totalItems = action.payload.totalItems;
      state.totalPrice = action.payload.totalPrice;
      state.discountPercentage = action.payload.discountPercentage || 0;
      state.shippingCost = action.payload.shippingCost || 0;
    },
    addToCart(state, action) {
      const item = action.payload;
      const existingItem = state.items.find(i => i.product?._id === item.product._id);
      
      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        state.items.push(item);
      }
      
      state.totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
      state.totalPrice = state.items.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    },
    updateCartItem(state, action) {
      const { productId, quantity } = action.payload;
      const item = state.items.find(i => i.product?._id === productId);
      
      if (item) {
        item.quantity = quantity;
      }
      
      state.totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
      state.totalPrice = state.items.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(i => i.product?._id !== action.payload);
      state.totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
      state.totalPrice = state.items.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    },
    clearCart(state) {
      state.items = [];
      state.totalItems = 0;
      state.totalPrice = 0;
      state.couponCode = null;
      state.discountPercentage = 0;
    },
    applyCoupon(state, action) {
      state.couponCode = action.payload.code;
      state.discountPercentage = action.payload.discountPercentage;
    },
    setError(state, action) {
      state.error = action.payload;
    }
  }
});

export const {
  setLoading,
  setCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  applyCoupon,
  setError
} = cartSlice.actions;

export default cartSlice.reducer;
