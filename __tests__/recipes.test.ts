/// <reference types="jest" />
import { nextPageOffset, uniqueRecipes } from '../src/features/recipes/pagination';
import type { Recipe, RecipesPageResponse } from '../src/features/recipes/types';
import reducer, { loaded, toggleFavourite } from '../src/features/favourites/favouritesSlice';
import { validateLogin } from '../src/features/auth/validation';

const recipe = (id: number): Recipe => ({
  id, name: `Recipe ${id}`, ingredients: [], instructions: [], prepTimeMinutes: 5,
  cookTimeMinutes: 10, servings: 2, difficulty: 'Easy', cuisine: 'Italian',
  caloriesPerServing: 100, tags: [], userId: 1, image: '', rating: 4.5, reviewCount: 2, mealType: [],
});
const page = (ids: number[], skip: number, total: number): RecipesPageResponse => ({
  recipes: ids.map(recipe), skip, total, limit: 10,
});
describe('Server pagination', () => {
  test('advances by the actual returned count and stops at total', () => {
    expect(nextPageOffset(page([1, 2], 0, 3))).toBe(2);
    expect(nextPageOffset(page([3], 2, 3))).toBeUndefined();
  });
  test('stops when the server returns an empty page', () => {
    expect(nextPageOffset(page([], 10, 30))).toBeUndefined();
  });
  test('deduplicates pages while keeping discovery order', () => {
    expect(uniqueRecipes([page([1, 2], 0, 3), page([2, 3], 2, 3)]).map((item) => item.id)).toEqual([1, 2, 3]);
  });
});
describe('Favourites reducer', () => {
  test('ignores taps until storage hydration completes', () => {
    const state = reducer(undefined, toggleFavourite({ userId: '1', recipe: recipe(1) }));
    expect(state.byUser).toEqual({});
  });
  test('adds then removes a favourite without duplicates', () => {
    const ready = reducer(undefined, loaded({ userId: '1', recipes: [] }));
    const saved = reducer(ready, toggleFavourite({ userId: '1', recipe: recipe(1) }));
    expect(saved.byUser['1'].recipes).toHaveLength(1);
    expect(reducer(saved, toggleFavourite({ userId: '1', recipe: recipe(1) })).byUser['1'].recipes).toEqual([]);
  });
  test('keeps different accounts separate', () => {
    const first = reducer(undefined, loaded({ userId: '1', recipes: [recipe(1)] }));
    const second = reducer(first, loaded({ userId: '2', recipes: [] }));
    expect(second.byUser['1'].recipes).toHaveLength(1);
    expect(second.byUser['2'].recipes).toEqual([]);
  });
});
describe('Login validation', () => {
  test('rejects whitespace-only username and empty password', () => {
    expect(validateLogin('   ', '')).toEqual({ username: 'Please enter your username.', password: 'Please enter your password.' });
  });
  test('accepts valid demo credentials', () => {
    expect(validateLogin('emilys', 'emilyspass')).toEqual({});
  });
});
