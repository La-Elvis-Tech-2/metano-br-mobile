import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import {
  Dimensions,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { BarChart, LineChart, PieChart } from 'react-native-gifted-charts';

import { BrazilHeatMap } from '@/components/BrazilHeatMap';
import { Card } from '@/components/Card';
import { ChartCard } from '@/components/ChartCard';
import { KpiCard } from '@/components/KpiCard';
import { LoadingState } from '@/components/LoadingState';
import { ModeIndicator } from '@/components/ModeIndicator';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useTheme } from '@/contexts/ThemeContext';
import { useData } from '@/contexts/DataContext';
import { useUser } from '@/contexts/UserContext';
import { getTotalTco2eAvoided } from '@/data/mockCertificates';
import { getSeverityMeta, sourceMeta } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { formatNumber, formatPpb, formatTco2e } from '@/utils/formatters';
import type { Incident, SourceCategory } from '@/types';

const MONTHS_SHORT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function buildSourceData(incidents: Incident[]) {
  const counts = new Map<SourceCategory, number>();
  incidents.forEach((i) => counts.set(i.sourceCategory, (counts.get(i.sourceCategory) ?? 0) + 1));
  return Array.from(counts.entries())
    .map(([source, value]) => ({
      value,
      color: sourceMeta[source].color,
      source,
      label: sourceMeta[source].short,
    }))
    .sort((a, b) => b.value - a.value);
}

function buildTrendData(incidents: Incident[]) {
  const byMonth = new Map<string, { sum: number; count: number; ts: number }>();
  incidents.forEach((i) => {
    if (!i.detectedAt) return;
    const d = new Date(i.detectedAt);
    if (isNaN(d.getTime())) return;
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    const entry = byMonth.get(key) ?? { sum: 0, count: 0, ts: d.getTime() };
    entry.sum += i.ch4ConcentrationPpb;
    entry.count += 1;
    entry.ts = Math.min(entry.ts, d.getTime());
    byMonth.set(key, entry);
  });
  return Array.from(byMonth.entries())
    .sort((a, b) => a[1].ts - b[1].ts)
    .map(([key, e]) => ({
      value: Math.round(e.sum / e.count),
      label: MONTHS_SHORT[Number(key.split('-')[1])],
    }));
}

function buildSeverityData(incidents: Incident[], primary: string) {
  const counts = [0, 0, 0, 0, 0];
  incidents.forEach((i) => {
    const level = getSeverityMeta(i.incidentType?.severity ?? 3).level;
    counts[level - 1] += 1;
  });
  return counts.map((value, idx) => {
    const meta = getSeverityMeta(idx + 1);
    return { value, label: `S${idx + 1}`, frontColor: value > 0 ? meta.color : primary };
  });
}

