import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useData } from '@/contexts/DataContext';
import { useTheme } from '@/contexts/ThemeContext';
import { radius, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

export function ModeIndicator({ compact }: { compact?: boolean }) {
  const { colors } = useTheme();
  const { isDemoMode } = useData();

  const color = isDemoMode ? colors.warning : colors.success;
  const label = isDemoMode ? 'Modo demonstração' : 'Online';

  return (
    <View style={[styles.wrap, { backgroundColor: `${color}22`, borderColor: `${color}55` }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      {!compact ? <Text style={[typography.caption, { color }]}>{label}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 6,
  },
});
