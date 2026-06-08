import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { FormField } from '@/components/FormField';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useTheme } from '@/contexts/ThemeContext';
import { useUser } from '@/contexts/UserContext';
import { personas } from '@/data/personas';
import { radius, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

const ODS = [
  { n: 7, label: 'Energia limpa e acessível' },
  { n: 11, label: 'Cidades e comunidades sustentáveis' },
  { n: 12, label: 'Consumo e produção responsáveis' },
  { n: 13, label: 'Ação contra a mudança do clima' },
];

const SOURCES = [
  'Sentinel-5P TROPOMI — ESA / Copernicus',
  'IPCC AR6 WG3 (2022)',
  'OGMP 2.0 — UNEP',
  'Embrapa & Plano ABC+ (BNDES)',
];

function Section({ title, icon, children }: { title: string; icon: keyof typeof Ionicons.glyphMap; children: React.ReactNode }) {
  const { colors } = useTheme();
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Ionicons name={icon} size={16} color={colors.primary} />
        <Text style={[typography.smallStrong, { color: colors.textSecondary, letterSpacing: 0.4 }]}>
          {title.toUpperCase()}
        </Text>
      </View>
      {children}
    </View>
  );
}

export default function Configuracoes() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { persona, profile, setPersona, setProfile, resetUser } = useUser();
  const router = useRouter();

  const [name, setName] = useState(profile.name);
  const [organization, setOrganization] = useState(profile.organization);
  const [savingProfile, setSavingProfile] = useState(false);

  async function saveProfile() {
    setSavingProfile(true);
    await setProfile({ name: name.trim(), organization: organization.trim() });
    setSavingProfile(false);
    Alert.alert('Perfil salvo', 'Suas informações foram atualizadas.');
  }

  function confirmReset() {
    Alert.alert('Refazer apresentação?', 'Você voltará para a tela de boas-vindas e escolha de perfil.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Refazer',
        onPress: async () => {
          await resetUser();
          router.replace('/onboarding');
        },
      },
    ]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenHeader title="Ajustes" subtitle="Preferências e informações do app" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Section title="Aparência" icon="contrast">
          <Card style={styles.rowCard}>
            <View style={styles.rowIconWrap}>
              <Ionicons name={isDark ? 'moon' : 'sunny'} size={20} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[typography.bodyStrong, { color: colors.text }]}>Tema escuro</Text>
              <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
                Centro de controle espacial {isDark ? 'ativado' : 'desativado'}
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </Card>
        </Section>

        <Section title="Perfil" icon="person-circle">
          <Card>
            <FormField label="Nome" value={name} onChangeText={setName} placeholder="Seu nome" autoCapitalize="words" />
            <FormField
              label="Organização"
              value={organization}
              onChangeText={setOrganization}
              placeholder="Sua organização"
              autoCapitalize="words"
            />
            <Text style={[typography.smallStrong, { color: colors.textSecondary, marginBottom: 6 }]}>
              Perfil de uso
            </Text>
            <View style={styles.chips}>
              {personas.map((p) => (
                <Chip
                  key={p.id}
                  label={p.label}
                  icon={p.icon as keyof typeof Ionicons.glyphMap}
                  active={persona === p.id}
                  onPress={() => setPersona(p.id)}
                />
              ))}
            </View>
            <Pressable
              onPress={saveProfile}
              disabled={savingProfile}
              style={[styles.primaryBtn, { backgroundColor: colors.primary, opacity: savingProfile ? 0.7 : 1 }]}
            >
              <Text style={[typography.bodyStrong, { color: colors.textInverse }]}>
                {savingProfile ? 'Salvando…' : 'Salvar perfil'}
              </Text>
            </Pressable>
          </Card>
        </Section>

        <Section title="Sobre o MetanoBR" icon="information-circle">
          <Card>
            <Text style={[typography.body, { color: colors.textSecondary }]}>
              Inteligência orbital que detecta vazamentos de metano por satélite e transforma cada pluma em
              um plano de ação com retorno financeiro e ambiental.
            </Text>

            <Text style={[styles.subTitle, { color: colors.text }]}>Objetivos de Desenvolvimento Sustentável</Text>
            <View style={styles.odsWrap}>
              {ODS.map((o) => (
                <View key={o.n} style={[styles.odsItem, { backgroundColor: colors.backgroundAlt }]}>
                  <View style={[styles.odsNum, { backgroundColor: colors.secondary }]}>
                    <Text style={[typography.smallStrong, { color: colors.textInverse }]}>{o.n}</Text>
                  </View>
                  <Text style={[typography.caption, { color: colors.textSecondary, fontWeight: '400', letterSpacing: 0, flex: 1 }]}>
                    {o.label}
                  </Text>
                </View>
              ))}
            </View>

            <Text style={[styles.subTitle, { color: colors.text }]}>Fontes científicas</Text>
            {SOURCES.map((s) => (
              <View key={s} style={styles.sourceItem}>
                <Ionicons name="document-text-outline" size={14} color={colors.textMuted} />
                <Text style={[typography.small, { color: colors.textSecondary, flex: 1, marginLeft: 8 }]}>{s}</Text>
              </View>
            ))}

            <Text style={[styles.subTitle, { color: colors.text }]}>Equipe</Text>
            <Text style={[typography.small, { color: colors.textMuted }]}>
              La Elvis Tech.
            </Text>

            <View style={[styles.versionRow, { borderColor: colors.border }]}>
              <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
                MetanoBR v1.0.0
              </Text>
              <Pressable onPress={confirmReset}>
                <Text style={[typography.smallStrong, { color: colors.primary }]}>Refazer apresentação</Text>
              </Pressable>
            </View>
          </Card>
        </Section>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: spacing.sm,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  rowIconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(127,127,127,0.12)',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  primaryBtn: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: radius.md,
  },
  subTitle: {
    ...typography.smallStrong,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  odsWrap: {
    gap: spacing.sm,
  },
  odsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.sm,
  },
  odsNum: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
  },
  versionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
