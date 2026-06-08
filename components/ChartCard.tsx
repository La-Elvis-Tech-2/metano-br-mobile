import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { Card } from './Card';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  right?: React.ReactNode;
  children: React.ReactNode;
}

export function ChartCard({ title, subtitle, icon, right, children }: ChartCardProps) {
  const { colors } = useTheme();
  return (
    <Card>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <View style={styles.titleRow}>
            {icon ? (
              <Ionicons name={icon} size={16} color={colors.primary} style={styles.icon} />
            ) : null}
            <Text style={[typography.h3, { color: colors.text }]}>{title}</Text>
          </View>
          {subtitle ? (
            <Text style={[typography.small, { color: colors.textSecondary, marginTop: 2 }]}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        {right}
      </View>
      <View style={styles.body}>{children}</View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  headerText: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 6,
  },
  body: {
    marginTop: spacing.md,
    alignItems: 'center',
  },
});
