import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/contexts/ThemeContext';
import { radius, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  onBack?: () => void;
  hero?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
}

/** Cabeçalho plano e minimalista — sem gradiente, apenas tipografia e espaço. */
export function ScreenHeader({ title, subtitle, right, onBack, hero, icon }: ScreenHeaderProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.wrap,
        {
          backgroundColor: colors.background,
          paddingTop: insets.top + spacing.sm,
          paddingBottom: hero ? spacing.lg : spacing.sm,
        },
      ]}
    >
      <View style={styles.row}>
        {onBack ? (
          <Pressable
            onPress={onBack}
            hitSlop={12}
            style={[styles.back, { backgroundColor: colors.backgroundAlt }]}
          >
            <Ionicons name="chevron-back" size={20} color={colors.text} />
          </Pressable>
        ) : null}

        <View style={styles.titles}>
          <View style={styles.titleRow}>
            {icon ? (
              <Ionicons name={icon} size={16} color={colors.primary} style={styles.titleIcon} />
            ) : null}
            <Text style={[hero ? typography.h1 : typography.h2, { color: colors.text }]} numberOfLines={1}>
              {title}
            </Text>
          </View>
          {subtitle ? (
            <Text
              style={[typography.small, { color: colors.textMuted, marginTop: 2 }]}
              numberOfLines={2}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  back: {
    width: 34,
    height: 34,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  titles: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleIcon: {
    marginRight: 6,
  }
});
