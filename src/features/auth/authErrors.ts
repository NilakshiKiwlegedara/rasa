import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

/**
 * Converts RTK Query errors into readable messages for inline banners.
 */
export function getAuthErrorMessage(
  error: FetchBaseQueryError | SerializedError | unknown,
  fallback = 'Something went wrong. Please try again.'
): string {
  if (!error || typeof error !== 'object') {
    return fallback;
  }

  if ('status' in error) {
    const fetchError = error as FetchBaseQueryError;

    if (
      fetchError.data &&
      typeof fetchError.data === 'object' &&
      'message' in fetchError.data &&
      typeof (fetchError.data as { message?: unknown }).message === 'string'
    ) {
      return (fetchError.data as { message: string }).message;
    }

    if (fetchError.status === 'FETCH_ERROR') {
      return 'Unable to reach DummyJSON. Please check your internet connection.';
    }

    if (fetchError.status === 'TIMEOUT_ERROR') {
      return 'The request timed out. Please try again.';
    }
  }

  if ('message' in error && typeof (error as SerializedError).message === 'string') {
    return (error as SerializedError).message ?? fallback;
  }

  return fallback;
}
