import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ActionPlanCard } from '@/components/ActionPlanCard';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { LoadingState } from '@/components/LoadingState';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SeverityBadge } from '@/components/SeverityBadge';
import { SourceTag } from '@/components/SourceTag';
import { useData } from '@/contexts/DataContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getActionPlan } from '@/data/mockActionPlans';
import { getCertificateForIncident } from '@/data/mockCertificates';
import { fetchIncidentById, markFalsePositive } from '@/services/incidentService';
import { getSeverityMeta, sourceMeta } from '@/theme/colors';
import { radius, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { Incident } from '@/types';
import {
  formatConfidence,
  formatCoord,
  formatCurrency,
  formatDate,
  formatDateTime,
  formatEmission,
  formatPpb,
  formatTco2e,
} from '@/utils/formatters';

function LayerLabel({ n, title, color }: { n: number; title: string; color: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.layerLabel}>
      <View style={[styles.layerBadge, { backgroundColor: `${color}22`, borderColor: `${color}55` }]}>
        <Text style={[typography.caption, { color }]}>CAMADA {n}</Text>
      </View>
      <Text style={[typography.h3, { color: colors.text, marginLeft: spacing.sm }]}>{title}</Text>
    </View>
  );
}

function DetailRow({ icon, label, value }: { icon: keyof typeof Ionicons.glyphMap; label: string; value: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.detailRow}>
      <Ionicons name={icon} size={16} color={colors.textMuted} style={{ width: 22 }} />
      <Text style={[typography.small, { color: colors.textSecondary, flex: 1 }]}>{label}</Text>
      <Text style={[typography.smallStrong, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

export default function IncidentDetail() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { getIncident, addLocalIncident } = useData();

  const [incident, setIncident] = useState<Incident | null>(null);
  const [loading, setLoading] = useState(true);
  const [marking, setMarking] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      const cached = id ? getIncident(id) : undefined;
      if (cached && active) setIncident(cached);
      if (id) {
        const res = await fetchIncidentById(id);
        if (active && res.data) setIncident(res.data);
      }
      if (active) setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [id, getIncident]);

  function confirmFalsePositive() {
    if (!incident) return;
    Alert.alert(
      'Marcar como falso positivo?',
      'Isso sinaliza que a pluma detectada não corresponde a uma emissão real.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Confirmar', style: 'destructive', onPress: doMarkFalsePositive },
      ],
    );
  }

  async function doMarkFalsePositive() {
    if (!incident) return;
    setMarking(true);
    const updated = { ...incident, isFalsePositive: true };
    try {
      await markFalsePositive(incident.id);
      setIncident(updated);
      addLocalIncident(updated);
    } catch {
      // Backend offline (modo demonstração) — aplica apenas localmente.
      setIncident(updated);
      addLocalIncident(updated);
      Alert.alert('Modo demonstração', 'Backend indisponível. A marcação foi aplicada apenas neste dispositivo.');
    } finally {
      setMarking(false);
    }
  }

  if (loading && !incident) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <ScreenHeader title="Incidente" onBack={() => router.back()} />
        <LoadingState label="Carregando incidente…" />
      </View>
    );
  }

  if (!incident) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <ScreenHeader title="Incidente" onBack={() => router.back()} />
        <EmptyState
          icon="alert-circle-outline"
          title="Incidente não encontrado"
          message="O incidente pode ter sido removido ou está fora do cache."
          actionLabel="Voltar"
          onAction={() => router.back()}
        />
      </View>
    );
  }

  const meta = sourceMeta[incident.sourceCategory];
  const severity = getSeverityMeta(incident.incidentType?.severity ?? 3);
  const plan = getActionPlan(incident.sourceCategory);
  const certificate = getCertificateForIncident(incident.id);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenHeader
        title={incident.region ?? 'Pluma de metano'}
        subtitle={formatCoord(incident.latitude, incident.longitude)}
        onBack={() => router.back()}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {incident.isFalsePositive ? (
          <View style={[styles.banner, { backgroundColor: colors.backgroundAlt, borderColor: colors.border }]}>
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
            <Text style={[typography.small, { color: colors.textSecondary, flex: 1 }]}>
              Este incidente foi marcado como falso positivo.
            </Text>
          </View>
        ) : null}

        {/* Camada 1 — Detecção */}
        <LayerLabel n={1} title="Detecção orbital" color={colors.primary} />
        <Card>
          <View style={styles.tagsRow}>
            <SourceTag source={incident.sourceCategory} />
            <SeverityBadge severity={severity.level} />
          </View>
          <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]}>
            {incident.incidentType?.name ?? 'Pluma de metano detectada'}
          </Text>
          <View style={styles.divider} />
          <DetailRow icon="pulse" label="Concentração de CH₄" value={formatPpb(incident.ch4ConcentrationPpb)} />
          <DetailRow icon="cloud" label="Taxa de emissão" value={formatEmission(incident.emissionRateKgH)} />
          <DetailRow icon="shield-checkmark" label="Confiança do modelo" value={formatConfidence(incident.confidenceScore)} />
          <DetailRow icon="location" label="Coordenadas" value={formatCoord(incident.latitude, incident.longitude)} />
          <DetailRow icon="planet" label="Satélite" value={incident.satellite?.name ?? '—'} />
          <DetailRow icon="calendar" label="Detectado em" value={formatDateTime(incident.detectedAt)} />
        </Card>

        {/* Camada 2 — Identificação da fonte */}
        <LayerLabel n={2} title="O que há embaixo da pluma" color={meta.color} />
        <Card>
          <View style={[styles.sourceHero, { backgroundColor: `${meta.color}18` }]}>
            <View style={[styles.sourceIcon, { backgroundColor: meta.color }]}>
              <Ionicons name={meta.icon as keyof typeof Ionicons.glyphMap} size={22} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[typography.h3, { color: colors.text }]}>{meta.label}</Text>
              <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
                Fonte cruzada com bases públicas
              </Text>
            </View>
          </View>
          <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.md }]}>
            {incident.incidentType?.description ??
              'Origem caracterizada pelo cruzamento da pluma com bases geoespaciais (MapBiomas, CAR, ANP, SNIS).'}
          </Text>
          {incident.notes ? (
            <View style={[styles.note, { backgroundColor: colors.backgroundAlt }]}>
              <Ionicons name="reader-outline" size={15} color={colors.textMuted} />
              <Text style={[typography.small, { color: colors.textSecondary, flex: 1, marginLeft: 8 }]}>
                {incident.notes}
              </Text>
            </View>
          ) : null}
        </Card>

        {/* Camada 3 — Plano de ação */}
        <LayerLabel n={3} title="Plano de ação prescritivo" color={colors.secondary} />
        <ActionPlanCard plan={plan} />

        {/* Camada 4 — Verificação */}
        <LayerLabel n={4} title="Verificação de impacto" color={colors.success} />
        {certificate ? (
          <Pressable onPress={() => router.push('/certificados')}>
            <Card>
              <View style={styles.tagsRow}>
                <View style={[styles.certBadge, { backgroundColor: certificate.status === 'VERIFIED' ? colors.secondarySoft : colors.primarySoft }]}>
                  <Ionicons
                    name={certificate.status === 'VERIFIED' ? 'checkmark-circle' : 'time'}
                    size={14}
                    color={certificate.status === 'VERIFIED' ? colors.success : colors.primary}
                  />
                  <Text style={[typography.caption, { color: certificate.status === 'VERIFIED' ? colors.success : colors.primary, marginLeft: 5 }]}>
                    {certificate.status === 'VERIFIED' ? 'VERIFICADO' : 'EM REVERIFICAÇÃO'}
                  </Text>
                </View>
                <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
                  {certificate.code}
                </Text>
              </View>
              <Text style={[typography.bodyStrong, { color: colors.text, marginTop: spacing.sm }]}>
                {certificate.title}
              </Text>
              <View style={styles.divider} />
              <DetailRow icon="leaf" label="tCO₂e evitado" value={formatTco2e(certificate.tco2eAvoided)} />
              <DetailRow icon="cash" label="Valor em créditos" value={formatCurrency(certificate.carbonCreditValue)} />
              <DetailRow icon="repeat" label="Reverificação" value={formatDate(certificate.reverificationDate)} />
              <View style={styles.linkRow}>
                <Text style={[typography.smallStrong, { color: colors.primary }]}>Ver carteira de certificados</Text>
                <Ionicons name="arrow-forward" size={15} color={colors.primary} />
              </View>
            </Card>
          </Pressable>
        ) : (
          <Card>
            <View style={styles.pendingRow}>
              <Ionicons name="hourglass-outline" size={20} color={colors.textMuted} />
              <Text style={[typography.small, { color: colors.textSecondary, flex: 1, marginLeft: spacing.sm }]}>
                Aguardando execução do plano. O impacto será certificado após nova varredura satelital
                (reverificação em ~90 dias).
              </Text>
            </View>
          </Card>
        )}

        {!incident.isFalsePositive ? (
          <Pressable
            onPress={confirmFalsePositive}
            disabled={marking}
            style={[styles.fpButton, { borderColor: colors.border, backgroundColor: colors.card }]}
          >
            <Ionicons name="flag-outline" size={16} color={colors.danger} />
            <Text style={[typography.smallStrong, { color: colors.danger }]}>
              {marking ? 'Marcando…' : 'Marcar como falso positivo'}
            </Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.sm,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: spacing.sm,
  },
  layerLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  layerBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(127,127,127,0.25)',
    marginVertical: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  sourceHero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
  },
  sourceIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  note: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.md,
    borderRadius: radius.md,
    marginTop: spacing.md,
  },
  certBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 6,
    marginTop: spacing.md,
  },
  pendingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    marginTop: spacing.lg,
  },
});
