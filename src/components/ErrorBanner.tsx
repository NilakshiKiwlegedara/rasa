import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme, type Palette, radius, spacing, typography } from '../theme';

export interface ErrorBannerProps {
  title?: string;
  message: string;
  variant?: 'error' | 'info' | 'success';
  onRetry?: () => void;
  onDismiss?: () => void;
}

/**
 * Reusable feedback banner for API errors, informational notices, and success alerts.
 */
export function ErrorBanner({
  title,
  message,
  variant = 'error',
  onRetry,
  onDismiss,
}: ErrorBannerProps) {
  const { colors } = useTheme();
  const styles = React.useMemo(() => createStyles(colors), [colors]);
  const variantPalette = createVariantPalette(colors);
  const palette = variantPalette[variant];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: palette.background,
          borderColor: palette.border,
        },
      ]}
      accessibilityRole="alert"
    >
      <Feather
        name={palette.icon}
        size={18}
        color={palette.accent}
        style={styles.icon}
      />

      <View style={styles.body}>
        {title ? (
          <Text style={[styles.title, { color: palette.accent }]}>{title}</Text>
        ) : null}
        <Text style={[styles.message, { color: palette.text }]}>{message}</Text>

        {onRetry ? (
          <Pressable
            onPress={onRetry}
            accessibilityRole="button"
            style={styles.retryButton}
          >
            <Feather name="refresh-cw" size={14} color={palette.accent} />
            <Text style={[styles.retryText, { color: palette.accent }]}>
              Try again
            </Text>
          </Pressable>
        ) : null}
      </View>

      {onDismiss ? (
        <Pressable
          onPress={onDismiss}
          accessibilityRole="button"
          accessibilityLabel="Dismiss message"
          hitSlop={8}
          style={styles.dismissButton}
        >
          <Feather name="x" size={16} color={palette.accent} />
        </Pressable>
      ) : null}
    </View>
  );
}

const createVariantPalette = (colors: Palette) => ({
  error: {
    background: colors.errorBackground,
    border: colors.errorBorder,
    accent: colors.error,
    text: colors.error,
    icon: 'alert-circle' as const,
  },
  info: {
    background: colors.infoBackground,
    border: colors.infoBorder,
    accent: colors.info,
    text: colors.textPrimary,
    icon: 'info' as const,
  },
  success: {
    background: colors.successBackground,
    border: colors.successBorder,
    accent: colors.success,
    text: colors.success,
    icon: 'check-circle' as const,
  },
});

const createStyles = (colors: Palette) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  icon: {
    marginTop: 2,
    marginRight: spacing.sm,
  },
  body: {
    flex: 1,
  },
  title: {
    ...typography.label,
    marginBottom: 2,
  },
  message: {
    ...typography.caption,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
    minHeight: spacing.minTouchTarget,
    paddingVertical: spacing.xs,
    gap: spacing.xs,
  },
  retryText: {
    ...typography.label,
    fontSize: 13,
  },
  dismissButton: {
    minWidth: spacing.minTouchTarget,
    minHeight: spacing.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.xs,
  },
});
