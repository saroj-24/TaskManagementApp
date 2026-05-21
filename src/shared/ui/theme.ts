import { StyleSheet } from 'react-native';

export const colors = {
  bg: '#f7f8fb',
  surface: '#ffffff',
  surface2: '#eef1f6',
  border: '#dde3ed',
  accent: '#2563eb',
  accentSoft: '#dbeafe',
  green: '#059669',
  greenBg: '#d1fae5',
  yellow: '#b45309',
  yellowBg: '#fef3c7',
  rose: '#e11d48',
  roseBg: '#ffe4e6',
  text: '#111827',
  muted: '#667085',
  disabled: '#98a2b3',
  icon: '#475467',
  accentGlow: 'rgba(37,99,235,0.22)',
} as const;

export const typography = {
  xs: 11,
  sm: 13,
  base: 15,
  lg: 20,
  xl: 24,
  xxl: 30,
  light: '300' as const,
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
  extraBold: '800' as const,
  normal: 1.5,
  relaxed: 1.7,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 999,
} as const;

export const sharedStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.bg },
  screen: { flex: 1, backgroundColor: colors.bg },
  row: { flexDirection: 'row', alignItems: 'center' },
});
