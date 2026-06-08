import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { getSeverityMeta } from '@/theme/colors';
import { radius } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface SeverityBadgeProps {
  severity: number;
  showLabel?: boolean;
}

export function SeverityBadge({ severity, showLabel = true }: SeverityBadgeProps) {
  const meta = getSeverityMeta(severity);

  return (
    <View
      style={[styles.badge, { backgroundColor: `${meta.color}22`, borderColor: `${meta.color}55` }]}
    >
      <View style={[styles.dot, { backgroundColor: meta.color }]} />
      <Text style={[typography.caption, { color: meta.color }]}>
        {showLabel ? `Sev. ${meta.level} · ${meta.label}` : `Sev. ${meta.level}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
});
