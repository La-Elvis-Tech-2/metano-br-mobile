import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Chip } from '@/components/Chip';
import { FormField } from '@/components/FormField';
import { ScreenHeader } from '@/components/ScreenHeader';
import { PENDING_INCIDENTS_KEY, useData } from '@/contexts/DataContext';
import { useTheme } from '@/contexts/ThemeContext';
import { buildIncidentPayload, createIncident } from '@/services/incidentService';
import { sourceCategories, sourceMeta } from '@/theme/colors';
import { radius, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { Incident, NewIncidentForm, SourceCategory, ValidationErrors } from '@/types';
import { toNumber, validateNewIncident } from '@/utils/validators';

export default function NovoIncidente() {
  const { colors } = useTheme();
  const router = useRouter();
  const { satellites, addLocalIncident } = useData();

  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [ch4, setCh4] = useState('');
  const [emission, setEmission] = useState('');
  const [confidence, setConfidence] = useState('');
  const [notes, setNotes] = useState('');
  const [source, setSource] = useState<SourceCategory | null>(null);
  const [satelliteId, setSatelliteId] = useState<string | null>(null);
  const [errors, setErrors] = useState<ValidationErrors<NewIncidentForm>>({});
  const [submitting, setSubmitting] = useState(false);

  function buildForm(): NewIncidentForm {
    return {
      latitude,
      longitude,
      ch4ConcentrationPpb: ch4,
      emissionRateKgH: emission,
      sourceCategory: (source ?? '') as SourceCategory,
      confidenceScore: confidence,
      notes,
    };
  }

  async function queuePending(form: NewIncidentForm) {
    try {
      const raw = await AsyncStorage.getItem(PENDING_INCIDENTS_KEY);
      const pending = raw ? JSON.parse(raw) : [];
      pending.push({ ...buildIncidentPayload(form, satelliteId ?? undefined), queuedAt: Date.now() });
      await AsyncStorage.setItem(PENDING_INCIDENTS_KEY, JSON.stringify(pending));
    } catch {
      // Falha ao persistir fila — segue apenas com o registro local em memória.
    }
  }

  function buildLocalIncident(form: NewIncidentForm): Incident {
    const sat = satellites.find((s) => s.id === satelliteId);
    return {
      id: `local-${Date.now()}`,
      latitude: toNumber(form.latitude),
      longitude: toNumber(form.longitude),
      ch4ConcentrationPpb: toNumber(form.ch4ConcentrationPpb),
      emissionRateKgH: toNumber(form.emissionRateKgH),
      confidenceScore: toNumber(form.confidenceScore),
      sourceCategory: form.sourceCategory,
      incidentType: { id: 1, name: 'Registro manual', severity: 3 },
      satellite: sat ? { id: sat.id, name: sat.name } : null,
      notes: form.notes?.trim() || undefined,
      region: 'Registro manual',
      status: 'OPEN',
      detectedAt: new Date().toISOString(),
    };
  }

  async function handleSubmit() {
    const form = buildForm();
    const validation = validateNewIncident(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      Alert.alert('Verifique os campos', 'Há informações inválidas ou faltando no formulário.');
      return;
    }

    setSubmitting(true);
    try {
      const created = await createIncident(form, satelliteId ?? undefined);
      addLocalIncident(created);
      Alert.alert('Incidente registrado', 'A detecção foi enviada ao backend com sucesso.', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch {
      await queuePending(form);
      addLocalIncident(buildLocalIncident(form));
      Alert.alert(
        'Salvo em modo offline',
        'Não foi possível conectar ao backend. O incidente foi salvo no dispositivo e será sincronizado quando a conexão voltar.',
        [{ text: 'OK', onPress: () => router.back() }],
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenHeader
        title="Registrar incidente"
        subtitle="Adicione uma detecção manual de pluma"
        onBack={() => router.back()}
      />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <FormField
                label="Latitude"
                value={latitude}
                onChangeText={setLatitude}
                error={errors.latitude}
                placeholder="-23.5505"
                keyboardType="numbers-and-punctuation"
                required
              />
            </View>
            <View style={{ flex: 1 }}>
              <FormField
                label="Longitude"
                value={longitude}
                onChangeText={setLongitude}
                error={errors.longitude}
                placeholder="-46.6333"
                keyboardType="numbers-and-punctuation"
                required
              />
            </View>
          </View>

          <FormField
            label="Concentração de CH₄ (ppb)"
            value={ch4}
            onChangeText={setCh4}
            error={errors.ch4ConcentrationPpb}
            placeholder="2100"
            keyboardType="decimal-pad"
            required
          />
          <FormField
            label="Taxa de emissão (kg/h)"
            value={emission}
            onChangeText={setEmission}
            error={errors.emissionRateKgH}
            placeholder="120.5"
            keyboardType="decimal-pad"
            required
          />
          <FormField
            label="Score de confiança (0 a 1)"
            value={confidence}
            onChangeText={setConfidence}
            error={errors.confidenceScore}
            placeholder="0.92"
            helper="Confiança do modelo de IA na detecção."
            keyboardType="decimal-pad"
            required
          />

          <Text style={[typography.smallStrong, { color: colors.textSecondary, marginBottom: 6 }]}>
            Fonte da emissão <Text style={{ color: colors.danger }}>*</Text>
          </Text>
          <View style={styles.chips}>
            {sourceCategories.map((cat) => (
              <Chip
                key={cat}
                label={sourceMeta[cat].short}
                icon={sourceMeta[cat].icon as keyof typeof Ionicons.glyphMap}
                color={sourceMeta[cat].color}
                active={source === cat}
                onPress={() => setSource(cat)}
              />
            ))}
          </View>
          {errors.sourceCategory ? (
            <Text style={[typography.small, { color: colors.danger, marginTop: 4 }]}>
              {errors.sourceCategory}
            </Text>
          ) : null}

          <Text style={[typography.smallStrong, { color: colors.textSecondary, marginTop: spacing.lg, marginBottom: 6 }]}>
            Satélite de origem <Text style={{ color: colors.textMuted }}>(opcional)</Text>
          </Text>
          <View style={styles.chips}>
            {satellites.map((sat) => (
              <Chip
                key={sat.id}
                label={sat.name}
                icon="planet-outline"
                active={satelliteId === sat.id}
                onPress={() => setSatelliteId((prev) => (prev === sat.id ? null : sat.id))}
              />
            ))}
          </View>

          <View style={{ marginTop: spacing.lg }}>
            <FormField
              label="Observações"
              value={notes}
              onChangeText={setNotes}
              placeholder="Contexto, referências de campo, etc."
              multiline
            />
          </View>

          <Pressable
            onPress={handleSubmit}
            disabled={submitting}
            style={[styles.submit, { backgroundColor: colors.primary, opacity: submitting ? 0.7 : 1 }]}
          >
            <Ionicons name="cloud-upload-outline" size={18} color={colors.textInverse} />
            <Text style={[typography.bodyStrong, { color: colors.textInverse }]}>
              {submitting ? 'Enviando…' : 'Registrar incidente'}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  submit: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    marginTop: spacing.xl,
  },
});
