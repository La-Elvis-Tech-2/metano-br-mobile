import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';
import { sourceMeta } from '@/theme/colors';
import { radius } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { SourceCategory } from '@/types';

interface SourceTagProps {
  source: SourceCategory;
  size?: 'sm' | 'md';
}

export function SourceTag({ source, size = 'md' }: SourceTagProps) {
  useTheme();
  const meta = sourceMeta[source] ?? sourceMeta.UNKNOWN;
  const small = size === 'sm';

  return (
    <View
      style={[
        styles.tag,
        {
          backgroundColor: `${meta.color}22`,
          borderColor: `${meta.color}55`,
          paddingVertical: small ? 3 : 5,
          paddingHorizontal: small ? 8 : 10,
        },
      ]}
    >
      <Ionicons
        name={meta.icon as keyof typeof Ionicons.glyphMap}
        size={small ? 12 : 14}
        color={meta.color}
        style={styles.icon}
      />
      <Text style={[small ? typography.caption : typography.smallStrong, { color: meta.color }]}>
        {small ? meta.short : meta.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    alignSelf: 'flex-start',
  },
  icon: {
    marginRight: 5,
  },
});
