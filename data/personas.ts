import type { Persona, PersonaId } from '@/types';

export const personas: Persona[] = [
  {
    id: 'prefeito',
    label: 'Prefeito(a)',
    role: 'Gestão Municipal',
    icon: 'business',
    focusSource: 'LANDFILL',
    description:
      'Acompanhe as emissões dos aterros do seu município e transforme o passivo ambiental em receita com biogás.',
    greeting: 'Bem-vindo(a), gestor(a)',
    tagline: 'Aterros sob controle',
  },
  {
    id: 'pecuarista',
    label: 'Pecuarista',
    role: 'Produção Rural',
    icon: 'leaf',
    focusSource: 'AGRICULTURE',
    description:
      'Monitore as emissões entéricas do rebanho e acesse linhas de crédito do Plano ABC+ para reduzir e lucrar.',
    greeting: 'Bem-vindo(a), produtor(a)',
    tagline: 'Rebanho de baixo carbono',
  },
  {
    id: 'refinaria',
    label: 'Refinaria',
    role: 'Óleo & Gás',
    icon: 'flame',
    focusSource: 'OIL_GAS',
    description:
      'Localize vazamentos com precisão pelo protocolo LDAR e recupere o gás que hoje vira prejuízo e multa.',
    greeting: 'Bem-vindo(a), gerente',
    tagline: 'Rumo a zero vazamentos',
  },
  {
    id: 'governo',
    label: 'Governo / Auditor',
    role: 'Fiscalização Independente',
    icon: 'shield-checkmark',
    focusSource: 'UNKNOWN',
    description:
      'Tenha uma visão independente e em tempo quase real das emissões de metano em todo o território nacional.',
    greeting: 'Bem-vindo(a), auditor(a)',
    tagline: 'Fiscalização independente',
  },
];

export function getPersona(id?: PersonaId | string | null): Persona {
  return personas.find((p) => p.id === id) ?? personas[3];
}
