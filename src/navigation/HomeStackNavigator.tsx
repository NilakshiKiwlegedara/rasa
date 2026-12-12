import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { HomeScreen } from '../features/recipes/screens/HomeScreen';
import { RecipeDetailsScreen } from '../features/recipes/screens/RecipeDetailsScreen';
import { useTheme, typography } from '../theme';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

/**
 * Nested stack inside the Home tab connecting Home discovery to Recipe Details.
 */
export function HomeStackNavigator() {
  const { colors } = useTheme();
  return (
    <Stack.Navigator
      initialRouteName="HomeMain"
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          ...typography.h3,
          color: colors.textPrimary,
        },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="RecipeDetails"
        component={RecipeDetailsScreen}
        options={{
          title: 'Recipe Details',
          headerBackTitle: 'Home',
        }}
      />
    </Stack.Navigator>
  );
}
