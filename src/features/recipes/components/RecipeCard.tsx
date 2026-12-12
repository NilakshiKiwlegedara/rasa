import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { RecipeImage } from '../../../components';
import { useTheme, type Palette, radius, shadows, spacing, typography } from '../../../theme';
import type { Recipe } from '../types';

export interface RecipeCardProps {
  recipe: Recipe;
  isFavourite: boolean;
  favouriteDisabled?: boolean;
  onPress: (recipeId: number) => void;
  onToggleFavourite: (recipe: Recipe) => void;
}

/**
 * Polished food discovery card showing large recipe photography, key culinary metadata,
 * and an accessible favourite toggle.
 */
export function RecipeCard({
  recipe,
  isFavourite,
  favouriteDisabled = false,
  onPress,
  onToggleFavourite,
}: RecipeCardProps) {
  const { colors } = useTheme();
  const styles = React.useMemo(() => createStyles(colors), [colors]);
  return (
    <Pressable
      onPress={() => onPress(recipe.id)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${recipe.name} recipe details`}
      style={({ pressed }) => [
        styles.card,
        shadows.card,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.imageWrapper}>
        <RecipeImage
          uri={recipe.image}
          accessibilityLabel={recipe.name}
          containerStyle={styles.imageContainer}
        />

        <View style={styles.topOverlay}>
          <View style={styles.cuisinePill}>
            <Feather name="map-pin" size={12} color={colors.primary} />
            <Text style={styles.cuisineText}>{recipe.cuisine}</Text>
          </View>

          <Pressable
            onPress={(event) => {
              event.stopPropagation();
              onToggleFavourite(recipe);
            }}
            disabled={favouriteDisabled}
            accessibilityRole="button"
            accessibilityLabel={
              isFavourite
                ? `Remove ${recipe.name} from favourites`
                : `Add ${recipe.name} to favourites`
            }
            accessibilityState={{ selected: isFavourite, disabled: favouriteDisabled }}
            hitSlop={4}
            style={({ pressed }) => [
              styles.favouriteButton,
              isFavourite && styles.favouriteButtonActive,
              pressed && styles.favouriteButtonPressed,
            ]}
          >
            <Feather
              name="heart"
              size={20}
              color={isFavourite ? colors.textOnPrimary : colors.primary}
            />
          </Pressable>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={2}>
            {recipe.name}
          </Text>

          <View style={styles.ratingBadge}>
            <Feather name="star" size={14} color={colors.accent} />
            <Text style={styles.ratingText}>{recipe.rating.toFixed(1)}</Text>
          </View>
        </View>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Feather name="clock" size={14} color={colors.textSecondary} />
            <Text style={styles.metaText}>{recipe.cookTimeMinutes} min cook</Text>
          </View>

          <View style={styles.metaDot} />

          <View style={styles.metaItem}>
            <Feather name="bar-chart-2" size={14} color={colors.textSecondary} />
            <Text style={styles.metaText}>{recipe.difficulty}</Text>
          </View>

          <View style={styles.metaDot} />

          <View style={styles.metaItem}>
            <Feather name="users" size={14} color={colors.textSecondary} />
            <Text style={styles.metaText}>{recipe.servings} servings</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  cardPressed: {
    opacity: 0.94,
  },
  imageWrapper: {
    position: 'relative',
  },
  imageContainer: {
    width: '100%',
    height: 196,
  },
  topOverlay: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cuisinePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cuisineText: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.primary,
  },
  favouriteButton: {
    width: spacing.minTouchTarget,
    height: spacing.minTouchTarget,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favouriteButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  favouriteButtonPressed: {
    opacity: 0.85,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  title: {
    ...typography.h3,
    color: colors.textPrimary,
    flex: 1,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accentSoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    gap: 4,
  },
  ratingText: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.accent,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.sm,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: radius.full,
    backgroundColor: colors.textMuted,
  },
});
