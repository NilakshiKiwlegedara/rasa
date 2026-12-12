import { DefaultTheme, Theme as NavigationTheme } from '@react-navigation/native';
import { colors } from './colors';
import { radius } from './radius';
import { shadows } from './shadows';
import { spacing } from './spacing';
import { typography } from './typography';

export const theme = {
  colors,
  spacing,
  typography,
  radius,
  shadows,
} as const;

/**
 * React Navigation theme synchronized with Rasa's warm cream and forest green tokens.
 */
export const navigationTheme: NavigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.textPrimary,
    border: colors.border,
    notification: colors.accent,
  },
};

export { colors, radius, shadows, spacing, typography };
export type AppTheme = typeof theme;
export { ThemeProvider, useTheme } from './ThemeProvider';
export type { Palette } from './colors';
