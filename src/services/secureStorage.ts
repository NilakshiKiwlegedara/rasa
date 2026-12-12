import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN_KEY = 'rasa_access_token';
const REFRESH_TOKEN_KEY = 'rasa_refresh_token';

export interface StoredTokens {
  accessToken: string | null;
  refreshToken: string | null;
}

/**
 * Persists authentication tokens in device-encrypted storage (Expo SecureStore).
 * Tokens are never stored in AsyncStorage because AsyncStorage is unencrypted.
 */
export async function saveAuthTokens(
  accessToken: string,
  refreshToken: string
): Promise<void> {
  await Promise.all([
    SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken),
    SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken),
  ]);
}

/**
 * Reads stored authentication tokens from Expo SecureStore on app startup.
 */
export async function getAuthTokens(): Promise<StoredTokens> {
  const [accessToken, refreshToken] = await Promise.all([
    SecureStore.getItemAsync(ACCESS_TOKEN_KEY),
    SecureStore.getItemAsync(REFRESH_TOKEN_KEY),
  ]);

  return { accessToken, refreshToken };
}

/**
 * Removes all stored authentication tokens on logout or invalid session reset.
 */
export async function clearAuthTokens(): Promise<void> {
  await Promise.all([
    SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
    SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
  ]);
}
