import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { RootNavigator } from './src/navigation';
import { store } from './src/store';
import { ThemeProvider, useTheme } from './src/theme';

function ThemedApp() {
  const { colors, dark } = useTheme();
  const navigationTheme = React.useMemo(() => {
    const base = dark ? DarkTheme : DefaultTheme;
    return { ...base, colors: { ...base.colors, primary: colors.primary, background: colors.background,
      card: colors.surface, text: colors.textPrimary, border: colors.border, notification: colors.accent } };
  }, [colors, dark]);
  return <NavigationContainer theme={navigationTheme}>
    <StatusBar style={dark ? 'light' : 'dark'} />
    <RootNavigator />
  </NavigationContainer>;
}
export default function App() {
  return <SafeAreaProvider><Provider store={store}><ThemeProvider><ThemedApp /></ThemeProvider></Provider></SafeAreaProvider>;
}
