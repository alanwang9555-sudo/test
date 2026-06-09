import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  available: boolean;
}

interface MenuState {
  items: MenuItem[];
  loading: boolean;
  error: string | null;
}

const initialState: MenuState = {
  items: [],
  loading: false,
  error: null
};

export const fetchMenuItems = createAsyncThunk(
  'menu/fetchMenuItems',
  async (category: string) => {
    const url = category
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/menu?category=${category}`
      : `${process.env.NEXT_PUBLIC_API_URL}/api/menu`;
    const response = await axios.get(url);
    return response.data.data;
  }
);

const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenuItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMenuItems.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchMenuItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch menu items';
      });
  }
});

export default menuSlice.reducer;
