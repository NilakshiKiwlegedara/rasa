import Feather from '@expo/vector-icons/Feather';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Card, ErrorBanner, LoadingIndicator, RecipeImage, ScreenContainer } from '../../../components';
import type { HomeStackParamList } from '../../../navigation/types';
import { getApiErrorMessage } from '../../../services/apiErrors';
import { useTheme, type Palette, radius, spacing, typography } from '../../../theme';
import { useFavourites } from '../../favourites/useFavourites';
import { useGetRecipeByIdQuery } from '../recipesApi';

type Props = NativeStackScreenProps<HomeStackParamList, 'RecipeDetails'>;

export function RecipeDetailsScreen({ route }: Props) {
  const { colors } = useTheme();
  const styles = React.useMemo(() => createStyles(colors), [colors]);
  const { data: recipe, isLoading, isError, error, refetch } = useGetRecipeByIdQuery(route.params.recipeId);
  const favourites = useFavourites();
  if (isLoading) return <ScreenContainer><LoadingIndicator message="Loading recipe..." /></ScreenContainer>;
  if (isError || !recipe) return (
    <ScreenContainer><ErrorBanner title="Recipe unavailable" message={getApiErrorMessage(error)} onRetry={() => void refetch()} /></ScreenContainer>
  );
  const saved = favourites.recipes.some((item) => item.id === recipe.id);
  const facts = [
    { icon: 'clock' as const, label: 'Prep', value: `${recipe.prepTimeMinutes} min` },
    { icon: 'thermometer' as const, label: 'Cook', value: `${recipe.cookTimeMinutes} min` },
    { icon: 'users' as const, label: 'Servings', value: String(recipe.servings) },
    { icon: 'activity' as const, label: 'Per serving', value: `${recipe.caloriesPerServing} kcal` },
  ];
  return (
    <ScreenContainer edges={['bottom', 'left', 'right']} contentStyle={styles.content}>
      <RecipeImage uri={recipe.image} accessibilityLabel={recipe.name} containerStyle={styles.hero} />
      <Text style={styles.eyebrow}>{recipe.cuisine} · {recipe.difficulty}</Text>
      <Text style={styles.title}>{recipe.name}</Text>
      <View style={styles.row}><Feather name="star" size={18} color={colors.accent} /><Text style={styles.rating}>{recipe.rating.toFixed(1)} ({recipe.reviewCount} reviews)</Text></View>
      {favourites.error ? <ErrorBanner message={favourites.error} onRetry={favourites.retry} /> : null}
      <Button title={saved ? 'Remove from favourites' : 'Save to favourites'} leftIcon="heart" variant={saved ? 'secondary' : 'primary'} disabled={!favourites.ready} onPress={() => favourites.toggle(recipe)} />
      <Card style={styles.facts}>
        {facts.map((fact) => <View key={fact.label} style={styles.fact}>
          <Feather name={fact.icon} size={20} color={colors.primary} />
          <Text style={styles.label}>{fact.label}</Text><Text style={styles.value}>{fact.value}</Text>
        </View>)}
      </Card>
      <Card style={styles.section}>
        <Text style={styles.heading}>Ingredients</Text>
        {recipe.ingredients.map((ingredient, index) => <View key={index} style={styles.row}>
          <Feather name="check-circle" size={18} color={colors.primary} /><Text style={styles.body}>{ingredient}</Text>
        </View>)}
      </Card>
      <Card style={styles.section}>
        <Text style={styles.heading}>Cooking instructions</Text>
        {recipe.instructions.map((instruction, index) => <View key={index} style={styles.row}>
          <View style={styles.step}><Text style={styles.stepText}>{index + 1}</Text></View><Text style={styles.body}>{instruction}</Text>
        </View>)}
      </Card>
    </ScreenContainer>
  );
}
const createStyles = (colors: Palette) => StyleSheet.create({
  content: { gap: spacing.md },
  hero: { height: 260, borderRadius: radius.lg },
  eyebrow: { ...typography.label, color: colors.primary },
  title: { ...typography.h1, color: colors.textPrimary },
  rating: { ...typography.body, color: colors.accent },
  facts: { flexDirection: 'row', flexWrap: 'wrap', rowGap: spacing.lg },
  fact: { width: '50%', gap: spacing.xs, alignItems: 'center' },
  label: { ...typography.caption, color: colors.textSecondary },
  value: { ...typography.bodyMedium, color: colors.textPrimary },
  section: { gap: spacing.md },
  heading: { ...typography.h2, color: colors.textPrimary },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  body: { ...typography.body, color: colors.textPrimary, flex: 1 },
  step: { width: 28, height: 28, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySoft },
  stepText: { ...typography.label, color: colors.primary },
});
