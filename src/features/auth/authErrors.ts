import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { getApiErrorMessage } from '../../services/apiErrors';

/**
 * Converts RTK Query auth errors into readable messages for inline banners.
 */
export function getAuthErrorMessage(
  error: FetchBaseQueryError | SerializedError | unknown,
  fallback = 'Something went wrong. Please try again.'
): string {
  return getApiErrorMessage(error, fallback);
}
