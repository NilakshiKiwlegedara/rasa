import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import type { Recipe } from '../recipes/types';
import { hydrateFavourites, saveFavourites, toggleSavedRecipe } from './favouritesStorage';

const empty: Recipe[] = [];
export function useFavourites() {
  const dispatch = useAppDispatch();
  const id = useAppSelector((state) => state.auth.user?.id);
  const userId = id == null ? null : String(id);
  const entry = useAppSelector((state) => userId ? state.favourites.byUser[userId] : undefined);
  useEffect(() => {
    if (userId) void dispatch(hydrateFavourites(userId));
  }, [dispatch, userId]);
  const toggle = useCallback((recipe: Recipe) => {
    if (userId) void dispatch(toggleSavedRecipe(userId, recipe));
  }, [dispatch, userId]);
  const retry = useCallback(() => {
    if (!userId) return;
    if (entry?.status === 'error') void dispatch(hydrateFavourites(userId));
    else void dispatch(saveFavourites(userId));
  }, [dispatch, userId, entry?.status]);
  return { recipes: entry?.recipes ?? empty, ready: entry?.status === 'ready',
    error: entry?.status === 'error' ? 'Could not load saved recipes.' : entry?.writeError ? 'Could not save favourites. Retry before closing the app.' : null,
    toggle, retry };
}
