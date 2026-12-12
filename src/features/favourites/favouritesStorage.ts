import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AppDispatch, RootState } from '../../store';
import type { Recipe } from '../recipes/types';
import { loaded, loading, loadFailed, setWriteError, toggleFavourite } from './favouritesSlice';

const storageKey = (userId: string) => `rasa:favourites:v1:${userId}`;
// A queue ensures that rapid taps cannot leave an older snapshot on disk.
let pendingWrite = Promise.resolve();

export const hydrateFavourites = (userId: string) => async (dispatch: AppDispatch, getState: () => RootState) => {
  const status = getState().favourites.byUser[userId]?.status;
  if (status === 'ready' || status === 'loading') return;
  dispatch(loading(userId));
  try {
    await pendingWrite;
    const raw = await AsyncStorage.getItem(storageKey(userId));
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) throw new Error('Invalid saved recipes');
    const unique = new Map<number, Recipe>();
    for (const item of parsed) {
      if (!item || typeof item.id !== 'number' || typeof item.name !== 'string' || typeof item.rating !== 'number') {
        throw new Error('Invalid saved recipe');
      }
      unique.set(item.id, item as Recipe);
    }
    dispatch(loaded({ userId, recipes: Array.from(unique.values()) }));
  } catch {
    dispatch(loadFailed(userId));
  }
};

export const saveFavourites = (userId: string) => (dispatch: AppDispatch, getState: () => RootState) => {
  const entry = getState().favourites.byUser[userId];
  if (!entry || entry.status !== 'ready') return;
  const snapshot = JSON.stringify(entry.recipes);
  pendingWrite = pendingWrite.then(async () => {
    try {
      await AsyncStorage.setItem(storageKey(userId), snapshot);
      dispatch(setWriteError({ userId, failed: false }));
    } catch {
      dispatch(setWriteError({ userId, failed: true }));
    }
  });
  return pendingWrite;
};

export const toggleSavedRecipe = (userId: string, recipe: Recipe) => (dispatch: AppDispatch, getState: () => RootState) => {
  if (String(getState().auth.user?.id) !== userId || getState().favourites.byUser[userId]?.status !== 'ready') return;
  dispatch(toggleFavourite({ userId, recipe }));
  return dispatch(saveFavourites(userId));
};
