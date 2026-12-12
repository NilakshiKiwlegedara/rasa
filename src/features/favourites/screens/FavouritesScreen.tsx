import Feather from '@expo/vector-icons/Feather';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, ErrorBanner, LoadingIndicator } from '../../../components';
import type { MainTabParamList } from '../../../navigation/types';
import { useTheme, type Palette, radius, spacing, typography } from '../../../theme';
import { RecipeCard } from '../../recipes/components/RecipeCard';
import { useFavourites } from '../useFavourites';

type Props = BottomTabScreenProps<MainTabParamList, 'FavouritesTab'>;
export function FavouritesScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const styles = React.useMemo(() => createStyles(colors), [colors]);
  const favourites = useFavourites();
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <FlatList
        data={favourites.recipes}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.content}
        ListHeaderComponent={<View style={styles.header}>
          <Text style={styles.heading}>Favourites</Text>
          <Text style={styles.subtitle}>{favourites.recipes.length} saved recipes · Your personal collection</Text>
          {favourites.error ? <ErrorBanner message={favourites.error} onRetry={favourites.retry} /> : null}
        </View>}
        renderItem={({ item }) => <RecipeCard recipe={item} isFavourite favouriteDisabled={!favourites.ready}
          onToggleFavourite={favourites.toggle}
          onPress={(recipeId) => navigation.navigate('HomeTab', { screen: 'RecipeDetails', params: { recipeId } })} />}
        ListEmptyComponent={!favourites.ready ? (favourites.error ? undefined : <LoadingIndicator message="Restoring favourites..." />) : (
          <Card style={styles.empty}>
            <View style={styles.circle}><Feather name="heart" size={28} color={colors.primary} /></View>
            <Text style={styles.heading}>Nothing saved yet</Text>
            <Text style={styles.subtitle}>Tap a heart on any recipe to start your collection.</Text>
            <Button title="Explore recipes" leftIcon="compass" onPress={() => navigation.navigate('HomeTab', { screen: 'HomeMain' })} />
          </Card>
        )}
      />
    </SafeAreaView>
  );
}
const createStyles = (colors: Palette) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, width: '100%', maxWidth: spacing.maxContentWidth, alignSelf: 'center', flexGrow: 1 },
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  heading: { ...typography.h2, color: colors.textPrimary },
  subtitle: { ...typography.body, color: colors.textSecondary },
  empty: { gap: spacing.lg, alignItems: 'center', paddingVertical: spacing.xxl },
  circle: { width: 60, height: 60, borderRadius: radius.full, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
});
