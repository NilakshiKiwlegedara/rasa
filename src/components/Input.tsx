import Feather from '@expo/vector-icons/Feather';
import React, { forwardRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import type { FeatherIconName } from './Button';

export interface InputProps extends TextInputProps {
  label: string;
  error?: string;
  hint?: string;
  leftIcon?: FeatherIconName;
  isPassword?: boolean;
}

/**
 * Reusable form input with label, Feather icon support, password toggle, and inline validation errors.
 */
export const Input = forwardRef<React.ComponentRef<typeof TextInput>, InputProps>(
  function Input(
    {
      label,
      error,
      hint,
      leftIcon,
      isPassword = false,
      style,
      onFocus,
      onBlur,
      ...rest
    },
    ref
  ) {
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const hasError = Boolean(error);
    const borderColor = hasError
      ? colors.error
      : isFocused
        ? colors.borderFocused
        : colors.border;

    return (
      <View style={styles.wrapper}>
        <Text style={styles.label}>{label}</Text>

        <View
          style={[
            styles.inputContainer,
            { borderColor },
            isFocused && styles.inputFocused,
            hasError && styles.inputError,
          ]}
        >
          {leftIcon ? (
            <Feather
              name={leftIcon}
              size={18}
              color={
                hasError
                  ? colors.error
                  : isFocused
                    ? colors.primary
                    : colors.textMuted
              }
              style={styles.leftIcon}
            />
          ) : null}

          <TextInput
            ref={ref}
            style={[styles.input, style]}
            placeholderTextColor={colors.textMuted}
            secureTextEntry={isPassword && !isPasswordVisible}
            accessibilityLabel={label}
            onFocus={(event) => {
              setIsFocused(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setIsFocused(false);
              onBlur?.(event);
            }}
            {...rest}
          />

          {isPassword ? (
            <Pressable
              onPress={() => setIsPasswordVisible((prev) => !prev)}
              accessibilityRole="button"
              accessibilityLabel={
                isPasswordVisible ? 'Hide password' : 'Show password'
              }
              hitSlop={8}
              style={styles.toggleButton}
            >
              <Feather
                name={isPasswordVisible ? 'eye-off' : 'eye'}
                size={18}
                color={colors.textSecondary}
              />
            </Pressable>
          ) : null}
        </View>

        {hasError ? (
          <View style={styles.feedbackRow}>
            <Feather name="alert-circle" size={14} color={colors.error} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : hint ? (
          <Text style={styles.hintText}>{hint}</Text>
        ) : null}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.label,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  inputContainer: {
    minHeight: spacing.minTouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  inputFocused: {
    borderWidth: 1.5,
  },
  inputError: {
    backgroundColor: colors.errorBackground,
  },
  leftIcon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.textPrimary,
    paddingVertical: spacing.sm,
  },
  toggleButton: {
    minWidth: 40,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -spacing.xs,
  },
  feedbackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
    gap: spacing.xs,
  },
  errorText: {
    ...typography.caption,
    color: colors.error,
    flex: 1,
  },
  hintText: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
});
