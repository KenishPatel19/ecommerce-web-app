import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  isMobileMenuOpen: boolean;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isChatOpen: boolean;
}

const initialState: UiState = {
  isMobileMenuOpen: false,
  isCartOpen: false,
  isSearchOpen: false,
  isChatOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleMobileMenu: (state) => { state.isMobileMenuOpen = !state.isMobileMenuOpen; },
    setCartOpen: (state, action: PayloadAction<boolean>) => { state.isCartOpen = action.payload; },
    setSearchOpen: (state, action: PayloadAction<boolean>) => { state.isSearchOpen = action.payload; },
    setChatOpen: (state, action: PayloadAction<boolean>) => { state.isChatOpen = action.payload; },
    closeAll: (state) => {
      state.isMobileMenuOpen = false;
      state.isCartOpen = false;
      state.isSearchOpen = false;
    },
  },
});

export const { toggleMobileMenu, setCartOpen, setSearchOpen, setChatOpen, closeAll } = uiSlice.actions;
export default uiSlice.reducer;
