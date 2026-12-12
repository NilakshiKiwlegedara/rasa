import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card, ScreenContainer } from '../../../components';
import { colors, radius, spacing, typography } from '../../../theme';

/**
 * Temporary Favourites placeholder screen for Stage 02.
 * Persistent AsyncStorage favourites will be implemented in a later stage.
 */
export function FavouritesScreen() {
  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.heading}>Favourites</Text>
        <Text style={styles.subheading}>Your saved recipes collection</Text>
      </View>

      <Card style={styles.emptyCard}>
        <View style={styles.iconCircle}>
          <Feather name="heart" size={28} color={colors.primary} />
        </View>
        <Text style={styles.title}>Saved Recipes Coming Soon</Text>
        <Text style={styles.description}>
          In an upcoming stage, recipes you bookmark will persist locally on
          your device using AsyncStorage so you can access them anytime.
        </Text>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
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
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    gap: spacing.md,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.h3,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
