import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import { dummyJsonApi } from '../services/dummyJsonApi';

/**
 * Central Redux store combining application feature slices and RTK Query APIs.
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,
    [dummyJsonApi.reducerPath]: dummyJsonApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(dummyJsonApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
