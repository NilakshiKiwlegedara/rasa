import { Platform, ViewStyle } from 'react-native';

/**
 * Subtle elevation and shadow tokens tuned for light cream cards.
 */
export const shadows: Record<'card' | 'elevated', ViewStyle> = {
  card: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#1D2420',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
    },
    android: {
      elevation: 2,
    },
    default: {},
  }) ?? {},
  elevated: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#1D2420',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.08,
      shadowRadius: 16,
    },
    android: {
      elevation: 4,
    },
    default: {},
  }) ?? {},
};
