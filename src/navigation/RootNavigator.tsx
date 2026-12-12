import React from 'react';
import { LoadingIndicator } from '../components';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';

export interface RootNavigatorProps {
  isAuthenticated?: boolean;
  isRestoringSession?: boolean;
}

/**
 * Top-level navigation switch between session restoration, auth flow, and main app tabs.
 */
export function RootNavigator({
  isAuthenticated = false,
  isRestoringSession = false,
}: RootNavigatorProps) {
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
