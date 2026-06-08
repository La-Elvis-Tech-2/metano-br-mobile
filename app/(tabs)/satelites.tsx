import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { FormField } from '@/components/FormField';
import { ModeIndicator } from '@/components/ModeIndicator';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useData } from '@/contexts/DataContext';
import { useTheme } from '@/contexts/ThemeContext';
import { registerSatellite, toggleSatelliteStatus } from '@/services/satelliteService';
import { radius, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { formatDate } from '@/utils/formatters';
import type { NewSatelliteForm, Satellite, ValidationErrors } from '@/types';
import { validateSatellite } from '@/utils/validators';

export default function SatelitesScreen() {
  const { colors } = useTheme();
  const { satellites, refreshing, refresh } = useData();

  const [list, setList] = useState<Satellite[]>(satellites);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [mlModel, setMlModel] = useState('');
  const [version, setVersion] = useState('');
  const [errors, setErrors] = useState<ValidationErrors<NewSatelliteForm>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setList(satellites);
  }, [satellites]);

  function toggle(sat: Satellite) {
    setList((prev) =>
      prev.map((s) =>
        s.id === sat.id ? { ...s, active: !s.active, status: !s.active ? 'ACTIVE' : 'INACTIVE' } : s,
      ),
    );
    toggleSatelliteStatus(sat.id).catch(() => undefined);
  }

  function resetForm() {
    setName('');
    setMlModel('');
    setVersion('');
    setErrors({});
  }

  async function handleRegister() {
    const form: NewSatelliteForm = { name, mlModel, mlModelVersion: version };
    const validation = validateSatellite(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    try {
      const created = await registerSatellite(form);
      setList((prev) => [created, ...prev]);
      setModalOpen(false);
      resetForm();
      Alert.alert('Satélite registrado', `${created.name} foi adicionado à constelação.`);
    } catch {
      const local: Satellite = {
        id: `local-sat-${Date.now()}`,
        name: form.name.trim(),
        mlModel: form.mlModel.trim(),
        mlModelVersion: form.mlModelVersion.trim(),
        active: true,
        status: 'ACTIVE',
        createdAt: new Date().toISOString(),
      };
      setList((prev) => [local, ...prev]);
      setModalOpen(false);
      resetForm();
      Alert.alert('Salvo em modo offline', 'Backend indisponível. O satélite foi adicionado apenas neste dispositivo.');
    } finally {
      setSubmitting(false);
    }
  }

  const activeCount = list.filter((s) => s.active).length;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenHeader
        title="Satélites"
        subtitle="Constelação de monitoramento"
        right={<ModeIndicator compact />}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />
        }
      >
        <View style={[styles.summary, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.summaryItem}>
            <Text style={[typography.h2, { color: colors.text }]}>{list.length}</Text>
            <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
              Registrados
            </Text>
          </View>
          <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
          <View style={styles.summaryItem}>
            <Text style={[typography.h2, { color: colors.success }]}>{activeCount}</Text>
            <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
              Ativos
            </Text>
          </View>
          <Pressable
            onPress={() => setModalOpen(true)}
            style={[styles.addButton, { backgroundColor: colors.primary }]}
          >
            <Ionicons name="add" size={18} color={colors.textInverse} />
            <Text style={[typography.smallStrong, { color: colors.textInverse }]}>Registrar</Text>
          </Pressable>
        </View>

        {list.length === 0 ? (
          <EmptyState
            icon="planet-outline"
            title="Nenhum satélite"
            message="Registre o primeiro satélite da constelação."
            actionLabel="Registrar satélite"
            onAction={() => setModalOpen(true)}
          />
        ) : (
          list.map((sat) => (
            <Card key={sat.id} style={styles.satCard}>
              <View style={[styles.satIcon, { backgroundColor: sat.active ? colors.primarySoft : colors.backgroundAlt }]}>
                <Ionicons name="planet" size={22} color={sat.active ? colors.primary : colors.textMuted} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[typography.bodyStrong, { color: colors.text }]}>{sat.name}</Text>
                <Text style={[typography.small, { color: colors.textSecondary }]}>
                  {sat.mlModel} · v{sat.mlModelVersion}
                </Text>
                <View style={styles.statusRow}>
                  <View
                    style={[
                      styles.statusDot,
                      { backgroundColor: sat.active ? colors.success : colors.textMuted },
                    ]}
                  />
                  <Text style={[typography.caption, { color: sat.active ? colors.success : colors.textMuted, fontWeight: '400', letterSpacing: 0 }]}>
                    {sat.active ? 'Ativo' : 'Inativo'}
                    {sat.createdAt ? ` · desde ${formatDate(sat.createdAt)}` : ''}
                  </Text>
                </View>
              </View>
              <Switch
                value={!!sat.active}
                onValueChange={() => toggle(sat)}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </Card>
          ))
        )}
      </ScrollView>

      <Modal visible={modalOpen} animationType="slide" transparent onRequestClose={() => setModalOpen(false)}>
        <View style={[styles.modalOverlay, { backgroundColor: colors.overlay }]}>
          <View style={[styles.modalCard, { backgroundColor: colors.background, borderColor: colors.border }]}>
            <View style={styles.modalHeader}>
              <Text style={[typography.h2, { color: colors.text }]}>Registrar satélite</Text>
              <Pressable onPress={() => setModalOpen(false)} hitSlop={10}>
                <Ionicons name="close" size={24} color={colors.textMuted} />
              </Pressable>
            </View>
            <Text style={[typography.small, { color: colors.textSecondary, marginBottom: spacing.lg }]}>
              Adicione um sensor orbital e seu modelo de detecção de metano.
            </Text>

            <FormField
              label="Nome do satélite"
              value={name}
              onChangeText={setName}
              error={errors.name}
              placeholder="Ex.: MetanoSat-BR 2"
              required
            />
            <FormField
              label="Modelo de IA"
              value={mlModel}
              onChangeText={setMlModel}
              error={errors.mlModel}
              placeholder="Ex.: PlumeNet"
              required
            />
            <FormField
              label="Versão do modelo"
              value={version}
              onChangeText={setVersion}
              error={errors.mlModelVersion}
              placeholder="Ex.: 1.0.0"
              required
            />

            <Pressable
              onPress={handleRegister}
              disabled={submitting}
              style={[styles.modalSubmit, { backgroundColor: colors.primary, opacity: submitting ? 0.7 : 1 }]}
            >
              <Text style={[typography.bodyStrong, { color: colors.textInverse }]}>
                {submitting ? 'Registrando…' : 'Registrar'}
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryDivider: {
    width: StyleSheet.hairlineWidth,
    height: 36,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginLeft: 'auto',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
  },
  satCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  satIcon: {
    width: 46,
    height: 46,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalCard: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  modalSubmit: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    marginTop: spacing.md,
  },
});
