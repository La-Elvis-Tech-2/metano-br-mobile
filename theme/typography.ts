import { Platform, TextStyle } from 'react-native';

export const fontFamilyMono = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});

// Escala enxuta e discreta — pesos mais leves, tamanhos menores.
export const typography = {
  display: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  h1: { fontSize: 22, fontWeight: '700', letterSpacing: -0.4 },
  h2: { fontSize: 18, fontWeight: '700', letterSpacing: -0.2 },
  h3: { fontSize: 15, fontWeight: '600', letterSpacing: -0.1 },
  body: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
  bodyStrong: { fontSize: 14, fontWeight: '600', lineHeight: 20 },
  small: { fontSize: 12.5, fontWeight: '400', lineHeight: 17 },
  smallStrong: { fontSize: 12.5, fontWeight: '600', lineHeight: 17 },
  caption: { fontSize: 10.5, fontWeight: '600', letterSpacing: 0.4 },
  metric: { fontSize: 23, fontWeight: '700', letterSpacing: -0.4, fontVariant: ['tabular-nums'] },
  mono: { fontFamily: fontFamilyMono, fontSize: 12.5 },
} satisfies Record<string, TextStyle>;

export type TypographyToken = keyof typeof typography;
