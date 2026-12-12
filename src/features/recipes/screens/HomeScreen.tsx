import Feather from '@expo/vector-icons/Feather';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Card,
  ErrorBanner,
  LoadingIndicator,
} from '../../../components';
import type { HomeStackParamList } from '../../../navigation/types';
import { getApiErrorMessage } from '../../../services/apiErrors';
import { useAppSelector } from '../../../store/hooks';
import { useTheme, type Palette, radius, spacing, typography } from '../../../theme';
import { RecipeCard } from '../components/RecipeCard';
import { RECIPES_PAGE_SIZE, useGetRecipesInfiniteQuery } from '../recipesApi';
import { useFavourites } from '../../favourites/useFavourites';
import { uniqueRecipes } from '../pagination';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeMain'>;

/**
 * Recipe discovery Home screen powered by DummyJSON Recipes API.
 * Renders personalized greeting, intro header, and recipe cards.
 */
export function HomeScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const styles = React.useMemo(() => createStyles(colors), [colors]);
  const user = useAppSelector((state) => state.auth.user);
  const displayName = user
    ? (user.username === "emilys" ? "Nilakshi" : (user.username === "emilys" ? "Nilakshi" : `${user.firstName} ${user.lastName}`)).trim()
    : 'Chef';

  const favourites = useFavourites();
  const { data, isLoading, isError, error, refetch, fetchNextPage,
    hasNextPage, isFetching, isFetchingNextPage, isFetchNextPageError } =
    useGetRecipesInfiniteQuery({ limit: RECIPES_PAGE_SIZE });
  const recipes = useMemo(() => uniqueRecipes(data?.pages ?? []), [data?.pages]);
  const requestLock = useRef(false);
  const [refreshing, setRefreshing] = useState(false);

  const loadMore = async (retry = false) => {
    if (requestLock.current || isFetching || !hasNextPage || (isFetchNextPageError && !retry)) return;
    requestLock.current = true;
    try { await fetchNextPage(); } finally { requestLock.current = false; }
  };
  const refresh = async () => {
    if (requestLock.current || isFetching) return;
    requestLock.current = true;
    setRefreshing(true);
    try { await refetch({ refetchCachedPages: false }); }
    finally { requestLock.current = false; setRefreshing(false); }
  };

  const totalRecipes = data?.pages?.[0]?.total ?? 0;

  const handleOpenRecipe = useCallback(
    (recipeId: number) => {
      navigation.navigate('RecipeDetails', { recipeId });
    },
    [navigation]
  );

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.greetingRow}>
        <View style={styles.brandBadge}>
          <Feather name="compass" size={20} color={colors.primary} />
        </View>
        <View style={styles.greetingText}>
          <Text style={styles.brandLabel}>Rasa Kitchen</Text>
          <Text style={styles.greeting}>Hello, {displayName}</Text>
        </View>
      </View>

      <Card style={styles.introCard}>
        <View style={styles.introBadge}>
          <Feather name="award" size={14} color={colors.primary} />
          <Text style={styles.introBadgeText}>Curated Discovery</Text>
        </View>
        <Text style={styles.introTitle}>
          Fresh flavours from kitchens worldwide
        </Text>
        <Text style={styles.introSubtitle}>
          Browse recipes with prep times, difficulty levels, and ratings.
          {totalRecipes > 0
            ? ` ${totalRecipes} recipes available to explore.`
            : ''}
        </Text>
      </Card>
      {favourites.error ? <ErrorBanner message={favourites.error} onRetry={favourites.retry} /> : null}
      <Text style={styles.brandLabel}>{recipes.length} of {totalRecipes} recipes loaded</Text>
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.loadingWrapper}>
          {renderHeader()}
          <LoadingIndicator message="Loading delicious recipes..." />
        </View>
      </SafeAreaView>
    );
  }

  if (isError && recipes.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.centeredContent}>
          {renderHeader()}
          <ErrorBanner
            variant="error"
            title="Unable to load recipes"
            message={getApiErrorMessage(
              error,
              'Could not fetch recipes right now.'
            )}
            onRetry={() => void refetch({ refetchCachedPages: false })}
          />
          <Button
            title="Retry"
            leftIcon="refresh-cw"
            onPress={() => void refetch({ refetchCachedPages: false })}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <FlatList
        data={recipes}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            isFavourite={favourites.recipes.some((saved) => saved.id === item.id)}
            favouriteDisabled={!favourites.ready}
            onPress={handleOpenRecipe}
            onToggleFavourite={favourites.toggle}
          />
        )}
        onEndReached={() => void loadMore()}
        onEndReachedThreshold={0.4}
        refreshing={refreshing}
        onRefresh={() => void refresh()}
        ListFooterComponent={
          <View style={{ gap: spacing.sm, paddingVertical: spacing.md }}>
            {totalRecipes > 0 && (
              <View style={{ gap: spacing.sm }}>
                <Text style={[styles.brandLabel, { textAlign: 'center' }]}>
                  {recipes.length} of {totalRecipes} recipes loaded
                </Text>
                <View style={{ height: 6, borderRadius: 6, backgroundColor: colors.primarySoft, overflow: 'hidden' }}>
                  <View style={{ height: 6, backgroundColor: colors.primary, width: `${Math.min(100, recipes.length / totalRecipes * 100)}%` }} />
                </View>
              </View>
            )}
            {isFetchingNextPage ? (
          <LoadingIndicator size="small" message="Loading more recipes..." />
        ) : isFetchNextPageError ? (
          <ErrorBanner title="Could not load more" message={getApiErrorMessage(error)} onRetry={() => void loadMore(true)} />
        ) : isError && recipes.length > 0 ? (
          <ErrorBanner title="Refresh failed" message={getApiErrorMessage(error)} onRetry={() => void refresh()} />
        ) : !hasNextPage && recipes.length > 0 ? (
          <Text style={styles.emptySubtitle}>You have explored all recipes.</Text>
        ) : null}
          </View>
        }
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <Card style={styles.emptyCard}>
            <View style={styles.emptyIconCircle}>
              <Feather name="book-open" size={28} color={colors.primary} />
            </View>
            <Text style={styles.emptyTitle}>No recipes found</Text>
            <Text style={styles.emptySubtitle}>
              Try refreshing to fetch the latest recipes from DummyJSON.
            </Text>
            <Button
              title="Refresh Recipes"
              variant="secondary"
              leftIcon="refresh-cw"
              onPress={() => void refetch({ refetchCachedPages: false })}
            />
          </Card>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
    width: '100%',
    maxWidth: spacing.maxContentWidth,
    alignSelf: 'center',
  },
  loadingWrapper: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    width: '100%',
    maxWidth: spacing.maxContentWidth,
    alignSelf: 'center',
  },
  centeredContent: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    width: '100%',
    maxWidth: spacing.maxContentWidth,
    alignSelf: 'center',
  },
  headerContainer: {
    marginBottom: spacing.lg,
    gap: spacing.lg,
  },
  greetingRow: {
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
  greetingText: {
    flex: 1,
  },
  brandLabel: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.primary,
  },
  greeting: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  introCard: {
    backgroundColor: colors.surfaceMuted,
    gap: spacing.xs,
  },
  introBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  introBadgeText: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.primary,
  },
  introTitle: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  introSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    gap: spacing.md,
  },
  emptyIconCircle: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});


