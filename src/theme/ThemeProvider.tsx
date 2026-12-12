import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { colors, darkColors, type Palette } from './colors';

const THEME_KEY = 'rasa:theme:v1';
interface ThemeContextValue { colors: Palette; dark: boolean; ready: boolean; toggle: () => void }
const ThemeContext = createContext<ThemeContextValue>({ colors, dark: false, ready: false, toggle: () => {} });
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(THEME_KEY).then((value) => { if (active) setDark(value === 'dark'); })
      .catch(() => {}).finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);
  // Prevent overlapping storage writes while the preference is being saved.
  const [saving, setSaving] = useState(false);
  const writeLock = useRef(false);
  const toggle = () => {
    if (!ready || writeLock.current) return;
    writeLock.current = true;
    const next = !dark;
    setSaving(true);
    setDark(next);
    void AsyncStorage.setItem(THEME_KEY, next ? 'dark' : 'light')
      .catch(() => setDark(!next)).finally(() => { writeLock.current = false; setSaving(false); });
  };
  return <ThemeContext.Provider value={{ colors: dark ? darkColors : colors, dark, ready: ready && !saving, toggle }}>{children}</ThemeContext.Provider>;
}
export const useTheme = () => useContext(ThemeContext);
