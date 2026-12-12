import Feather from '@expo/vector-icons/Feather';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageStyle,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { useTheme, type Palette, spacing, typography } from '../theme';

export interface RecipeImageProps {
  uri?: string;
  accessibilityLabel: string;
  containerStyle?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
}

/**
 * Recipe image with loading placeholder and graceful error fallback.
 */
export function RecipeImage(props: RecipeImageProps) {
  return <RecipeImageContent key={props.uri ?? ''} {...props} />;
}

function RecipeImageContent({
  uri,
  accessibilityLabel,
  containerStyle,
  imageStyle,
}: RecipeImageProps) {
  const { colors } = useTheme();
  const styles = React.useMemo(() => createStyles(colors), [colors]);
  const [isLoading, setIsLoading] = useState(Boolean(uri));
  const [hasError, setHasError] = useState(!uri);



  return (
    <View style={[styles.container, containerStyle]}>
      {!hasError && uri ? (
        <Image
          source={{ uri }}
          style={[styles.image, imageStyle]}
          resizeMode="cover"
          accessibilityLabel={accessibilityLabel}
          onLoadStart={() => {
            setIsLoading(true);
            setHasError(false);
          }}
          onLoadEnd={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
        />
      ) : null}

      {isLoading && !hasError ? (
        <View style={styles.overlay}>
          <ActivityIndicator size="small" color={colors.primary} />
        </View>
      ) : null}

      {hasError ? (
        <View style={styles.fallback}>
          <Feather name="image" size={28} color={colors.textMuted} />
          <Text style={styles.fallbackText}>Image unavailable</Text>
        </View>
      ) : null}
    </View>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
  container: {
    backgroundColor: colors.backgroundSubtle,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.backgroundSubtle,
  },
  fallback: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    gap: spacing.xs,
    backgroundColor: colors.backgroundSubtle,
  },
  fallbackText: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
