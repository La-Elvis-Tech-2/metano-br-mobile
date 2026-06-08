import { api, asArray, ServiceResult } from './api';
import { mockIncidents } from '@/data/mockIncidents';
import type { Incident, NewIncidentForm, SourceCategory } from '@/types';
import { toNumber } from '@/utils/validators';

const VALID_SOURCES: SourceCategory[] = [
  'OIL_GAS', 'COAL_MINE', 'LANDFILL', 'AGRICULTURE', 'URBAN', 'UNKNOWN',
];

function normalizeIncident(raw: any): Incident {
  const source = String(raw?.sourceCategory ?? 'UNKNOWN').toUpperCase() as SourceCategory;
  return {
    ...raw,
    id: String(raw?.id),
    latitude: Number(raw?.latitude),
    longitude: Number(raw?.longitude),
    ch4ConcentrationPpb: Number(raw?.ch4ConcentrationPpb ?? 0),
    emissionRateKgH: Number(raw?.emissionRateKgH ?? 0),
    confidenceScore: Number(raw?.confidenceScore ?? 0),
    sourceCategory: VALID_SOURCES.includes(source) ? source : 'UNKNOWN',
  };
}

export async function fetchIncidents(): Promise<ServiceResult<Incident[]>> {
  try {
    const data = await api.get<unknown>('/incident/list');
    return { data: asArray<any>(data).map(normalizeIncident), demo: false };
  } catch {
    return { data: mockIncidents, demo: true };
  }
}

export async function fetchIncidentById(id: string): Promise<ServiceResult<Incident | null>> {
  try {
    const data = await api.get<any>(`/incident/search/${id}`);
    return { data: data ? normalizeIncident(data) : null, demo: false };
  } catch {
    const found = mockIncidents.find((i) => i.id === id) ?? null;
    return { data: found, demo: true };
  }
}

export function buildIncidentPayload(form: NewIncidentForm, satelliteId?: string) {
  return {
    latitude: toNumber(form.latitude),
    longitude: toNumber(form.longitude),
    ch4ConcentrationPpb: toNumber(form.ch4ConcentrationPpb),
    emissionRateKgH: toNumber(form.emissionRateKgH),
    incidentType: { id: 1 },
    sourceCategory: form.sourceCategory,
    ...(satelliteId ? { satellite: { id: satelliteId } } : {}),
    confidenceScore: toNumber(form.confidenceScore),
    rawPayload: { source: 'metanobr-mobile' },
    notes: form.notes?.trim() || undefined,
  };
}

/** Lança erro em caso de falha de rede (a tela trata e salva como pendente). */
export async function createIncident(
  form: NewIncidentForm,
  satelliteId?: string,
): Promise<Incident> {
  const payload = buildIncidentPayload(form, satelliteId);
  const data = await api.post<any>('/incident/register', payload);
  return normalizeIncident(data ?? payload);
}

export async function markFalsePositive(id: string): Promise<void> {
  await api.patch(`/incident/${id}`, { isFalsePositive: true });
}

export async function deleteIncident(id: string): Promise<void> {
  await api.delete(`/incident/${id}`);
}
