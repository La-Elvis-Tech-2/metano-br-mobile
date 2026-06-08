import { Platform, ViewStyle } from 'react-native';

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

// Cantos mais discretos (menos arredondado = mais minimalista).
export const radius = {
  sm: 6,
  md: 10,
  lg: 12,
  xl: 16,
  pill: 999,
} as const;

/** Sombra/elevação sutil — o layout se apoia em bordas finas, não em sombras pesadas. */
export function elevation(level: number, shadowColor = '#000000'): ViewStyle {
  return (
    Platform.select<ViewStyle>({
      ios: {
        shadowColor,
        shadowOpacity: 0.06,
        shadowRadius: level * 1.2,
        shadowOffset: { width: 0, height: Math.ceil(level * 0.5) },
      },
      android: { elevation: level * 0.5 },
      default: {},
    }) ?? {}
  );
}
