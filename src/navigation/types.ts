import type { NavigatorScreenParams } from '@react-navigation/native';

/**
 * Unauthenticated flow routes for Login and Registration.
 */
export type AuthStackParamList = {
  Login: { registrationNotice?: string } | undefined;
  Register: undefined;
};

/**
 * Home stack routes supporting recipe discovery and recipe detail inspection.
 */
export type HomeStackParamList = {
  HomeMain: undefined;
  RecipeDetails: {
    recipeId: string;
    recipeTitle?: string;
  };
};

/**
 * Authenticated bottom tab routes.
 */
export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  FavouritesTab: undefined;
  ProfileTab: undefined;
};