export default function Dashboard() {
  const { colors } = useTheme();
  const { incidents, loading, refreshing, refresh, lastUpdated } = useData();
  const { personaData, profile } = useUser();
  const router = useRouter();

  const chartWidth = Dimensions.get('window').width - spacing.lg * 2 - spacing.lg * 2 - 28;

  const sourceData = useMemo(() => buildSourceData(incidents), [incidents]);
  const trendData = useMemo(() => buildTrendData(incidents), [incidents]);
  const severityData = useMemo(
    () => buildSeverityData(incidents, colors.primary),
    [incidents, colors.primary],
  );

  const kpis = useMemo(() => {
    const total = incidents.length;
    const active = incidents.filter((i) => !i.isFalsePositive).length;
    const avgCh4 = total ? incidents.reduce((s, i) => s + i.ch4ConcentrationPpb, 0) / total : 0;
    return { total, active, avgCh4, tco2e: getTotalTco2eAvoided() };
  }, [incidents]);

  const alarms = useMemo(() => {
    const list = incidents
      .filter((i) => getSeverityMeta(i.incidentType?.severity ?? 3).level >= 4 && !i.isFalsePositive)
      .sort(
        (a, b) =>
          getSeverityMeta(b.incidentType?.severity ?? 3).level -
          getSeverityMeta(a.incidentType?.severity ?? 3).level,
      );
    return { count: list.length, top: list[0] };
  }, [incidents]);

  const trendSpacing =
    trendData.length > 1
      ? Math.max(40, Math.floor((chartWidth - 24) / (trendData.length - 1)))
      : 40;
  const barSpacing = Math.max(
    14,
    Math.floor((chartWidth - severityData.length * 26) / (severityData.length + 1)),
  );

  if (loading && incidents.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <ScreenHeader title="Painel" subtitle="Carregando…" hero />
        <LoadingState />
      </View>
    );
  }

  const greetingName = profile.name ? `, ${profile.name.split(' ')[0]}` : '';

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenHeader
        title={`${personaData.greeting}${greetingName}`}
        subtitle={personaData.tagline}
        icon="planet"
        hero
        right={<ModeIndicator compact />}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />
        }
      >
        {/* Mapa de alertas */}
        <Pressable onPress={() => router.push('/incidentes')}>
          <Card>
            <View style={styles.mapHeader}>
              <View style={{ flex: 1 }}>
                <Text style={[typography.h3, { color: colors.text }]}>Mapa de alertas</Text>
                <Text style={[typography.small, { color: colors.textSecondary, marginTop: 2 }]}>
                  {alarms.count > 0
                    ? `${alarms.count} ${alarms.count === 1 ? 'área crítica' : 'áreas críticas'} no território`
                    : 'Nenhuma área crítica no momento'}
                </Text>
              </View>
              <View style={[styles.alarmPill, { backgroundColor: `${colors.danger}1F` }]}>
                <View style={[styles.alarmDot, { backgroundColor: colors.danger }]} />
                <Text style={[typography.smallStrong, { color: colors.danger }]}>{alarms.count}</Text>
              </View>
            </View>

            <View style={styles.mapBox}>
              <BrazilHeatMap incidents={incidents} height={210} />
            </View>

            <View style={styles.mapLegend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.danger }]} />
                <Text style={[typography.caption, { color: colors.textSecondary, fontWeight: '400', letterSpacing: 0 }]}>
                  Crítico / Alto
                </Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.textMuted }]} />
                <Text style={[typography.caption, { color: colors.textSecondary, fontWeight: '400', letterSpacing: 0 }]}>
                  Monitorado
                </Text>
              </View>
              {alarms.top?.region ? (
                <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0, marginLeft: 'auto' }]}>
                  Foco: {alarms.top.region}
                </Text>
              ) : null}
            </View>
          </Card>
        </Pressable>

        {/* KPIs */}
        <View style={styles.kpiRow}>
          <KpiCard
            label="Incidentes monitorados"
            value={formatNumber(kpis.total)}
            icon="alert-circle"
            accent={colors.primary}
            delay={0}
          />
          <KpiCard
            label="Plumas ativas"
            value={formatNumber(kpis.active)}
            icon="radio"
            accent={colors.danger}
            delay={60}
          />
        </View>
        <View style={styles.kpiRow}>
          <KpiCard
            label="Concentração média"
            value={formatPpb(kpis.avgCh4)}
            icon="pulse"
            accent={colors.warning}
            delay={120}
          />
          <KpiCard
            label="tCO₂e evitado"
            value={formatTco2e(kpis.tco2e)}
            icon="leaf"
            accent={colors.secondary}
            hint="Certificados verificados"
            delay={180}
          />
        </View>

        <ChartCard
          title="Fontes de emissão"
          subtitle="Distribuição dos incidentes por origem"
          icon="pie-chart"
        >
          {sourceData.length > 0 ? (
            <>
              <PieChart
                data={sourceData}
                donut
                radius={88}
                innerRadius={56}
                innerCircleColor={colors.card}
                centerLabelComponent={() => (
                  <View style={{ alignItems: 'center' }}>
                    <Text style={[typography.h2, { color: colors.text }]}>{kpis.total}</Text>
                    <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
                      plumas
                    </Text>
                  </View>
                )}
              />
              <View style={styles.legend}>
                {sourceData.map((d) => (
                  <View key={d.source} style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: d.color }]} />
                    <Text style={[typography.caption, { color: colors.textSecondary, fontWeight: '400', letterSpacing: 0 }]}>
                      {d.label} · {d.value}
                    </Text>
                  </View>
                ))}
              </View>
            </>
          ) : (
            <Text style={[typography.small, { color: colors.textMuted }]}>Sem dados.</Text>
          )}
        </ChartCard>

        <ChartCard
          title="Tendência de concentração"
          subtitle="CH₄ médio por mês (ppb)"
          icon="trending-up"
        >
          {trendData.length > 0 ? (
            <LineChart
              data={trendData}
              width={chartWidth}
              height={170}
              spacing={trendSpacing}
              initialSpacing={16}
              endSpacing={8}
              thickness={3}
              color={colors.primary}
              curved
              areaChart
              startFillColor={colors.primary}
              startOpacity={0.24}
              endFillColor={colors.primary}
              endOpacity={0.02}
              dataPointsColor={colors.primary}
              dataPointsRadius={4}
              rulesColor={colors.border}
              rulesType="dashed"
              yAxisColor="transparent"
              xAxisColor={colors.border}
              noOfSections={4}
              yAxisTextStyle={{ color: colors.textMuted, fontSize: 10 }}
              xAxisLabelTextStyle={{ color: colors.textMuted, fontSize: 10 }}
            />
          ) : (
            <Text style={[typography.small, { color: colors.textMuted }]}>Sem dados.</Text>
          )}
        </ChartCard>

        <ChartCard
          title="Severidade dos incidentes"
          subtitle="Quantidade por nível (S1 baixo → S5 crítico)"
          icon="bar-chart"
        >
          <BarChart
            data={severityData}
            width={chartWidth}
            height={170}
            barWidth={26}
            spacing={barSpacing}
            initialSpacing={barSpacing}
            roundedTop
            noOfSections={4}
            yAxisThickness={0}
            xAxisColor={colors.border}
            rulesColor={colors.border}
            rulesType="dashed"
            yAxisTextStyle={{ color: colors.textMuted, fontSize: 10 }}
            xAxisLabelTextStyle={{ color: colors.textMuted, fontSize: 10 }}
          />
        </ChartCard>

        <Pressable onPress={() => router.push('/certificados')}>
          <Card style={styles.creditCard}>
            <View style={[styles.creditIcon, { backgroundColor: colors.secondarySoft }]}>
              <Ionicons name="ribbon" size={20} color={colors.secondary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[typography.bodyStrong, { color: colors.text }]}>
                Certificados de redução
              </Text>
              <Text style={[typography.small, { color: colors.textSecondary }]}>
                {formatTco2e(kpis.tco2e)} verificados · ver carteira
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </Card>
        </Pressable>

        {lastUpdated ? (
          <Text style={[typography.caption, styles.updated, { color: colors.textMuted }]}>
            Atualizado {new Date(lastUpdated).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
          </Text>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  mapHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  alarmPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: 999,
  },
  alarmDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  mapBox: {
    marginTop: spacing.md,
  },
  mapLegend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  kpiRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    marginRight: 6,
  },
  creditCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  creditIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  updated: {
    textAlign: 'center',
    fontWeight: '400',
    letterSpacing: 0,
    marginTop: spacing.sm,
  },
});
