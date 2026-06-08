import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BrazilHeatMap } from '@/components/BrazilHeatMap';
import { useTheme } from '@/contexts/ThemeContext';
import { useUser } from '@/contexts/UserContext';
import { personas } from '@/data/personas';
import { radius, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { PersonaId } from '@/types';

interface Step {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  text: string;
}

const HOW_IT_WORKS: Step[][] = [
  [
    {
      icon: 'scan-outline',
      title: 'Detecta',
      text: 'Plumas de metano captadas por satélite (Sentinel-5P), com concentração, taxa de emissão e índice de confiança.',
    },
    {
      icon: 'search-outline',
      title: 'Identifica',
      text: 'Descobrimos a fonte provável — aterro, refino, rebanho ou mineração — para direcionar a ação certa.',
    },
  ],
  [
    {
      icon: 'construct-outline',
      title: 'Prescreve',
      text: 'Cada pluma vira um plano de ação com custo estimado, payback e linha de crédito disponível.',
    },
    {
      icon: 'ribbon-outline',
      title: 'Verifica',
      text: 'Uma nova varredura confirma a redução e certifica o tCO₂e evitado, pronto para virar crédito.',
    },
  ],
];

// 0 = boas-vindas, 1..2 = como funciona, 3 = perfil
const SLIDE_COUNT = 2 + HOW_IT_WORKS.length;
const LAST = SLIDE_COUNT - 1;

export default function Onboarding() {
  const { colors } = useTheme();
  const { completeOnboarding } = useUser();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const scrollRef = useRef<ScrollView>(null);
  const [index, setIndex] = useState(0);

  const [selected, setSelected] = useState<PersonaId | null>(null);
  const [name, setName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function goTo(i: number) {
    const clamped = Math.max(0, Math.min(LAST, i));
    scrollRef.current?.scrollTo({ x: clamped * width, animated: true });
    setIndex(clamped);
  }

  function onScrollEnd(e: NativeSyntheticEvent<NativeScrollEvent>) {
    const i = Math.round(e.nativeEvent.contentOffset.x / width);
    if (i !== index) setIndex(i);
  }

  async function handleEnter() {
    if (!selected || submitting) return;
    setSubmitting(true);
    await completeOnboarding(selected, { name: name.trim() });
    router.replace('/dashboard');
  }

  const primaryLabel = index === LAST ? (submitting ? 'Entrando…' : 'Acessar o painel') : 'Próximo';
  const primaryDisabled = index === LAST && !selected;

  function handlePrimary() {
    if (index === LAST) handleEnter();
    else goTo(index + 1);
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Topo: marca + pular */}
        <View style={[styles.topBar, { paddingTop: insets.top + spacing.sm }]}>
          <View style={styles.brandRow}>
            <View style={[styles.brandDot, { backgroundColor: colors.primary }]}>
              <Ionicons name="planet" size={15} color={colors.textInverse} />
            </View>
            <Text style={[typography.smallStrong, { color: colors.text }]}>MetanoBR</Text>
          </View>
          {index < LAST ? (
            <Pressable onPress={() => goTo(LAST)} hitSlop={10}>
              <Text style={[typography.smallStrong, { color: colors.textMuted }]}>Pular</Text>
            </Pressable>
          ) : (
            <View style={{ width: 32 }} />
          )}
        </View>

        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onScrollEnd}
          keyboardShouldPersistTaps="handled"
          scrollEventThrottle={16}
        >
          {/* Slide 0 — boas-vindas */}
          <View style={[styles.slide, { width }]}>
            <View style={styles.heroMap}>
              <BrazilHeatMap incidents={[]} height={180} />
            </View>
            <Text style={[typography.display, { color: colors.text, marginTop: spacing.lg }]}>
              MetanoBR
            </Text>
            <Text style={[typography.body, { color: colors.primary, marginTop: 4 }]}>
              Inteligência orbital contra o metano
            </Text>
            <Text
              style={[
                typography.body,
                { color: colors.textSecondary, marginTop: spacing.md, lineHeight: 21 },
              ]}
            >
              Do espaço ao plano de ação: detectamos vazamentos de metano por satélite e
              transformamos cada pluma em uma decisão concreta — com retorno financeiro e ambiental.
            </Text>
          </View>

          {/* Slides 1..n — como funciona */}
          {HOW_IT_WORKS.map((steps, i) => (
            <View key={i} style={[styles.slide, { width }]}>
              <Text style={[typography.caption, { color: colors.primary }]}>
                COMO FUNCIONA · {i + 1}/{HOW_IT_WORKS.length}
              </Text>
              <Text style={[typography.h1, { color: colors.text, marginTop: 6, marginBottom: spacing.lg }]}>
                {i === 0 ? 'Do sinal à origem' : 'Da origem ao crédito'}
              </Text>
              {steps.map((s) => (
                <View key={s.title} style={styles.step}>
                  <View style={[styles.stepIcon, { backgroundColor: colors.primarySoft }]}>
                    <Ionicons name={s.icon} size={22} color={colors.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[typography.h3, { color: colors.text }]}>{s.title}</Text>
                    <Text
                      style={[
                        typography.small,
                        { color: colors.textSecondary, marginTop: 3, lineHeight: 18 },
                      ]}
                    >
                      {s.text}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          ))}

          {/* Slide final — perfil */}
          <ScrollView
            style={{ width }}
            contentContainerStyle={styles.slide}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={[typography.caption, { color: colors.primary }]}>QUASE LÁ</Text>
            <Text style={[typography.h1, { color: colors.text, marginTop: 6 }]}>
              Quem está no comando?
            </Text>
            <Text style={[typography.small, { color: colors.textSecondary, marginTop: 4, marginBottom: spacing.lg }]}>
              Escolha um perfil para personalizar o painel.
            </Text>

            <View style={{ gap: spacing.sm }}>
              {personas.map((persona) => {
                const active = selected === persona.id;
                return (
                  <Pressable
                    key={persona.id}
                    onPress={() => setSelected(persona.id)}
                    style={[
                      styles.personaRow,
                      {
                        backgroundColor: active ? colors.primarySoft : colors.card,
                        borderColor: active ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.personaIcon,
                        { backgroundColor: active ? colors.primary : colors.backgroundAlt },
                      ]}
                    >
                      <Ionicons
                        name={persona.icon as keyof typeof Ionicons.glyphMap}
                        size={18}
                        color={active ? colors.textInverse : colors.primary}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[typography.bodyStrong, { color: colors.text }]}>
                        {persona.label}
                      </Text>
                      <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
                        {persona.role}
                      </Text>
                    </View>
                    <Ionicons
                      name={active ? 'checkmark-circle' : 'ellipse-outline'}
                      size={20}
                      color={active ? colors.primary : colors.border}
                    />
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>
        </ScrollView>

        {/* Rodapé fixo: dots + ação */}
        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md, borderTopColor: colors.border }]}>
          <View style={styles.dots}>
            {Array.from({ length: SLIDE_COUNT }).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  {
                    width: i === index ? 20 : 7,
                    backgroundColor: i === index ? colors.primary : colors.border,
                  },
                ]}
              />
            ))}
          </View>
          <Pressable
            onPress={handlePrimary}
            disabled={primaryDisabled || submitting}
            style={[
              styles.cta,
              { backgroundColor: primaryDisabled ? colors.border : colors.primary },
            ]}
          >
            <Text style={[typography.bodyStrong, { color: primaryDisabled ? colors.textMuted : colors.textInverse }]}>
              {primaryLabel}
            </Text>
            <Ionicons
              name={index === LAST ? 'arrow-forward' : 'chevron-forward'}
              size={18}
              color={primaryDisabled ? colors.textMuted : colors.textInverse}
            />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  brandDot: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slide: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    flexGrow: 1,
    justifyContent: 'center',
  },
  heroMap: {
    alignItems: 'center',
    opacity: 0.9,
  },
  step: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  stepIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  personaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
  },
  personaIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: 15,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: spacing.md,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    height: 7,
    borderRadius: radius.pill,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
  },
});
