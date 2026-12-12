import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, type Palette, spacing } from '../theme';

export interface ScreenContainerProps {
  children: React.ReactNode;
  scrollable?: boolean;
  keyboardAware?: boolean;
  edges?: Edge[];
  contentStyle?: StyleProp<ViewStyle>;
}

/**
 * Shared screen wrapper providing safe area insets, responsive max width,
 * scrolling, and keyboard avoidance for form screens.
 */
export function ScreenContainer({
  children,
  scrollable = true,
  keyboardAware = false,
  edges = ['top', 'left', 'right'],
  contentStyle,
}: ScreenContainerProps) {
  const { colors } = useTheme();
  const styles = React.useMemo(() => createStyles(colors), [colors]);
  const innerContent = (
    <View style={[styles.inner, contentStyle]}>{children}</View>
  );

  const body = scrollable ? (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {innerContent}
    </ScrollView>
  ) : (
    <View style={styles.nonScrollContainer}>{innerContent}</View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={edges}>
      {keyboardAware ? (
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          {body}
        </KeyboardAvoidingView>
      ) : (
        body
      )}
    </SafeAreaView>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  nonScrollContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  inner: {
    width: '100%',
    maxWidth: spacing.maxContentWidth,
    flexGrow: 1,
  },
});
