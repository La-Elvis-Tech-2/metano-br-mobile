import type {
  NewIncidentForm,
  NewSatelliteForm,
  ValidationErrors,
} from '@/types';

/** Accepts comma or dot decimals; returns NaN when not parseable. */
export function toNumber(raw: string): number {
  if (raw == null) return NaN;
  const normalized = String(raw).trim().replace(',', '.');
  if (normalized === '') return NaN;
  return Number(normalized);
}

export function isBlank(value: string | undefined | null): boolean {
  return value == null || String(value).trim() === '';
}

export function validateNewIncident(form: NewIncidentForm): ValidationErrors<NewIncidentForm> {
  const errors: ValidationErrors<NewIncidentForm> = {};

  const lat = toNumber(form.latitude);
  if (isBlank(form.latitude)) errors.latitude = 'Informe a latitude.';
  else if (isNaN(lat)) errors.latitude = 'Latitude inválida.';
  else if (lat < -90 || lat > 90) errors.latitude = 'Latitude deve estar entre -90 e 90.';

  const lng = toNumber(form.longitude);
  if (isBlank(form.longitude)) errors.longitude = 'Informe a longitude.';
  else if (isNaN(lng)) errors.longitude = 'Longitude inválida.';
  else if (lng < -180 || lng > 180) errors.longitude = 'Longitude deve estar entre -180 e 180.';

  const ppb = toNumber(form.ch4ConcentrationPpb);
  if (isBlank(form.ch4ConcentrationPpb)) errors.ch4ConcentrationPpb = 'Informe a concentração.';
  else if (isNaN(ppb)) errors.ch4ConcentrationPpb = 'Valor inválido.';
  else if (ppb <= 0) errors.ch4ConcentrationPpb = 'Concentração deve ser maior que 0.';

  const rate = toNumber(form.emissionRateKgH);
  if (isBlank(form.emissionRateKgH)) errors.emissionRateKgH = 'Informe a taxa de emissão.';
  else if (isNaN(rate)) errors.emissionRateKgH = 'Valor inválido.';
  else if (rate < 0) errors.emissionRateKgH = 'Taxa não pode ser negativa.';

  const conf = toNumber(form.confidenceScore);
  if (isBlank(form.confidenceScore)) errors.confidenceScore = 'Informe o score de confiança.';
  else if (isNaN(conf)) errors.confidenceScore = 'Valor inválido.';
  else if (conf < 0 || conf > 1) errors.confidenceScore = 'Confiança deve estar entre 0 e 1.';

  if (isBlank(form.sourceCategory)) errors.sourceCategory = 'Selecione a fonte.';

  return errors;
}

export function validateSatellite(form: NewSatelliteForm): ValidationErrors<NewSatelliteForm> {
  const errors: ValidationErrors<NewSatelliteForm> = {};
  if (isBlank(form.name)) errors.name = 'Informe o nome do satélite.';
  if (isBlank(form.mlModel)) errors.mlModel = 'Informe o modelo de IA.';
  if (isBlank(form.mlModelVersion)) errors.mlModelVersion = 'Informe a versão do modelo.';
  return errors;
}

export function hasErrors<T>(errors: ValidationErrors<T>): boolean {
  return Object.keys(errors).length > 0;
}
