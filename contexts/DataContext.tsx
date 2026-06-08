import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { loadBaseUrl } from '@/services/api';
import { fetchIncidents } from '@/services/incidentService';
import { fetchSatellites } from '@/services/satelliteService';
import type { Incident, Satellite } from '@/types';

const INCIDENTS_CACHE = '@metanobr/cache/incidents';
const SATELLITES_CACHE = '@metanobr/cache/satellites';
export const PENDING_INCIDENTS_KEY = '@metanobr/pending-incidents';

interface DataContextValue {
  incidents: Incident[];
  satellites: Satellite[];
  loading: boolean;
  refreshing: boolean;
  isDemoMode: boolean;
  lastUpdated: number | null;
  ready: boolean;
  refresh: () => Promise<void>;
  getIncident: (id: string) => Incident | undefined;
  addLocalIncident: (incident: Incident) => void;
  clearCache: () => Promise<void>;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [satellites, setSatellites] = useState<Satellite[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const [incRes, satRes] = await Promise.all([fetchIncidents(), fetchSatellites()]);
      setIncidents(incRes.data);
      setSatellites(satRes.data);
      setIsDemoMode(incRes.demo || satRes.demo);
      setLastUpdated(Date.now());
      AsyncStorage.setItem(INCIDENTS_CACHE, JSON.stringify(incRes.data)).catch(() => undefined);
      AsyncStorage.setItem(SATELLITES_CACHE, JSON.stringify(satRes.data)).catch(() => undefined);
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      await loadBaseUrl();
      try {
        const [ci, cs] = await Promise.all([
          AsyncStorage.getItem(INCIDENTS_CACHE),
          AsyncStorage.getItem(SATELLITES_CACHE),
        ]);
        if (active) {
          if (ci) setIncidents(JSON.parse(ci));
          if (cs) setSatellites(JSON.parse(cs));
        }
      } catch {
        // ignora cache inválido
      }
      if (active) setReady(true);
      await refresh();
    })();
    return () => {
      active = false;
    };
  }, [refresh]);

  const getIncident = useCallback(
    (id: string) => incidents.find((i) => i.id === id),
    [incidents],
  );

  const addLocalIncident = useCallback((incident: Incident) => {
    setIncidents((prev) => [incident, ...prev.filter((i) => i.id !== incident.id)]);
  }, []);

  const clearCache = useCallback(async () => {
    await AsyncStorage.multiRemove([INCIDENTS_CACHE, SATELLITES_CACHE, PENDING_INCIDENTS_KEY]);
    await refresh();
  }, [refresh]);

  const value = useMemo<DataContextValue>(
    () => ({
      incidents,
      satellites,
      loading,
      refreshing,
      isDemoMode,
      lastUpdated,
      ready,
      refresh,
      getIncident,
      addLocalIncident,
      clearCache,
    }),
    [
      incidents,
      satellites,
      loading,
      refreshing,
      isDemoMode,
      lastUpdated,
      ready,
      refresh,
      getIncident,
      addLocalIncident,
      clearCache,
    ],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData deve ser usado dentro de DataProvider');
  return ctx;
}
