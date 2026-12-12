import type { Recipe, RecipesPageResponse } from './types';

export function nextPageOffset(page: RecipesPageResponse): number | undefined {
  const next = page.skip + page.recipes.length;
  return page.recipes.length > 0 && next < page.total ? next : undefined;
}

export function uniqueRecipes(pages: readonly RecipesPageResponse[]): Recipe[] {
  const byId = new Map<number, Recipe>();
  for (const page of pages) {
    for (const recipe of page.recipes) {
      if (!byId.has(recipe.id)) byId.set(recipe.id, recipe);
    }
  }
  return Array.from(byId.values());
}
