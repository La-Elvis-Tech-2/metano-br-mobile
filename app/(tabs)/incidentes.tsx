import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Chip } from '@/components/Chip';
import { EmptyState } from '@/components/EmptyState';
import { IncidentCard } from '@/components/IncidentCard';
import { ModeIndicator } from '@/components/ModeIndicator';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useData } from '@/contexts/DataContext';
import { useTheme } from '@/contexts/ThemeContext';
import { sourceCategories, sourceMeta } from '@/theme/colors';
import { radius, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import type { Incident, SourceCategory } from '@/types';

type SortKey = 'recent' | 'severity' | 'concentration';

const SORTS: { key: SortKey; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'recent', label: 'Recentes', icon: 'time-outline' },
  { key: 'severity', label: 'Severidade', icon: 'alert-outline' },
  { key: 'concentration', label: 'Concentração', icon: 'pulse-outline' },
];

export default function IncidentesScreen() {
  const { colors } = useTheme();
  const { incidents, refreshing, refresh } = useData();
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [source, setSource] = useState<SourceCategory | 'ALL'>('ALL');
  const [sort, setSort] = useState<SortKey>('recent');

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = incidents.filter((i) => {
      if (source !== 'ALL' && i.sourceCategory !== source) return false;
      if (!q) return true;
      const haystack = `${i.region ?? ''} ${i.notes ?? ''} ${i.incidentType?.name ?? ''}`.toLowerCase();
      return haystack.includes(q);
    });

    list = [...list].sort((a, b) => {
      if (sort === 'severity') {
        return (b.incidentType?.severity ?? 0) - (a.incidentType?.severity ?? 0);
      }
      if (sort === 'concentration') {
        return b.ch4ConcentrationPpb - a.ch4ConcentrationPpb;
      }
      return new Date(b.detectedAt ?? 0).getTime() - new Date(a.detectedAt ?? 0).getTime();
    });
    return list;
  }, [incidents, query, source, sort]);

  function renderHeader() {
    return (
      <View style={styles.controls}>
        <View style={[styles.search, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="search" size={16} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar por região, fonte ou nota…"
            placeholderTextColor={colors.textMuted}
            style={[styles.searchInput, { color: colors.text }]}
          />
          {query ? (
            <Pressable onPress={() => setQuery('')} hitSlop={10}>
              <Ionicons name="close-circle" size={16} color={colors.textMuted} />
            </Pressable>
          ) : null}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {(['ALL', ...sourceCategories] as (SourceCategory | 'ALL')[]).map((item) => (
            <Chip
              key={item}
              label={item === 'ALL' ? 'Todos' : sourceMeta[item].short}
              active={source === item}
              color={item === 'ALL' ? colors.primary : sourceMeta[item].color}
              icon={item === 'ALL' ? 'apps' : (sourceMeta[item].icon as keyof typeof Ionicons.glyphMap)}
              onPress={() => setSource(item)}
            />
          ))}
        </ScrollView>

        <Text style={[typography.caption, { color: colors.textMuted, fontWeight: '400', letterSpacing: 0}]}>
          {data.length} {data.length === 1 ? 'incidente' : 'incidentes'}
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenHeader title="Incidentes" subtitle="Plumas detectadas por satélite" right={<ModeIndicator compact />} />

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }: { item: Incident }) => (
          <IncidentCard incident={item} onPress={() => router.push(`/incidente/${item.id}`)} />
        )}
        ListHeaderComponent={renderHeader}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />
        }
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title="Nenhum incidente encontrado"
            message="Ajuste os filtros ou registre uma nova detecção."
            actionLabel="Registrar incidente"
            onAction={() => router.push('/novo-incidente')}
          />
        }
      />

      <Pressable
        onPress={() => router.push('/novo-incidente')}
        style={[styles.fab, { backgroundColor: colors.primary, shadowColor: colors.shadow }]}
      >
        <Ionicons name="add" size={28} color={colors.textInverse} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl * 2,
  },
  controls: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    height: 44,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  chipRow: {
    gap: spacing.sm,
    paddingRight: spacing.lg,
  },
  sortRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.xl,
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
});
