import Feather from '@expo/vector-icons/Feather';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Card, ScreenContainer } from '../../../components';
import type { HomeStackParamList } from '../../../navigation/types';
import { colors, radius, spacing, typography } from '../../../theme';

type Props = NativeStackScreenProps<HomeStackParamList, 'RecipeDetails'>;

/**
 * Temporary Recipe Details placeholder screen receiving typed route parameters.
 */
export function RecipeDetailsScreen({ route, navigation }: Props) {
  const { recipeId, recipeTitle } = route.params;

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      <Card style={styles.card}>
        <View style={styles.iconWrapper}>
          <Feather name="book-open" size={28} color={colors.primary} />
        </View>

        <Text style={styles.title}>
          {recipeTitle ?? 'Recipe Details'}
        </Text>

        <View style={styles.paramBox}>
          <Text style={styles.paramLabel}>Typed Route Parameter</Text>
          <Text style={styles.paramValue}>recipeId: {recipeId}</Text>
        </View>

        <Text style={styles.description}>
          Full recipe ingredients, step-by-step instructions, imagery, and
          favourite toggling will be loaded here by recipe ID in a later stage.
        </Text>

        <Button
          title="Back to Home"
          variant="outline"
          leftIcon="arrow-left"
          onPress={() => navigation.goBack()}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xl,
  },
  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  paramBox: {
    width: '100%',
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    alignItems: 'center',
  },
  paramLabel: {
    ...typography.caption,
    color: colors.textMuted,
    marginBottom: 2,
  },
  paramValue: {
    ...typography.label,
    color: colors.primary,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
