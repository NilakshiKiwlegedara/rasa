import { dummyJsonApi } from '../../services/dummyJsonApi';
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
  RegisterRequest,
  RegisterResponse,
} from './types';

/**
 * RTK Query authentication endpoints injected into the shared DummyJSON API.
 */
export const authApi = dummyJsonApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: {
          ...credentials,
          expiresInMins: credentials.expiresInMins ?? 60,
        },
      }),
    }),

    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: (payload) => ({
        url: '/users/add',
        method: 'POST',
        body: payload,
      }),
    }),

    getMe: builder.query<AuthUser, string | void>({
      query: (explicitToken) => ({
        url: '/auth/me',
        method: 'GET',
        headers: explicitToken
          ? { Authorization: `Bearer ${explicitToken}` }
          : undefined,
      }),
      providesTags: ['AuthUser'],
    }),

    refreshToken: builder.mutation<RefreshTokenResponse, RefreshTokenRequest>({
      query: (payload) => ({
        url: '/auth/refresh',
        method: 'POST',
        body: {
          ...payload,
          expiresInMins: payload.expiresInMins ?? 60,
        },
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLazyGetMeQuery,
} = authApi;
