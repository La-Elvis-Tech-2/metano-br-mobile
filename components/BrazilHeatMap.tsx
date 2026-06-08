import React, { useMemo } from 'react';
import Svg, { Circle, G, Path } from 'react-native-svg';

import { useTheme } from '@/contexts/ThemeContext';
import { getSeverityMeta } from '@/theme/colors';
import type { Incident } from '@/types';

// Caixa de projeção que envolve o Brasil continental.
const LNG_MIN = -74;
const LNG_MAX = -34;
const LAT_MIN = -34;
const LAT_MAX = 6;
const VB_W = 100;
const VB_H = 108;

function projectX(lng: number): number {
  return ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * VB_W;
}
function projectY(lat: number): number {
  return ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * VB_H;
}

// Silhueta simplificada do Brasil, traçada no sentido horário em [lng, lat].
const BRAZIL_OUTLINE: [number, number][] = [
  // Borda norte (oeste → leste)
  [-69.4, 1.1],
  [-67.1, 2.2],
  [-64.0, 4.1],
  [-62.0, 4.1],
  [-60.2, 5.2], // ponta de Roraima (extremo norte)
  [-60.0, 3.0],
  [-59.5, 1.9],
  [-57.5, 1.7],
  [-55.0, 2.5],
  [-51.5, 4.3], // Oiapoque (Amapá)
  // Costa leste (norte → sul)
  [-50.0, 0.0],
  [-48.5, -1.5], // Belém
  [-44.3, -2.5], // São Luís
  [-41.8, -2.9],
  [-38.5, -3.7], // Fortaleza
  [-37.3, -4.6],
  [-35.2, -5.8], // Natal
  [-34.8, -7.1], // João Pessoa (extremo leste)
  [-35.5, -9.6], // Maceió
  [-37.0, -11.0],
  [-38.5, -13.0], // Salvador
  [-39.0, -16.4],
  [-40.0, -20.3], // Vitória
  [-43.2, -23.0], // Rio de Janeiro
  [-46.3, -23.9], // Santos
  [-48.5, -25.5], // Paranaguá
  [-50.9, -29.0],
  [-52.1, -32.0], // Rio Grande
  [-53.4, -33.7], // Chuí (extremo sul)
  // Fronteira sul e oeste (leste → oeste → norte)
  [-55.6, -30.9],
  [-56.0, -27.5],
  [-54.6, -25.6], // Foz do Iguaçu
  [-57.9, -22.1],
  [-57.7, -19.0],
  [-58.4, -16.3], // Cáceres / Pantanal
  [-60.0, -13.5],
  [-65.3, -9.8], // Rondônia (Guaporé)
  [-70.6, -11.0],
  [-72.9, -9.4], // Serra do Divisor, Acre (extremo oeste)
  [-70.0, -4.2], // Tabatinga
  [-69.9, -1.0],
];

const BRAZIL_PATH =
  BRAZIL_OUTLINE.map(
    ([lng, lat], i) =>
      `${i === 0 ? 'M' : 'L'}${projectX(lng).toFixed(2)} ${projectY(lat).toFixed(2)}`,
  ).join(' ') + ' Z';

interface BrazilHeatMapProps {
  incidents: Incident[];
  height?: number;
}

/** Mapa monocromático do Brasil com os incidentes mais alarmantes destacados em vermelho. */
export function BrazilHeatMap({ incidents, height = 196 }: BrazilHeatMapProps) {
  const { colors, isDark } = useTheme();

  const points = useMemo(
    () =>
      incidents
        .filter((i) => isFinite(i.latitude) && isFinite(i.longitude))
        .map((i) => {
          const level = getSeverityMeta(i.incidentType?.severity ?? 3).level;
          return {
            id: i.id,
            x: projectX(i.longitude),
            y: projectY(i.latitude),
            alarming: level >= 4 && !i.isFalsePositive,
          };
        })
        .filter((p) => p.x >= -6 && p.x <= VB_W + 6 && p.y >= -6 && p.y <= VB_H + 6),
    [incidents],
  );

  const land = isDark ? '#202024' : '#E7E7EA';
  const calm = points.filter((p) => !p.alarming);
  const alarms = points.filter((p) => p.alarming);

  return (
    <Svg
      width="100%"
      height={height}
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <Path
        d={BRAZIL_PATH}
        fill={land}
        stroke={colors.border}
        strokeWidth={0.6}
        strokeLinejoin="round"
      />

      {calm.map((p) => (
        <Circle key={p.id} cx={p.x} cy={p.y} r={1.5} fill={colors.textMuted} opacity={0.5} />
      ))}

      {alarms.map((p) => (
        <G key={p.id}>
          <Circle cx={p.x} cy={p.y} r={6.2} fill={colors.danger} opacity={0.16} />
          <Circle cx={p.x} cy={p.y} r={3.4} fill={colors.danger} opacity={0.34} />
          <Circle cx={p.x} cy={p.y} r={1.9} fill={colors.danger} />
        </G>
      ))}
    </Svg>
  );
}
