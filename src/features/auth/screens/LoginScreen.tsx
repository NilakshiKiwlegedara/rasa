import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Button, Card, ScreenContainer } from '../../../components';
import type { AuthStackParamList } from '../../../navigation/types';
import { colors, spacing, typography } from '../../../theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

/**
 * Initial Login screen shell wired to AuthStackNavigator.
 * Full DummyJSON authentication is added in the next commit.
 */
export function LoginScreen({ navigation }: Props) {
  return (
    <ScreenContainer keyboardAware>
      <Card style={styles.card}>
        <Text style={styles.title}>Welcome to Rasa</Text>
        <Text style={styles.subtitle}>Sign in screen placeholder</Text>
        <Button
          title="Go to Register"
          variant="outline"
          onPress={() => navigation.navigate('Register')}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    marginTop: spacing.xxl,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
