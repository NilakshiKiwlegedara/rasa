import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { useTheme, type Palette, radius, spacing, typography } from '../theme';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';
export type FeatherIconName = React.ComponentProps<typeof Feather>['name'];

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: FeatherIconName;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/**
 * Reusable accessible button supporting loading states, icons, and brand variants.
 */
export function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  leftIcon,
  fullWidth = true,
  style,
  accessibilityLabel,
}: ButtonProps) {
  const { colors } = useTheme();
  const styles = buttonStyles;
  const variantStyles = createVariantStyles(colors);
  const pressedVariantStyles = createPressedStyles(colors);
  const isDisabled = disabled || loading;

  const textColor =
    variant === 'primary'
      ? colors.textOnPrimary
      : variant === 'danger'
        ? colors.error
        : colors.primary;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        fullWidth && styles.fullWidth,
        variantStyles[variant],
        pressed && !isDisabled && pressedVariantStyles[variant],
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <View style={styles.content}>
          {leftIcon ? (
            <Feather
              name={leftIcon}
              size={18}
              color={textColor}
              style={styles.icon}
            />
          ) : null}
          <Text style={[styles.label, { color: textColor }]}>{title}</Text>
        </View>
      )}
    </Pressable>
  );
}

const buttonStyles = StyleSheet.create({
  base: {
    minHeight: spacing.minTouchTarget,
    borderRadius: radius.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: spacing.sm,
  },
  label: {
    ...typography.button,
  },
  disabled: {
    opacity: 0.55,
  },
});

const createVariantStyles = (colors: Palette): Record<ButtonVariant, ViewStyle> => ({
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.primarySoft,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
  danger: {
    backgroundColor: colors.errorBackground,
    borderWidth: 1,
    borderColor: colors.errorBorder,
  },
});

const createPressedStyles = (colors: Palette): Record<ButtonVariant, ViewStyle> => ({
  primary: {
    backgroundColor: colors.primaryPressed,
  },
  secondary: {
    opacity: 0.85,
  },
  outline: {
    backgroundColor: colors.surfaceMuted,
  },
  danger: {
    opacity: 0.85,
  },
});
