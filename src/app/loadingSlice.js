import { createSlice } from '@reduxjs/toolkit';

const loadingSlice = createSlice({
  name: 'loading',
  initialState: {
    isAppLoading: true,
  },
  reducers: {
    setAppLoading: (state, action) => {
      state.isAppLoading = action.payload;
    },
  },
});

export const { setAppLoading } = loadingSlice.actions;
export default loadingSlice.reducer;