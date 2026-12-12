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
