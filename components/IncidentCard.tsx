import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';
import { radius, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { Incident } from '@/types';
import {
  formatConfidence,
  formatCoord,
  formatEmission,
  formatPpb,
  formatRelative,
} from '@/utils/formatters';
import { SeverityBadge } from './SeverityBadge';
import { SourceTag } from './SourceTag';

interface IncidentCardProps {
  incident: Incident;
  onPress?: () => void;
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}) {
  const { colors } = useTheme();
  return (
    <View style={styles.metric}>
      <Ionicons name={icon} size={14} color={colors.primary} />
      <Text style={[typography.bodyStrong, { color: colors.text, marginTop: 2 }]} numberOfLines={1}>
        {value}
      </Text>
      <Text style={[typography.caption, { color: colors.textMuted }]}>{label}</Text>
    </View>
  );
}

export function IncidentCard({ incident, onPress }: IncidentCardProps) {
  const { colors } = useTheme();
  const severity = incident.incidentType?.severity ?? 3;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.7 : 1 },
      ]}
    >
      <View style={styles.topRow}>
        <SourceTag source={incident.sourceCategory} size="sm" />
        <SeverityBadge severity={severity} showLabel={false} />
      </View>

      <Text style={[typography.h3, { color: colors.text, marginTop: spacing.sm }]} numberOfLines={1}>
        {incident.region ?? formatCoord(incident.latitude, incident.longitude)}
      </Text>
      <Text style={[typography.small, { color: colors.textMuted }]} numberOfLines={1}>
        {incident.incidentType?.name ?? 'Pluma de metano detectada'}
      </Text>

      <View style={[styles.metrics, { borderColor: colors.border }]}>
        <Metric icon="pulse" label="CH₄" value={formatPpb(incident.ch4ConcentrationPpb)} />
        <Metric icon="cloud" label="Emissão" value={formatEmission(incident.emissionRateKgH)} />
        <Metric
          icon="shield-checkmark"
          label="Confiança"
          value={formatConfidence(incident.confidenceScore)}
        />
      </View>

      <View style={styles.footer}>
        <View style={styles.footerItem}>
          <Ionicons name="location-outline" size={13} color={colors.textMuted} />
          <Text style={[typography.caption, { color: colors.textMuted, marginLeft: 4 }]}>
            {formatCoord(incident.latitude, incident.longitude)}
          </Text>
        </View>
        <Text style={[typography.caption, { color: colors.textMuted }]}>
          {formatRelative(incident.detectedAt)}
        </Text>
      </View>

      {incident.isFalsePositive ? (
        <View style={[styles.falsePositive, { backgroundColor: colors.backgroundAlt }]}>
          <Ionicons name="close-circle" size={13} color={colors.textMuted} />
          <Text style={[typography.caption, { color: colors.textMuted, marginLeft: 4 }]}>
            Marcado como falso positivo
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  metric: {
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  falsePositive: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.sm,
    alignSelf: 'flex-start',
  },
});
