import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

/**
 * Minimal state shape needed by prepareHeaders without creating a
 * circular dependency between the store and API slices.
 */
interface AuthStateSlice {
  auth?: {
    accessToken: string | null;
  };
}

/**
 * Base RTK Query API for DummyJSON endpoints (authentication and user profile).
 * Feature modules inject their own endpoints using `dummyJsonApi.injectEndpoints`.
 */
export const dummyJsonApi = createApi({
  reducerPath: 'dummyJsonApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
    prepareHeaders: (headers, { getState, endpoint }) => {
      const state = getState() as AuthStateSlice;
      const token = state.auth?.accessToken;

      if (token && endpoint === 'getMe' && !headers.has('Authorization')) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['AuthUser'],
  endpoints: () => ({}),
});
