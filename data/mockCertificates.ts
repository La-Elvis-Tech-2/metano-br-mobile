import type { Certificate } from '@/types';

/**
 * Camada 4 (verificação) — mockada no app.
 * Certificados de redução verificada após a reverificação satelital (90 dias).
 */
export const mockCertificates: Certificate[] = [
  {
    id: 'cert-01',
    code: 'MBR-2026-0001',
    incidentId: 'mock-inc-01',
    title: 'Captação de biogás — Aterro de Caieiras',
    region: 'Caieiras, SP',
    sourceCategory: 'LANDFILL',
    tco2eAvoided: 17_420,
    carbonCreditValue: 1_220_000,
    status: 'VERIFIED',
    reverificationDate: '2026-05-28T00:00:00Z',
    issuedAt: '2026-06-01T00:00:00Z',
  },
  {
    id: 'cert-02',
    code: 'MBR-2026-0002',
    incidentId: 'mock-inc-02',
    title: 'LDAR — Plataforma Bacia de Campos',
    region: 'Bacia de Campos, RJ',
    sourceCategory: 'OIL_GAS',
    tco2eAvoided: 23_100,
    carbonCreditValue: 1_610_000,
    status: 'VERIFIED',
    reverificationDate: '2026-05-30T00:00:00Z',
    issuedAt: '2026-06-03T00:00:00Z',
  },
  {
    id: 'cert-03',
    code: 'MBR-2026-0003',
    incidentId: 'mock-inc-10',
    title: 'Dieta de baixo carbono — Confinamento GO',
    region: 'Goiânia, GO',
    sourceCategory: 'AGRICULTURE',
    tco2eAvoided: 8_650,
    carbonCreditValue: 605_000,
    status: 'VERIFIED',
    reverificationDate: '2026-05-20T00:00:00Z',
    issuedAt: '2026-05-24T00:00:00Z',
  },
  {
    id: 'cert-04',
    code: 'MBR-2026-0004',
    incidentId: 'mock-inc-08',
    title: 'Captação de biogás — Aterro de Salvador',
    region: 'Salvador, BA',
    sourceCategory: 'LANDFILL',
    tco2eAvoided: 9_980,
    carbonCreditValue: 698_000,
    status: 'PENDING',
    reverificationDate: '2026-08-15T00:00:00Z',
    issuedAt: '2026-05-18T00:00:00Z',
  },
  {
    id: 'cert-05',
    code: 'MBR-2026-0005',
    incidentId: 'mock-inc-09',
    title: 'Recuperação de gás — Pré-sal Bacia de Santos',
    region: 'Bacia de Santos, SP',
    sourceCategory: 'OIL_GAS',
    tco2eAvoided: 21_300,
    carbonCreditValue: 1_490_000,
    status: 'PENDING',
    reverificationDate: '2026-09-02T00:00:00Z',
    issuedAt: '2026-06-04T00:00:00Z',
  },
];

export function getCertificateForIncident(incidentId: string): Certificate | undefined {
  return mockCertificates.find((c) => c.incidentId === incidentId);
}

export function getTotalTco2eAvoided(): number {
  return mockCertificates
    .filter((c) => c.status === 'VERIFIED')
    .reduce((sum, c) => sum + c.tco2eAvoided, 0);
}
