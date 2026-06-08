import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';
import { radius, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { ActionPlan } from '@/types';
import {
  formatCurrencyCompact,
  formatPayback,
  formatPercent,
  formatTco2e,
} from '@/utils/formatters';
import { Card } from './Card';

function PlanMetric({
  icon,
  label,
  value,
  color,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  color: string;
}) {
  const { colors } = useTheme();
  return (
    <View style={[styles.metric, { backgroundColor: colors.backgroundAlt }]}>
      <Ionicons name={icon} size={16} color={color} />
      <Text style={[typography.h3, { color: colors.text, marginTop: 4 }]} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
      <Text style={[typography.caption, { color: colors.textMuted }]}>{label}</Text>
    </View>
  );
}

export function ActionPlanCard({ plan }: { plan: ActionPlan }) {
  const { colors } = useTheme();
  const accent = colors.secondary;

  return (
    <Card>
      <View style={[styles.tag, { backgroundColor: `${accent}22`, borderColor: `${accent}55` }]}>
        <Ionicons name="sparkles" size={13} color={accent} />
        <Text style={[typography.caption, { color: accent, marginLeft: 5 }]}>
          PLANO DE AÇÃO PRESCRITIVO
        </Text>
      </View>

      <Text style={[typography.h2, { color: colors.text, marginTop: spacing.md }]}>{plan.title}</Text>
      <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.xs }]}>
        {plan.summary}
      </Text>

      <View style={styles.metrics}>
        <PlanMetric
          icon="cash-outline"
          label="Custo estimado"
          value={formatCurrencyCompact(plan.estimatedCost)}
          color={colors.warning}
        />
        <PlanMetric
          icon="trending-down"
          label="Redução"
          value={plan.expectedReductionPct > 0 ? formatPercent(plan.expectedReductionPct) : '—'}
          color={colors.success}
        />
      </View>
      <View style={styles.metrics}>
        <PlanMetric
          icon="leaf-outline"
          label="Evita por ano"
          value={plan.expectedReductionTco2e > 0 ? formatTco2e(plan.expectedReductionTco2e) : '—'}
          color={accent}
        />
        <PlanMetric
          icon="time-outline"
          label="Payback"
          value={formatPayback(plan.paybackMonths)}
          color={colors.primary}
        />
      </View>

      <Text style={[styles.sectionTitle, { color: colors.text }]}>Como executar</Text>
      {plan.steps.map((step, index) => (
        <View key={index} style={styles.step}>
          <View style={[styles.stepNumber, { backgroundColor: colors.primarySoft }]}>
            <Text style={[typography.caption, { color: colors.primary }]}>{index + 1}</Text>
          </View>
          <Text style={[typography.small, { color: colors.textSecondary, flex: 1 }]}>{step}</Text>
        </View>
      ))}

      <Text style={[styles.sectionTitle, { color: colors.text }]}>Fornecedores na região</Text>
      {plan.suppliers.map((supplier, index) => (
        <View
          key={index}
          style={[styles.supplier, { borderColor: colors.border }]}
        >
          <View style={[styles.supplierIcon, { backgroundColor: colors.secondarySoft }]}>
            <Ionicons name="business-outline" size={15} color={accent} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[typography.bodyStrong, { color: colors.text }]}>{supplier.name}</Text>
            <Text style={[typography.caption, { color: colors.textMuted }]}>
              {supplier.specialty} · {supplier.region}
            </Text>
          </View>
        </View>
      ))}

      <View style={[styles.credit, { backgroundColor: colors.primarySoft }]}>
        <Ionicons name="card-outline" size={16} color={colors.primary} />
        <View style={{ flex: 1, marginLeft: spacing.sm }}>
          <Text style={[typography.caption, { color: colors.textMuted }]}>LINHA DE CRÉDITO</Text>
          <Text style={[typography.smallStrong, { color: colors.text }]}>{plan.creditLine}</Text>
        </View>
      </View>

      <View style={styles.source}>
        <Ionicons name="document-text-outline" size={14} color={colors.textMuted} />
        <Text style={[typography.caption, { color: colors.textMuted, marginLeft: 6, flex: 1 }]}>
          Fonte: {plan.scientificSource}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
  },
  metrics: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  metric: {
    flex: 1,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  sectionTitle: {
    ...typography.smallStrong,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  stepNumber: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  supplier: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  supplierIcon: {
    width: 30,
    height: 30,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  credit: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.md,
  },
  source: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: spacing.md,
  },
});
