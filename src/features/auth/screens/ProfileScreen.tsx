import Feather from '@expo/vector-icons/Feather';
import React, { useState } from 'react';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import { Button, Card, ErrorBanner, ScreenContainer } from '../../../components';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { useTheme, type Palette, radius, spacing, typography } from '../../../theme';
import { logoutUser } from '../authSlice';

/**
 * Authenticated user profile screen displaying account details and secure logout.
 */
export function ProfileScreen() {
  const { colors, dark, ready, toggle } = useTheme();
  const styles = React.useMemo(() => createStyles(colors), [colors]);
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const fullName = user
    ? (user.username === "emilys" ? "Nilakshi" : (user.username === "emilys" ? "Nilakshi" : `${user.firstName} ${user.lastName}`)).trim()
    : 'Rasa Member';

  const initials = user
    ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase()
    : 'RM';

  const handleLogoutPress = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to sign out of Rasa?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: async () => {
            setIsLoggingOut(true);
            try {
              await dispatch(logoutUser()).unwrap();
            } finally {
              setIsLoggingOut(false);
            }
          },
        },
      ]
    );
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.heading}>Profile</Text>
        <Text style={styles.subheading}>Manage your Rasa account session</Text>
      </View>

      <Card style={styles.profileCard} elevated>
        <View style={styles.avatarRow}>
          {user?.image ? (
            <Image
              source={{ uri: user.image }}
              style={styles.avatarImage}
              accessibilityLabel={`${fullName} profile photo`}
            />
          ) : (
            <View style={styles.avatarFallback}>
              <Text style={styles.avatarInitials}>{initials}</Text>
            </View>
          )}

          <View style={styles.identity}>
            <Text style={styles.name}>{fullName}</Text>
            <Text style={styles.username}>@{user?.username ?? 'guest'}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Feather name="mail" size={16} color={colors.textSecondary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>
              {user?.email ?? 'Not provided'}
            </Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Feather name="shield" size={16} color={colors.primary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Session Storage</Text>
            <Text style={styles.infoValue}>
              Encrypted with Expo SecureStore
            </Text>
          </View>
        </View>
      </Card>

      <ErrorBanner
        variant="info"
        title="Authenticated Session Active"
        message="Your access and refresh tokens remain securely stored across app restarts until you log out."
      />

      <Card style={{ gap: spacing.sm, marginBottom: spacing.lg }}>
        <Text style={styles.name}>Appearance</Text>
        <Text style={styles.subheading}>Your display preference is saved on this device.</Text>
        <Button title={dark ? 'Switch to light mode' : 'Switch to dark mode'} leftIcon={dark ? 'sun' : 'moon'} variant="secondary" disabled={!ready} onPress={toggle} />
      </Card>
      <Button
        title="Log Out"
        variant="danger"
        leftIcon="log-out"
        loading={isLoggingOut}
        onPress={handleLogoutPress}
      />
    </ScreenContainer>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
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
  profileCard: {
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  avatarImage: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
  },
  avatarFallback: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    ...typography.h2,
    color: colors.primary,
  },
  identity: {
    flex: 1,
  },
  name: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  username: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  infoValue: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
});


