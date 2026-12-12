import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Recipe } from '../recipes/types';

export interface SavedRecipes {
  recipes: Recipe[];
  status: 'loading' | 'ready' | 'error';
  writeError: boolean;
}
export interface FavouritesState {
  byUser: Record<string, SavedRecipes>;
}
const initialState: FavouritesState = { byUser: {} };

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    loading: (state, action: PayloadAction<string>) => {
      state.byUser[action.payload] = { recipes: [], status: 'loading', writeError: false };
    },
    loaded: (state, action: PayloadAction<{ userId: string; recipes: Recipe[] }>) => {
      const { userId, recipes } = action.payload;
      state.byUser[userId] = { recipes, status: 'ready', writeError: false };
    },
    loadFailed: (state, action: PayloadAction<string>) => {
      state.byUser[action.payload] = { recipes: [], status: 'error', writeError: false };
    },
    toggleFavourite: (state, action: PayloadAction<{ userId: string; recipe: Recipe }>) => {
      const { userId, recipe } = action.payload;
      const entry = state.byUser[userId];
      if (!entry || entry.status !== 'ready') return;
      const index = entry.recipes.findIndex((item) => item.id === recipe.id);
      if (index >= 0) entry.recipes.splice(index, 1);
      else entry.recipes.unshift(recipe);
    },
    setWriteError: (state, action: PayloadAction<{ userId: string; failed: boolean }>) => {
      const entry = state.byUser[action.payload.userId];
      if (entry) entry.writeError = action.payload.failed;
    },
  },
});
export const { loading, loaded, loadFailed, toggleFavourite, setWriteError } = favouritesSlice.actions;
export default favouritesSlice.reducer;
