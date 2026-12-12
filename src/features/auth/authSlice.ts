import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { dummyJsonApi } from '../../services/dummyJsonApi';
import {
  clearAuthTokens,
  getAuthTokens,
  saveAuthTokens,
} from '../../services/secureStorage';
import { authApi } from './authApi';
import type { AuthState, AuthUser, LoginResponse } from './types';

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isRestoringSession: true,
};

interface RestoredSession {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
}

/**
 * Restores a previous session from Expo SecureStore when the app launches.
 * Validates the stored access token via /auth/me and falls back to /auth/refresh
 * if the access token has expired.
 */
export const restoreSession = createAsyncThunk<RestoredSession | null>(
  'auth/restoreSession',
  async (_, { dispatch }) => {
    const { accessToken, refreshToken } = await getAuthTokens();

    if (!accessToken) {
      return null;
    }

    try {
      const user = await dispatch(
        authApi.endpoints.getMe.initiate(accessToken, { forceRefetch: true })
      ).unwrap();

      return {
        user,
        accessToken,
        refreshToken: refreshToken ?? '',
      };
    } catch {
      // Attempt token refresh if a refresh token is available
      if (refreshToken) {
        try {
          const refreshed = await dispatch(
            authApi.endpoints.refreshToken.initiate({ refreshToken })
          ).unwrap();

          await saveAuthTokens(refreshed.accessToken, refreshed.refreshToken);

          const user = await dispatch(
            authApi.endpoints.getMe.initiate(refreshed.accessToken, {
              forceRefetch: true,
            })
          ).unwrap();

          return {
            user,
            accessToken: refreshed.accessToken,
            refreshToken: refreshed.refreshToken,
          };
        } catch {
          await clearAuthTokens();
          return null;
        }
      }

      await clearAuthTokens();
      return null;
    }
  }
);

/**
 * Signs the user in, stores tokens in SecureStore, and updates Redux state.
 */
export const persistLoginSession = createAsyncThunk<
  RestoredSession,
  LoginResponse
>('auth/persistLoginSession', async (loginData) => {
  await saveAuthTokens(loginData.accessToken, loginData.refreshToken);

  const user: AuthUser = {
    id: loginData.id,
    username: loginData.username,
    email: loginData.email,
    firstName: loginData.firstName,
    lastName: loginData.lastName,
    gender: loginData.gender,
    image: loginData.image,
  };

  return {
    user,
    accessToken: loginData.accessToken,
    refreshToken: loginData.refreshToken,
  };
});

/**
 * Clears SecureStore tokens, resets auth state, and clears RTK Query cache.
 */
export const logoutUser = createAsyncThunk<void>(
  'auth/logoutUser',
  async (_, { dispatch }) => {
    await clearAuthTokens();
    dispatch(dummyJsonApi.util.resetApiState());
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthUser: (state, action: PayloadAction<AuthUser>) => {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(restoreSession.pending, (state) => {
        state.isRestoringSession = true;
      })
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.isRestoringSession = false;
        if (action.payload) {
          state.user = action.payload.user;
          state.accessToken = action.payload.accessToken;
          state.refreshToken = action.payload.refreshToken;
          state.isAuthenticated = true;
        } else {
          state.user = null;
          state.accessToken = null;
          state.refreshToken = null;
          state.isAuthenticated = false;
        }
      })
      .addCase(restoreSession.rejected, (state) => {
        state.isRestoringSession = false;
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.isAuthenticated = false;
      })
      .addCase(persistLoginSession.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.isAuthenticated = true;
        state.isRestoringSession = false;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.isAuthenticated = false;
      });
  },
});

export const { setAuthUser } = authSlice.actions;
export default authSlice.reducer;
