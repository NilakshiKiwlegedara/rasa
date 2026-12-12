import React, { useEffect } from 'react';
import { LoadingIndicator } from '../components';
import { restoreSession } from '../features/auth/authSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';

/**
 * Top-level navigation switch between session restoration, auth flow, and main app tabs.
 */
export function RootNavigator() {
  const dispatch = useAppDispatch();
  const { isAuthenticated, isRestoringSession } = useAppSelector(
    (state) => state.auth
  );

  useEffect(() => {
    void dispatch(restoreSession());
  }, [dispatch]);

  if (isRestoringSession) {
    return (
      <LoadingIndicator
        fullScreen
        message="Restoring your Rasa session..."
      />
    );
  }

  return isAuthenticated ? <MainTabNavigator /> : <AuthNavigator />;
}
