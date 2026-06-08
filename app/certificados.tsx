import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SourceTag } from '@/components/SourceTag';
import { useTheme } from '@/contexts/ThemeContext';
import { mockCertificates } from '@/data/mockCertificates';
import { radius, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { Certificate } from '@/types';
import { formatCurrency, formatDate, formatTco2e } from '@/utils/formatters';

function CertificateCard({ cert }: { cert: Certificate }) {
  const { colors } = useTheme();
  const verified = cert.status === 'VERIFIED';
  const accent = verified ? colors.success : colors.warning;

  return (
    <Card>
      <View style={styles.cardHeader}>
        <View style={[styles.seal, { backgroundColor: `${accent}1F`, borderColor: `${accent}55` }]}>
          <Ionicons name={verified ? 'ribbon' : 'hourglass-outline'} size={26} color={accent} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0.4 }]}>
            {cert.code}
          </Text>
          <Text style={[typography.bodyStrong, { color: colors.text }]} numberOfLines={2}>
            {cert.title}
          </Text>
        </View>
        <View style={[styles.statusPill, { backgroundColor: `${accent}22`, borderColor: `${accent}55` }]}>
          <Text style={[typography.caption, { color: accent }]}>
            {verified ? 'VERIFICADO' : 'PENDENTE'}
          </Text>
        </View>
      </View>

      <View style={styles.metaRow}>
        <SourceTag source={cert.sourceCategory} size="sm" />
        <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
          {cert.region}
        </Text>
      </View>

      <View style={[styles.valueRow, { borderColor: colors.border }]}>
        <View style={styles.valueItem}>
          <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
            IMPACTO EVITADO
          </Text>
          <Text style={[typography.h3, { color: colors.secondary }]}>{formatTco2e(cert.tco2eAvoided)}</Text>
        </View>
        <View style={styles.valueItem}>
          <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
            EM CRÉDITOS
          </Text>
          <Text style={[typography.h3, { color: colors.text }]}>{formatCurrency(cert.carbonCreditValue)}</Text>
        </View>
      </View>

      <View style={styles.datesRow}>
        <View style={styles.dateItem}>
          <Ionicons name="calendar-outline" size={13} color={colors.textMuted} />
          <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
            Emitido {formatDate(cert.issuedAt)}
          </Text>
        </View>
        <View style={styles.dateItem}>
          <Ionicons name="repeat" size={13} color={colors.textMuted} />
          <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
            Reverificação {formatDate(cert.reverificationDate)}
          </Text>
        </View>
      </View>
    </Card>
  );
}

export default function Certificados() {
  const { colors } = useTheme();
  const router = useRouter();

  const totals = useMemo(() => {
    const verified = mockCertificates.filter((c) => c.status === 'VERIFIED');
    return {
      tco2e: verified.reduce((s, c) => s + c.tco2eAvoided, 0),
      value: verified.reduce((s, c) => s + c.carbonCreditValue, 0),
      verifiedCount: verified.length,
      pendingCount: mockCertificates.length - verified.length,
    };
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenHeader
        title="Certificados"
        subtitle="Camada 4 · verificação de impacto"
        icon="ribbon"
        hero
        onBack={() => router.back()}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.totalCard}>
          <View style={styles.totalItem}>
            <Text style={[typography.metric, { color: colors.secondary }]}>{formatTco2e(totals.tco2e)}</Text>
            <Text style={[typography.small, { color: colors.textSecondary }]}>
              Total de CO₂ equivalente evitado e verificado
            </Text>
          </View>
          <View style={[styles.totalDivider, { backgroundColor: colors.border }]} />
          <View style={styles.totalSplit}>
            <View>
              <Text style={[typography.h3, { color: colors.text }]}>{formatCurrency(totals.value)}</Text>
              <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
                em créditos de carbono
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={[typography.smallStrong, { color: colors.success }]}>
                {totals.verifiedCount} verificados
              </Text>
              <Text style={[typography.caption, { color: colors.warning, fontWeight: '400', letterSpacing: 0 }]}>
                {totals.pendingCount} pendentes
              </Text>
            </View>
          </View>
        </Card>

        <View style={[styles.disclaimer, { backgroundColor: colors.primarySoft }]}>
          <Ionicons name="information-circle-outline" size={16} color={colors.primary} />
          <Text style={[typography.caption, { color: colors.textSecondary, fontWeight: '400', letterSpacing: 0, flex: 1, marginLeft: 6 }]}>
            Camada de verificação demonstrativa. A redução é confirmada por nova varredura satelital após
            a execução do plano de ação.
          </Text>
        </View>

        {mockCertificates.map((cert) => (
          <CertificateCard key={cert.id} cert={cert} />
        ))}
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
  totalCard: {
    gap: spacing.md,
  },
  totalItem: {
    gap: 2,
  },
  totalDivider: {
    height: StyleSheet.hairlineWidth,
  },
  totalSplit: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.md,
    borderRadius: radius.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  seal: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  valueRow: {
    flexDirection: 'row',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  valueItem: {
    flex: 1,
    gap: 2,
  },
  datesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  dateItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
});
