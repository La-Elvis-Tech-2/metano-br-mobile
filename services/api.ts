import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Base URL do backend (API REST, prefixo /api/v1).
 *
 * Para executar no dispositivo físico via Expo Go, utilize o IP da máquina que
 * hospeda o backend na MESMA rede Wi-Fi — não utilize "localhost", pois no
 * aparelho ele resolve para o próprio dispositivo. Ex.: http://192.168.0.10:8080/api/v1
 *
 * Quando o backend está indisponível, os serviços recorrem automaticamente aos
 * dados de demonstração (ver incidentService e satelliteService).
 */
export const DEFAULT_BASE_URL = 'http://192.168.0.10:8080/api/v1';
const BASE_URL_STORAGE_KEY = '@metanobr/baseUrl';
const REQUEST_TIMEOUT_MS = 8000;

let baseUrl = DEFAULT_BASE_URL;

/** Carrega uma base URL previamente persistida (executado na inicialização do app). */
export async function loadBaseUrl(): Promise<string> {
  try {
    const stored = await AsyncStorage.getItem(BASE_URL_STORAGE_KEY);
    if (stored) baseUrl = stored;
  } catch {
    // mantém o default
  }
  return baseUrl;
}

export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  timeout?: number;
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), options.timeout ?? REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${baseUrl}${path}`, {
      method: options.method ?? 'GET',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: options.body != null ? JSON.stringify(options.body) : undefined,
    });

    if (!response.ok) {
      let detail = '';
      try {
        detail = await response.text();
      } catch {
        // ignora
      }
      throw new ApiError(`HTTP ${response.status} ${detail}`.trim(), response.status);
    }

    if (response.status === 204) return undefined as T;
    const text = await response.text();
    return (text ? JSON.parse(text) : undefined) as T;
  } finally {
    clearTimeout(timeoutId);
  }
}

export const api = {
  get: <T>(path: string) => request<T>(path, { method: 'GET' }),
  post: <T>(path: string, body?: unknown) => request<T>(path, { method: 'POST', body }),
  patch: <T>(path: string, body?: unknown) => request<T>(path, { method: 'PATCH', body }),
  put: <T>(path: string, body?: unknown) => request<T>(path, { method: 'PUT', body }),
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
};

/** Resultado de serviço que pode vir do backend (demo:false) ou do mock (demo:true). */
export interface ServiceResult<T> {
  data: T;
  demo: boolean;
}

export function asArray<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;
    if (Array.isArray(obj.content)) return obj.content as T[];
    if (Array.isArray(obj.data)) return obj.data as T[];
  }
  return [];
}
