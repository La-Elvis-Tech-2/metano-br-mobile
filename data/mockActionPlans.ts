import type { ActionPlan, SourceCategory } from '@/types';

/**
 * Camada 3 (prescritiva) — mockada no app.
 * Para cada categoria de fonte, um estudo de viabilidade automático.
 */
export const mockActionPlans: Record<SourceCategory, ActionPlan> = {
  LANDFILL: {
    sourceCategory: 'LANDFILL',
    title: 'Captação de biogás + motogerador',
    summary:
      'Instalar drenos verticais de captação no maciço de resíduos e queimar/aproveitar o biogás em motogerador, transformando o metano em energia elétrica.',
    estimatedCost: 4_000_000,
    expectedReductionPct: 65,
    expectedReductionTco2e: 18_000,
    paybackMonths: 11,
    steps: [
      'Mapear o maciço e dimensionar a malha de drenos de captação.',
      'Instalar sistema de coleta, flare de segurança e tratamento do gás.',
      'Implantar motogerador e conectar à rede (ou autoconsumo).',
      'Registrar projeto para geração de créditos de carbono.',
    ],
    suppliers: [
      { name: 'BioEnergia Resíduos', region: 'Sudeste', specialty: 'Captação e queima de biogás' },
      { name: 'GreenGás Engenharia', region: 'Nacional', specialty: 'Motogeradores a biogás' },
    ],
    creditLine: 'Fundo Clima (BNDES) — Resíduos Sólidos',
    scientificSource: 'IPCC AR6 WG3 (2022), Cap. 11 — Waste',
  },
  AGRICULTURE: {
    sourceCategory: 'AGRICULTURE',
    title: 'Aditivos de dieta + manejo do rebanho',
    summary:
      'Adotar aditivos alimentares (ex.: 3-NOP, óleos essenciais) e melhorar a dieta e o manejo para reduzir a fermentação entérica, principal fonte de metano do rebanho.',
    estimatedCost: 850_000,
    expectedReductionPct: 45,
    expectedReductionTco2e: 9_200,
    paybackMonths: 18,
    steps: [
      'Diagnóstico nutricional do rebanho e da pastagem.',
      'Introduzir aditivos redutores de metano entérico na dieta.',
      'Recuperar pastagens degradadas e integrar lavoura-pecuária.',
      'Monitorar ganho de peso e emissões por reverificação satelital.',
    ],
    suppliers: [
      { name: 'NutriRumen', region: 'Centro-Oeste', specialty: 'Aditivos para bovinos' },
      { name: 'PastoVivo Consultoria', region: 'Nacional', specialty: 'Manejo e recuperação de pastagem' },
    ],
    creditLine: 'Plano ABC+ (BNDES) — Agricultura de Baixo Carbono',
    scientificSource: 'Embrapa — Protocolo de manejo de dieta bovina (2021)',
  },
  OIL_GAS: {
    sourceCategory: 'OIL_GAS',
    title: 'Protocolo LDAR + recuperação de gás',
    summary:
      'Aplicar LDAR (Leak Detection and Repair) para localizar a falha exata, reparar o vazamento e recuperar o gás — que deixa de ser perda e multa para virar receita.',
    estimatedCost: 1_200_000,
    expectedReductionPct: 80,
    expectedReductionTco2e: 24_000,
    paybackMonths: 6,
    steps: [
      'Inspeção dirigida ao ponto indicado pelo satélite (câmera OGI / sensores).',
      'Reparo da conexão, válvula ou flange com vazamento.',
      'Recuperação e reinjeção do gás na linha de produção.',
      'Adesão ao reporte OGMP 2.0 e reverificação em 90 dias.',
    ],
    suppliers: [
      { name: 'LDAR Brasil', region: 'Sudeste', specialty: 'Detecção óptica de vazamentos' },
      { name: 'FlowSeal Serviços', region: 'Nacional', specialty: 'Reparo e recuperação de gás' },
    ],
    creditLine: 'Resolução ANP nº 891/2022 + financiamento próprio',
    scientificSource: 'OGMP 2.0 (UNEP) e IPCC AR6 WG3 — Energy Systems',
  },
  COAL_MINE: {
    sourceCategory: 'COAL_MINE',
    title: 'Drenagem e aproveitamento de CMM',
    summary:
      'Captar o metano de camada de carvão (Coal Mine Methane) por drenagem e usá-lo para geração de energia ou flare, reduzindo a liberação direta para a atmosfera.',
    estimatedCost: 3_500_000,
    expectedReductionPct: 55,
    expectedReductionTco2e: 15_000,
    paybackMonths: 24,
    steps: [
      'Furos de drenagem e dimensionamento do sistema de captação.',
      'Tratamento e controle de concentração do gás de mina.',
      'Geração de energia in loco ou flare de alta eficiência.',
      'Verificação satelital e contabilização de redução.',
    ],
    suppliers: [
      { name: 'MinaLimpa Energia', region: 'Sul', specialty: 'Drenagem de metano de mina' },
      { name: 'CarbTech', region: 'Nacional', specialty: 'Aproveitamento energético de CMM' },
    ],
    creditLine: 'Fundo Clima (BNDES) — Energias Renováveis',
    scientificSource: 'IEA — Coal Mine Methane Abatement (2023)',
  },
  URBAN: {
    sourceCategory: 'URBAN',
    title: 'Saneamento e captação de redes',
    summary:
      'Modernizar estações de tratamento de esgoto e a gestão de resíduos urbanos, com captação de biogás em digestores anaeróbios e redução de perdas em redes de gás.',
    estimatedCost: 2_000_000,
    expectedReductionPct: 35,
    expectedReductionTco2e: 6_000,
    paybackMonths: 30,
    steps: [
      'Diagnóstico das fontes urbanas (ETE, redes, resíduos).',
      'Captação de biogás em digestores anaeróbios.',
      'Detecção e reparo de perdas na rede de distribuição de gás.',
      'Educação ambiental e monitoramento contínuo.',
    ],
    suppliers: [
      { name: 'UrbanSan', region: 'Nacional', specialty: 'Tratamento de efluentes' },
      { name: 'EcoRede', region: 'Sudeste', specialty: 'Detecção de perdas em redes' },
    ],
    creditLine: 'Novo PAC Saneamento + financiamento SNIS',
    scientificSource: 'IPCC AR6 WG3 — Wastewater Treatment',
  },
  UNKNOWN: {
    sourceCategory: 'UNKNOWN',
    title: 'Investigação de campo e caracterização',
    summary:
      'Pluma detectada sem cruzamento confirmado de bases. O plano prioriza a verificação em campo para caracterizar a fonte antes de prescrever a ação corretiva.',
    estimatedCost: 120_000,
    expectedReductionPct: 0,
    expectedReductionTco2e: 0,
    paybackMonths: 0,
    steps: [
      'Cruzar a pluma com MapBiomas, CAR, ANP, SNIS, CNES e IBGE.',
      'Inspeção de campo com sensores móveis no ponto indicado.',
      'Classificar a fonte e reclassificar o incidente.',
      'Acionar o plano prescritivo correspondente à fonte confirmada.',
    ],
    suppliers: [
      { name: 'MetanoBR Campo', region: 'Nacional', specialty: 'Verificação e ground-truth' },
    ],
    creditLine: '—',
    scientificSource: 'MetanoBR — Protocolo de verificação de fonte',
  },
};

export function getActionPlan(source: SourceCategory): ActionPlan {
  return mockActionPlans[source] ?? mockActionPlans.UNKNOWN;
}
