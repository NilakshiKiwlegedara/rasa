export type RecipeDifficulty = 'Easy' | 'Medium' | 'Hard' | string;

/**
 * Strongly typed recipe model matching DummyJSON /recipes responses.
 */
export interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: RecipeDifficulty;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  userId: number;
  image: string;
  rating: number;
  reviewCount: number;
  mealType: string[];
}

/**
 * Paginated recipe list response returned by GET /recipes?limit=10&skip=0.
 */
export interface RecipesPageResponse {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
}

export interface RecipesQueryArgs {
  limit?: number;
}
