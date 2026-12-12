import Feather from '@expo/vector-icons/Feather';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import {
  Button,
  Card,
  ErrorBanner,
  Input,
  ScreenContainer,
} from '../../../components';
import type { AuthStackParamList } from '../../../navigation/types';
import { useAppDispatch } from '../../../store/hooks';
import { useTheme, type Palette, radius, spacing, typography } from '../../../theme';
import { useLoginMutation } from '../authApi';
import { getAuthErrorMessage } from '../authErrors';
import { persistLoginSession } from '../authSlice';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

interface LoginFormErrors {
  username?: string;
  password?: string;
}

/**
 * Login screen integrated with DummyJSON POST /auth/login and Expo SecureStore.
 */
export function LoginScreen({ navigation, route }: Props) {
  const { colors } = useTheme();
  const styles = React.useMemo(() => createStyles(colors), [colors]);
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<LoginFormErrors>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(
    route.params?.registrationNotice ?? null
  );

  const passwordInputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    if (route.params?.registrationNotice) {
      setNotice(route.params.registrationNotice);
    }
  }, [route.params?.registrationNotice]);

  const validate = (): boolean => {
    const errors: LoginFormErrors = {};
    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      errors.username = 'Please enter your username.';
    } else if (trimmedUsername.length < 3) {
      errors.username = 'Username must be at least 3 characters.';
    }

    if (!password) {
      errors.password = 'Please enter your password.';
    } else if (password.length < 4) {
      errors.password = 'Password must be at least 4 characters.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLogin = async () => {
    setApiError(null);

    if (!validate()) {
      return;
    }

    try {
      const response = await login({
        username: username.trim(),
        password,
      }).unwrap();

      await dispatch(persistLoginSession(response)).unwrap();
    } catch (error) {
      setApiError(
        getAuthErrorMessage(error, 'Invalid username or password.')
      );
    }
  };

  const fillDemoCredentials = () => {
    setUsername('emilys');
    setPassword('emilyspass');
    setFieldErrors({});
    setApiError(null);
  };

  return (
    <ScreenContainer keyboardAware edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.brandSection}>
        <View style={styles.logoBadge}>
          <Feather name="compass" size={28} color={colors.primary} />
        </View>
        <Text style={styles.brandName}>Rasa</Text>
        <Text style={styles.tagline}>
          Curated recipes & culinary inspiration
        </Text>
      </View>

      <Card style={styles.card} elevated>
        <Text style={styles.heading}>Sign in</Text>
        <Text style={styles.subheading}>
          Sign in with your DummyJSON account to explore recipes.
        </Text>

        {notice ? (
          <ErrorBanner
            variant="info"
            title="Simulated Registration Complete"
            message={notice}
            onDismiss={() => setNotice(null)}
          />
        ) : null}

        {apiError ? (
          <ErrorBanner
            variant="error"
            title="Sign-in failed"
            message={apiError}
            onDismiss={() => setApiError(null)}
          />
        ) : null}

        <Input
          label="Username"
          placeholder="e.g. emilys"
          leftIcon="user"
          value={username}
          onChangeText={(text) => {
            setUsername(text);
            if (fieldErrors.username) {
              setFieldErrors((prev) => ({ ...prev, username: undefined }));
            }
          }}
          error={fieldErrors.username}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
          onSubmitEditing={() => passwordInputRef.current?.focus()}
        />

        <Input
          ref={passwordInputRef}
          label="Password"
          placeholder="Enter your password"
          leftIcon="lock"
          isPassword
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            if (fieldErrors.password) {
              setFieldErrors((prev) => ({ ...prev, password: undefined }));
            }
          }}
          error={fieldErrors.password}
          autoCapitalize="none"
          returnKeyType="done"
          onSubmitEditing={handleLogin}
        />

        <Button
          title="Sign In"
          leftIcon="log-in"
          loading={isLoading}
          onPress={handleLogin}
        />

        <View style={styles.demoBox}>
          <View style={styles.demoInfo}>
            <Text style={styles.demoTitle}>Demo Credentials (DummyJSON)</Text>
            <Text style={styles.demoText}>
              Username: emilys • Password: emilyspass
            </Text>
          </View>
          <Button
            title="Use Demo Account"
            variant="secondary"
            leftIcon="zap"
            onPress={fillDemoCredentials}
            disabled={isLoading}
          />
        </View>
      </Card>

      <View style={styles.footer}>
        <Text style={styles.footerText}>New to Rasa?</Text>
        <Pressable
          onPress={() => navigation.navigate('Register')}
          accessibilityRole="button"
          hitSlop={8}
          style={styles.footerLinkButton}
        >
          <Text style={styles.footerLink}>Create an account</Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
  brandSection: {
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  logoBadge: {
    width: 60,
    height: 60,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  brandName: {
    ...typography.display,
    color: colors.primary,
  },
  tagline: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  card: {
    marginBottom: spacing.xl,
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
  demoBox: {
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.sm,
  },
  demoInfo: {
    gap: 2,
  },
  demoTitle: {
    ...typography.label,
    color: colors.textPrimary,
  },
  demoText: {
    ...typography.caption,
    color: colors.textSecondary,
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
  },
  footerLink: {
    ...typography.label,
    color: colors.primary,
  },
});
