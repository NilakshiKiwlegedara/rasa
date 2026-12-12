import Feather from '@expo/vector-icons/Feather';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Card, ScreenContainer } from '../../../components';
import type { HomeStackParamList } from '../../../navigation/types';
import { colors, radius, spacing, typography } from '../../../theme';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeMain'>;

/**
 * Temporary Home placeholder screen for Stage 02.
 * Demonstrates typed stack navigation to RecipeDetails before TheMealDB integration.
 */
export function HomeScreen({ navigation }: Props) {
  return (
    <ScreenContainer>
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.brandBadge}>
            <Feather name="compass" size={20} color={colors.primary} />
          </View>
          <View>
            <Text style={styles.brandTitle}>Rasa</Text>
            <Text style={styles.brandSubtitle}>Food & Recipe Discovery</Text>
          </View>
        </View>
      </View>

      <Card style={styles.heroCard} elevated>
        <View style={styles.pill}>
          <Feather name="clock" size={14} color={colors.accent} />
          <Text style={styles.pillText}>Coming in Stage 03</Text>
        </View>
        <Text style={styles.heroTitle}>Discover Global Recipes</Text>
        <Text style={styles.heroDescription}>
          This Home screen will display curated recipes from TheMealDB with
          infinite scroll pagination, pull-to-refresh, and duplicate prevention.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sampleLabel}>Navigation Demo</Text>
        <Text style={styles.sampleHint}>
          Test the typed Home-to-Details stack by passing a sample recipe ID:
        </Text>

        <Button
          title="Open Sample Recipe (#52772)"
          leftIcon="book-open"
          onPress={() =>
            navigation.navigate('RecipeDetails', {
              recipeId: '52772',
              recipeTitle: 'Teriyaki Chicken Casserole',
            })
          }
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.xl,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  brandBadge: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    ...typography.h1,
    color: colors.primary,
  },
  brandSubtitle: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  heroCard: {
    gap: spacing.md,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.accentSoft,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    gap: spacing.xs,
  },
  pillText: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.accent,
  },
  heroTitle: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  heroDescription: {
    ...typography.body,
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
  },
  sampleLabel: {
    ...typography.label,
    color: colors.textPrimary,
  },
  sampleHint: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
