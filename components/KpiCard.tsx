import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { useTheme } from '@/contexts/ThemeContext';
import { radius, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface KpiCardProps {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  accent?: string;
  hint?: string;
  delay?: number;
  style?: StyleProp<ViewStyle>;
}

export function KpiCard({ label, value, icon, accent, hint, delay = 0, style }: KpiCardProps) {
  const { colors } = useTheme();
  const color = accent ?? colors.primary;

  return (
    <Animated.View
      entering={FadeInDown.delay(delay).duration(420)}
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
        style,
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: `${color}1F` }]}>
        <Ionicons name={icon} size={15} color={color} />
      </View>
      <Text
        style={[typography.metric, { color: colors.text }]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {value}
      </Text>
      <Text style={[typography.small, { color: colors.textSecondary }]} numberOfLines={2}>
        {label}
      </Text>
      {hint ? (
        <Text style={[typography.caption, { color, marginTop: 2 }]} numberOfLines={1}>
          {hint}
        </Text>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 120,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.md,
  },
  iconWrap: {
    width: 30,
    height: 30,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
});
