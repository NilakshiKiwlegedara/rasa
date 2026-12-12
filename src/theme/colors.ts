/**
 * Centralized color palette for the Rasa food & recipe discovery app.
 * Uses warm cream surfaces paired with deep forest green primary accents.
 */
export const colors = {
  // Surfaces & backgrounds
  background: '#FAF6F0',
  backgroundSubtle: '#F3ECE1',
  surface: '#FFFFFF',
  surfaceMuted: '#F7F3EC',

  // Primary brand palette (Forest Green)
  primary: '#1B4332',
  primaryPressed: '#133124',
  primarySoft: '#E7F0EB',

  // Warm culinary accent
  accent: '#C4762C',
  accentSoft: '#FDF3E7',

  // Typography
  textPrimary: '#1D2420',
  textSecondary: '#59635D',
  textMuted: '#88918C',
  textOnPrimary: '#FFFFFF',

  // Borders & dividers
  border: '#E5DDD0',
  borderFocused: '#1B4332',

  // Semantic feedback
  error: '#B42318',
  errorBackground: '#FEF3F2',
  errorBorder: '#FECDCA',
  success: '#166534',
  successBackground: '#ECFDF3',
  successBorder: '#ABEFC6',
  info: '#1B4332',
  infoBackground: '#EDF5F0',
  infoBorder: '#C6DDD0',
} as const;

export type Palette = { [K in keyof typeof colors]: string };
export const darkColors: Palette = {
  background: '#121C17', backgroundSubtle: '#1D2B23', surface: '#223229', surfaceMuted: '#283A30',
  primary: '#A7D6B6', primaryPressed: '#86BD98', primarySoft: '#304C3C',
  accent: '#F4B96D', accentSoft: '#49351F',
  textPrimary: '#F1F5EF', textSecondary: '#C3D0C6', textMuted: '#A1B0A6', textOnPrimary: '#15291D',
  border: '#41574A', borderFocused: '#A7D6B6',
  error: '#FFB4AB', errorBackground: '#472522', errorBorder: '#79504C',
  success: '#A9DDB4', successBackground: '#213E2B', successBorder: '#456E50',
  info: '#A7D6B6', infoBackground: '#273F32', infoBorder: '#466653',
};
