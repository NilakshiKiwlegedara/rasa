import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Card, ScreenContainer } from '../../../components';
import { colors, spacing, typography } from '../../../theme';

/**
 * Initial Profile screen shell wired to MainTabNavigator.
 */
export function ProfileScreen() {
  return (
    <ScreenContainer>
      <Card style={styles.card}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>User profile and logout will appear here.</Text>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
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
