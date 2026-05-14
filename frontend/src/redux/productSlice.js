import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
  filteredProducts: [],
  selectedProduct: null,
  isLoading: false,
  error: null,
  filters: {
    category: 'all',
    priceRange: { min: 0, max: 10000 },
    sortBy: 'newest',
    search: '',
    page: 1,
    limit: 12
  },
  pagination: {
    total: 0,
    pages: 0,
    currentPage: 1
  },
  categories: []
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setLoading(state, action) {
      state.isLoading = action.payload;
    },
    setProducts(state, action) {
      state.products = action.payload.products;
      state.pagination = action.payload.pagination;
      state.filteredProducts = action.payload.products;
    },
    setSelectedProduct(state, action) {
      state.selectedProduct = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    setCategoryFilter(state, action) {
      state.filters.category = action.payload;
    },
    setPriceFilter(state, action) {
      state.filters.priceRange = action.payload;
    },
    setSortFilter(state, action) {
      state.filters.sortBy = action.payload;
    },
    setSearchQuery(state, action) {
      state.filters.search = action.payload;
    },
    setCategories(state, action) {
      state.categories = action.payload;
    },
    clearError(state) {
      state.error = null;
    }
  }
});

export const {
  setLoading,
  setProducts,
  setSelectedProduct,
  setError,
  setFilters,
  setCategoryFilter,
  setPriceFilter,
  setSortFilter,
  setSearchQuery,
  setCategories,
  clearError
} = productSlice.actions;

export default productSlice.reducer;
