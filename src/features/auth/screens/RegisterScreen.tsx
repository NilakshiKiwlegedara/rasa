import Feather from '@expo/vector-icons/Feather';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  Button,
  Card,
  ErrorBanner,
  Input,
  ScreenContainer,
} from '../../../components';
import type { AuthStackParamList } from '../../../navigation/types';
import { useTheme, type Palette, radius, spacing, typography } from '../../../theme';
import { useRegisterMutation } from '../authApi';
import { getAuthErrorMessage } from '../authErrors';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

interface RegisterFormErrors {
  firstName?: string;
  lastName?: string;
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Simulated registration screen using DummyJSON POST /users/add.
 * Redirects to Login after success with a clear note about API simulation.
 */
export function RegisterScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const styles = React.useMemo(() => createStyles(colors), [colors]);
  const [register, { isLoading }] = useRegisterMutation();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<RegisterFormErrors>({});
  const [apiError, setApiError] = useState<string | null>(null);

  const clearFieldError = (field: keyof RegisterFormErrors) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const errors: RegisterFormErrors = {};

    if (!firstName.trim()) {
      errors.firstName = 'First name is required.';
    }
    if (!lastName.trim()) {
      errors.lastName = 'Last name is required.';
    }

    const trimmedUsername = username.trim();
    if (!trimmedUsername) {
      errors.username = 'Username is required.';
    } else if (trimmedUsername.length < 3 || /\s/.test(trimmedUsername)) {
      errors.username = 'Username must be at least 3 characters with no spaces.';
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      errors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      errors.password = 'Password is required.';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Please confirm your password.';
    } else if (confirmPassword !== password) {
      errors.confirmPassword = 'Passwords do not match.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleRegister = async () => {
    setApiError(null);

    if (!validate()) {
      return;
    }

    try {
      const createdUser = await register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        username: username.trim(),
        email: email.trim(),
        password,
      }).unwrap();

      navigation.navigate('Login', {
        registrationNotice: `DummyJSON simulated creating "${createdUser.username}" (ID #${createdUser.id}). Because DummyJSON does not permanently save new accounts, please sign in with the demo credentials.`,
      });
    } catch (error) {
      setApiError(
        getAuthErrorMessage(error, 'Registration failed. Please try again.')
      );
    }
  };

  return (
    <ScreenContainer keyboardAware edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.topRow}>
        <Pressable
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Go back to login"
          hitSlop={8}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={20} color={colors.primary} />
          <Text style={styles.backText}>Back to Sign In</Text>
        </Pressable>
      </View>

      <Card style={styles.card} elevated>
        <Text style={styles.heading}>Create Account</Text>
        <Text style={styles.subheading}>
          Join Rasa to personalize your kitchen experience.
        </Text>

        <ErrorBanner
          variant="info"
          title="Simulated Signup Notice"
          message="DummyJSON's POST /users/add endpoint simulates user creation without storing a permanent login account."
        />

        {apiError ? (
          <ErrorBanner
            variant="error"
            title="Registration failed"
            message={apiError}
            onDismiss={() => setApiError(null)}
          />
        ) : null}

        <View style={styles.nameRow}>
          <View style={styles.nameCol}>
            <Input
              label="First Name"
              placeholder="Emily"
              leftIcon="user"
              value={firstName}
              onChangeText={(text) => {
                setFirstName(text);
                clearFieldError('firstName');
              }}
              error={fieldErrors.firstName}
            />
          </View>
          <View style={styles.nameCol}>
            <Input
              label="Last Name"
              placeholder="Johnson"
              leftIcon="user"
              value={lastName}
              onChangeText={(text) => {
                setLastName(text);
                clearFieldError('lastName');
              }}
              error={fieldErrors.lastName}
            />
          </View>
        </View>

        <Input
          label="Username"
          placeholder="Choose a username"
          leftIcon="at-sign"
          value={username}
          onChangeText={(text) => {
            setUsername(text);
            clearFieldError('username');
          }}
          error={fieldErrors.username}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Input
          label="Email"
          placeholder="you@example.com"
          leftIcon="mail"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            clearFieldError('email');
          }}
          error={fieldErrors.email}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Input
          label="Password"
          placeholder="Minimum 6 characters"
          leftIcon="lock"
          isPassword
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            clearFieldError('password');
          }}
          error={fieldErrors.password}
          autoCapitalize="none"
        />

        <Input
          label="Confirm Password"
          placeholder="Re-enter your password"
          leftIcon="check-circle"
          isPassword
          value={confirmPassword}
          onChangeText={(text) => {
            setConfirmPassword(text);
            clearFieldError('confirmPassword');
          }}
          error={fieldErrors.confirmPassword}
          autoCapitalize="none"
        />

        <Button
          title="Create Account"
          leftIcon="user-plus"
          loading={isLoading}
          onPress={handleRegister}
        />
      </Card>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account?</Text>
        <Pressable
          onPress={() => navigation.navigate('Login')}
          accessibilityRole="button"
          hitSlop={8}
          style={styles.footerLinkButton}
        >
          <Text style={styles.footerLink}>Sign in</Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
  topRow: {
    marginBottom: spacing.md,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    minHeight: spacing.minTouchTarget,
    gap: spacing.xs,
  },
  backText: {
    ...typography.label,
    color: colors.primary,
  },
  card: {
    marginBottom: spacing.lg,
  },
  heading: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subheading: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  nameRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  nameCol: {
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingBottom: spacing.lg,
  },
  footerText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  footerLinkButton: {
    minHeight: spacing.minTouchTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
    borderRadius: radius.sm,
  },
  footerLink: {
    ...typography.label,
    color: colors.primary,
  },
});
