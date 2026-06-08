export type SourceCategory =
  | 'OIL_GAS'
  | 'COAL_MINE'
  | 'LANDFILL'
  | 'AGRICULTURE'
  | 'URBAN'
  | 'UNKNOWN';

export type PersonaId = 'prefeito' | 'pecuarista' | 'refinaria' | 'governo';

export interface IncidentType {
  id: number;
  name: string;
  description?: string;
  severity: number; // 1..5
}

export interface Satellite {
  id: string;
  name: string;
  mlModel: string;
  mlModelVersion: string;
  /** Backend may return ACTIVE/INACTIVE or a boolean — both are normalized. */
  status?: string;
  active?: boolean;
  createdAt?: string;
}

export interface Incident {
  id: string;
  latitude: number;
  longitude: number;
  ch4ConcentrationPpb: number;
  emissionRateKgH: number;
  incidentType?: IncidentType | null;
  sourceCategory: SourceCategory;
  satellite?: Partial<Satellite> | null;
  confidenceScore: number; // 0..1
  rawPayload?: Record<string, unknown> | null;
  notes?: string;
  isFalsePositive?: boolean;
  status?: string;
  detectedAt?: string;
  createdAt?: string;
  /** Derived label for UI (mock data only). */
  region?: string;
}

export interface ActionPlanSupplier {
  name: string;
  region: string;
  specialty: string;
}

export interface ActionPlan {
  sourceCategory: SourceCategory;
  title: string;
  summary: string;
  estimatedCost: number; // R$
  expectedReductionPct: number; // %
  expectedReductionTco2e: number; // tCO2e / ano
  paybackMonths: number;
  steps: string[];
  suppliers: ActionPlanSupplier[];
  creditLine: string;
  scientificSource: string;
}

export type CertificateStatus = 'VERIFIED' | 'PENDING';

export interface Certificate {
  id: string;
  code: string;
  incidentId: string;
  title: string;
  region: string;
  sourceCategory: SourceCategory;
  tco2eAvoided: number;
  carbonCreditValue: number; // R$
  status: CertificateStatus;
  reverificationDate: string;
  issuedAt: string;
}

export interface Persona {
  id: PersonaId;
  label: string;
  role: string;
  icon: string; // Ionicons glyph
  description: string;
  focusSource: SourceCategory;
  greeting: string;
  tagline: string;
}

export interface UserProfile {
  name: string;
  organization: string;
}

/** Raw string form of the new-incident form (text inputs). */
export interface NewIncidentForm {
  latitude: string;
  longitude: string;
  ch4ConcentrationPpb: string;
  emissionRateKgH: string;
  sourceCategory: SourceCategory;
  confidenceScore: string;
  notes: string;
}

export interface NewSatelliteForm {
  name: string;
  mlModel: string;
  mlModelVersion: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;
