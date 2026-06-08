import { api, asArray, ServiceResult } from './api';
import { mockSatellites } from '@/data/mockIncidents';
import type { NewSatelliteForm, Satellite } from '@/types';

function normalizeSatellite(raw: any): Satellite {
  const active =
    typeof raw?.active === 'boolean'
      ? raw.active
      : typeof raw?.status === 'string'
        ? raw.status.toUpperCase() === 'ACTIVE'
        : Boolean(raw?.status);
  return {
    ...raw,
    id: String(raw?.id),
    name: raw?.name ?? '—',
    mlModel: raw?.mlModel ?? '—',
    mlModelVersion: raw?.mlModelVersion ?? '—',
    active,
    status: active ? 'ACTIVE' : 'INACTIVE',
  };
}

export async function fetchSatellites(): Promise<ServiceResult<Satellite[]>> {
  try {
    const data = await api.get<unknown>('/satellite/list');
    return { data: asArray<any>(data).map(normalizeSatellite), demo: false };
  } catch {
    return { data: mockSatellites, demo: true };
  }
}

/** Lança erro em caso de falha de rede. */
export async function registerSatellite(form: NewSatelliteForm): Promise<Satellite> {
  const data = await api.post<any>('/satellite/register', {
    name: form.name.trim(),
    mlModel: form.mlModel.trim(),
    mlModelVersion: form.mlModelVersion.trim(),
  });
  return normalizeSatellite(data ?? form);
}

export async function toggleSatelliteStatus(id: string): Promise<void> {
  await api.post(`/satellite/status/${id}`);
}
