import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Button, Card, ScreenContainer } from '../../../components';
import type { AuthStackParamList } from '../../../navigation/types';
import { colors, spacing, typography } from '../../../theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

/**
 * Initial Register screen shell wired to AuthStackNavigator.
 * Full DummyJSON registration simulation is added in the next commit.
 */
export function RegisterScreen({ navigation }: Props) {
  return (
    <ScreenContainer keyboardAware>
      <Card style={styles.card}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Registration screen placeholder</Text>
        <Button
          title="Back to Login"
          variant="outline"
          onPress={() => navigation.navigate('Login')}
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
