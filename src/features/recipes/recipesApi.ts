import { dummyJsonApi } from '../../services/dummyJsonApi';
import { nextPageOffset } from './pagination';
import type { Recipe, RecipesPageResponse, RecipesQueryArgs } from './types';

export const RECIPES_PAGE_SIZE = 10;

/**
 * RTK Query recipe endpoints injected into the shared DummyJSON API.
 * Uses `infiniteQuery` for genuine server-side limit/skip pagination.
 */
export const recipesApi = dummyJsonApi.injectEndpoints({
  endpoints: (builder) => ({
    getRecipes: builder.infiniteQuery<
      RecipesPageResponse,
      RecipesQueryArgs | void,
      number
    >({
      infiniteQueryOptions: {
        initialPageParam: 0,
        refetchCachedPages: false,
        getNextPageParam: nextPageOffset,
      },
      query: ({ queryArg, pageParam }) => ({
        url: '/recipes',
        method: 'GET',
        params: {
          limit: queryArg?.limit ?? RECIPES_PAGE_SIZE,
          skip: pageParam,
        },
      }),
    }),

    getRecipeById: builder.query<Recipe, number>({
      query: (id) => ({
        url: `/recipes/${id}`,
        method: 'GET',
      }),
    }),
  }),
});

export const { useGetRecipesInfiniteQuery, useGetRecipeByIdQuery } = recipesApi;
