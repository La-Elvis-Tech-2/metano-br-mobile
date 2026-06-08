import type { Incident, IncidentType, Satellite } from '@/types';

export const mockIncidentTypes: IncidentType[] = [
  { id: 1, name: 'Vazamento de Gás Natural', description: 'Emissão pontual de alta intensidade em infraestrutura de O&G.', severity: 5 },
  { id: 2, name: 'Emissão de Aterro Sanitário', description: 'Decomposição anaeróbia de resíduos sólidos urbanos.', severity: 3 },
  { id: 3, name: 'Fermentação Entérica', description: 'Emissão difusa de metano por rebanho bovino.', severity: 2 },
  { id: 4, name: 'Cultivo de Arroz Irrigado', description: 'Solos alagados em rizicultura por inundação.', severity: 2 },
  { id: 5, name: 'Mineração de Carvão (CMM)', description: 'Liberação de metano de camadas de carvão.', severity: 4 },
  { id: 6, name: 'Emissão Urbana Difusa', description: 'Saneamento, redes de gás e resíduos urbanos.', severity: 1 },
  { id: 7, name: 'Pluma Não Caracterizada', description: 'Pluma detectada sem fonte cruzada confirmada.', severity: 3 },
];

export const mockSatellites: Satellite[] = [
  { id: 'sat-5p-tropomi-0001', name: 'Sentinel-5P TROPOMI', mlModel: 'PlumeNet', mlModelVersion: '2.3.1', status: 'ACTIVE', active: true, createdAt: '2025-11-02T09:00:00Z' },
  { id: 'sat-metanobr-0002', name: 'MetanoSat-BR 1', mlModel: 'CH4-Detect', mlModelVersion: '1.0.4', status: 'ACTIVE', active: true, createdAt: '2026-01-18T12:00:00Z' },
  { id: 'sat-ghgsat-0003', name: 'GHGSat-Demo', mlModel: 'PointSource', mlModelVersion: '0.9.0', status: 'INACTIVE', active: false, createdAt: '2026-02-25T16:30:00Z' },
];

const SAT_TROPOMI = { id: mockSatellites[0].id, name: mockSatellites[0].name };
const SAT_BR1 = { id: mockSatellites[1].id, name: mockSatellites[1].name };

