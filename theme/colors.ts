import type { SourceCategory } from '@/types';

export type ThemeName = 'light' | 'dark';

export interface ThemeColors {
  // Surfaces
  background: string;
  backgroundAlt: string;
  card: string;
  cardElevated: string;
  border: string;
  // Text
  text: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  // Brand — verde (único acento de marca)
  primary: string;
  primarySoft: string;
  secondary: string;
  secondarySoft: string;
  // Feedback
  success: string;
  warning: string;
  danger: string;
  info: string;
  // Chrome
  tabBar: string;
  tabBarBorder: string;
  overlay: string;
  shadow: string;
  // Hero (mantido por compatibilidade)
  gradientStart: string;
  gradientEnd: string;
}

// Paleta minimalista: neutros (preto/branco/cinza) + acento verde. Vermelho só p/ alarme.
export const darkColors: ThemeColors = {
  background: '#0A0A0B',
  backgroundAlt: '#161618',
  card: '#151517',
  cardElevated: '#1D1D20',
  border: '#292930',
  text: '#FAFAFA',
  textSecondary: '#A1A1AA',
  textMuted: '#6E6E78',
  textInverse: '#04140C',
  primary: '#34D399',
  primarySoft: 'rgba(52,211,153,0.14)',
  secondary: '#6EE7B7',
  secondarySoft: 'rgba(110,231,183,0.14)',
  success: '#4ADE80',
  warning: '#D4A24C',
  danger: '#F87171',
  info: '#94A3B8',
  tabBar: '#0C0C0E',
  tabBarBorder: '#1E1E24',
  overlay: 'rgba(0,0,0,0.62)',
  shadow: '#000000',
  gradientStart: '#0C160F',
  gradientEnd: '#15281C',
};

export const lightColors: ThemeColors = {
  background: '#F7F7F8',
  backgroundAlt: '#ECECEE',
  card: '#FFFFFF',
  cardElevated: '#FFFFFF',
  border: '#E3E3E6',
  text: '#18181B',
  textSecondary: '#52525B',
  textMuted: '#9A9AA2',
  textInverse: '#FFFFFF',
  primary: '#15643C',
  primarySoft: 'rgba(21,100,60,0.10)',
  secondary: '#2F7D4F',
  secondarySoft: 'rgba(47,125,79,0.12)',
  success: '#1E874B',
  warning: '#B07914',
  danger: '#DC2626',
  info: '#475569',
  tabBar: '#FFFFFF',
  tabBarBorder: '#E3E3E6',
  overlay: 'rgba(9,9,11,0.45)',
  shadow: '#18181B',
  gradientStart: '#0E1A13',
  gradientEnd: '#1C3A29',
};

export const themes: Record<ThemeName, ThemeColors> = {
  dark: darkColors,
  light: lightColors,
};

export interface SourceMeta {
  label: string;
  short: string;
  icon: string; // Ionicons glyph
  color: string; // 6-hex (usado com sufixo de alpha, ex.: `${color}22`)
}

// Tons de verde → cinza, para um gráfico monocromático e discreto.
export const sourceMeta: Record<SourceCategory, SourceMeta> = {
  OIL_GAS: { label: 'Óleo & Gás', short: 'Óleo & Gás', icon: 'flame', color: '#166E43' },
  LANDFILL: { label: 'Aterro Sanitário', short: 'Aterro', icon: 'trash', color: '#2F8F57' },
  AGRICULTURE: { label: 'Agropecuária', short: 'Agro', icon: 'leaf', color: '#5C8A3C' },
  COAL_MINE: { label: 'Mineração de Carvão', short: 'Carvão', icon: 'hammer', color: '#595F6B' },
  URBAN: { label: 'Emissão Urbana', short: 'Urbano', icon: 'business', color: '#7A818C' },
  UNKNOWN: { label: 'Não Identificado', short: 'Indefinido', icon: 'help-circle', color: '#8A8F98' },
};

export const sourceCategories: SourceCategory[] = [
  'OIL_GAS',
  'LANDFILL',
  'AGRICULTURE',
  'COAL_MINE',
  'URBAN',
  'UNKNOWN',
];

export interface SeverityMeta {
  level: number;
  label: string;
  color: string;
}

// Escala de risco: verde (seguro) → neutro → vermelho (crítico/alarme).
const severityScale: Omit<SeverityMeta, 'level'>[] = [
  { label: 'Muito Baixa', color: '#4F9D69' },
  { label: 'Baixa', color: '#88A37D' },
  { label: 'Moderada', color: '#B0843A' },
  { label: 'Alta', color: '#DC7633' },
  { label: 'Crítica', color: '#DC2626' },
];

export function getSeverityMeta(severity: number): SeverityMeta {
  const level = Math.min(5, Math.max(1, Math.round(severity || 1)));
  return { level, ...severityScale[level - 1] };
}