export const mockIncidents: Incident[] = [
  {
    id: 'mock-inc-01', latitude: -23.366, longitude: -46.74, ch4ConcentrationPpb: 2180, emissionRateKgH: 142.5,
    incidentType: mockIncidentTypes[1], sourceCategory: 'LANDFILL', satellite: SAT_TROPOMI, confidenceScore: 0.94,
    notes: 'Pluma sobre o maior aterro da Região Metropolitana de SP.', region: 'Caieiras, SP', detectedAt: '2026-05-29T13:20:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-02', latitude: -22.31, longitude: -40.05, ch4ConcentrationPpb: 2410, emissionRateKgH: 388.0,
    incidentType: mockIncidentTypes[0], sourceCategory: 'OIL_GAS', satellite: SAT_TROPOMI, confidenceScore: 0.97,
    notes: 'Detecção offshore próxima a plataforma na Bacia de Campos.', region: 'Bacia de Campos, RJ', detectedAt: '2026-06-02T10:05:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-03', latitude: -16.45, longitude: -56.62, ch4ConcentrationPpb: 1965, emissionRateKgH: 61.2,
    incidentType: mockIncidentTypes[2], sourceCategory: 'AGRICULTURE', satellite: SAT_BR1, confidenceScore: 0.81,
    notes: 'Emissão entérica difusa sobre área de pecuária extensiva.', region: 'Poconé, MT', detectedAt: '2026-05-12T11:40:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-04', latitude: -23.879, longitude: -46.42, ch4ConcentrationPpb: 2240, emissionRateKgH: 205.7,
    incidentType: mockIncidentTypes[0], sourceCategory: 'OIL_GAS', satellite: SAT_TROPOMI, confidenceScore: 0.9,
    notes: 'Polo industrial; pluma sobre área de refino.', region: 'Cubatão, SP', detectedAt: '2026-05-21T09:15:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-05', latitude: -6.07, longitude: -50.16, ch4ConcentrationPpb: 2050, emissionRateKgH: 96.4,
    incidentType: mockIncidentTypes[4], sourceCategory: 'COAL_MINE', satellite: SAT_BR1, confidenceScore: 0.76,
    notes: 'Possível liberação de metano de mina a céu aberto.', region: 'Parauapebas, PA', detectedAt: '2026-04-30T14:55:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-06', latitude: -30.03, longitude: -52.12, ch4ConcentrationPpb: 1990, emissionRateKgH: 54.8,
    incidentType: mockIncidentTypes[3], sourceCategory: 'AGRICULTURE', satellite: SAT_BR1, confidenceScore: 0.79,
    notes: 'Rizicultura por inundação em planície costeira.', region: 'Pelotas, RS', detectedAt: '2026-04-08T12:10:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-07', latitude: -3.07, longitude: -60.02, ch4ConcentrationPpb: 1942, emissionRateKgH: 33.1,
    incidentType: mockIncidentTypes[5], sourceCategory: 'URBAN', satellite: SAT_TROPOMI, confidenceScore: 0.68,
    notes: 'Emissão urbana difusa associada a saneamento.', region: 'Manaus, AM', detectedAt: '2026-03-28T08:25:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-08', latitude: -12.93, longitude: -38.45, ch4ConcentrationPpb: 2120, emissionRateKgH: 118.9,
    incidentType: mockIncidentTypes[1], sourceCategory: 'LANDFILL', satellite: SAT_BR1, confidenceScore: 0.88,
    notes: 'Aterro metropolitano com captação parcial de biogás.', region: 'Salvador, BA', detectedAt: '2026-05-17T15:30:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-09', latitude: -25.41, longitude: -44.9, ch4ConcentrationPpb: 2360, emissionRateKgH: 301.5,
    incidentType: mockIncidentTypes[0], sourceCategory: 'OIL_GAS', satellite: SAT_TROPOMI, confidenceScore: 0.95,
    notes: 'Detecção no pré-sal da Bacia de Santos.', region: 'Bacia de Santos, SP', detectedAt: '2026-06-04T07:50:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-10', latitude: -16.68, longitude: -49.25, ch4ConcentrationPpb: 1978, emissionRateKgH: 70.3,
    incidentType: mockIncidentTypes[2], sourceCategory: 'AGRICULTURE', satellite: SAT_BR1, confidenceScore: 0.83,
    notes: 'Confinamento bovino de grande porte.', region: 'Goiânia, GO', detectedAt: '2026-05-06T10:45:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-11', latitude: -19.92, longitude: -43.94, ch4ConcentrationPpb: 2095, emissionRateKgH: 109.2,
    incidentType: mockIncidentTypes[1], sourceCategory: 'LANDFILL', satellite: SAT_TROPOMI, confidenceScore: 0.86,
    notes: 'Antiga central de tratamento de resíduos.', region: 'Belo Horizonte, MG', detectedAt: '2026-04-19T13:05:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-12', latitude: -31.55, longitude: -53.67, ch4ConcentrationPpb: 2030, emissionRateKgH: 88.7,
    incidentType: mockIncidentTypes[4], sourceCategory: 'COAL_MINE', satellite: SAT_BR1, confidenceScore: 0.74,
    notes: 'Complexo carbonífero; metano de camada de carvão.', region: 'Candiota, RS', detectedAt: '2026-03-22T16:40:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-13', latitude: -15.79, longitude: -47.88, ch4ConcentrationPpb: 1925, emissionRateKgH: 27.6,
    incidentType: mockIncidentTypes[6], sourceCategory: 'UNKNOWN', satellite: SAT_TROPOMI, confidenceScore: 0.62,
    notes: 'Pluma detectada sem cruzamento de base confirmado.', region: 'Brasília, DF', detectedAt: '2026-03-15T09:35:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-14', latitude: -20.44, longitude: -54.65, ch4ConcentrationPpb: 1958, emissionRateKgH: 49.9,
    incidentType: mockIncidentTypes[2], sourceCategory: 'AGRICULTURE', satellite: SAT_BR1, confidenceScore: 0.8,
    notes: 'Pecuária de corte em larga escala.', region: 'Campo Grande, MS', detectedAt: '2026-05-25T11:20:00Z', status: 'OPEN',
  },
  {
    id: 'mock-inc-15', latitude: -8.05, longitude: -34.93, ch4ConcentrationPpb: 2065, emissionRateKgH: 101.4,
    incidentType: mockIncidentTypes[1], sourceCategory: 'LANDFILL', satellite: SAT_TROPOMI, confidenceScore: 0.85,
    notes: 'Aterro com queima incompleta de biogás.', region: 'Recife, PE', detectedAt: '2026-06-01T14:10:00Z', status: 'OPEN',
  },
];
