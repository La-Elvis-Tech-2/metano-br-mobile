/** Locale-safe (pt-BR) formatters implemented manually so they work on Hermes. */

function groupThousands(intDigits: string): string {
  return intDigits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatNumber(value: number, decimals = 0): string {
  if (value == null || !isFinite(value)) return '—';
  const fixed = Math.abs(value).toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const grouped = groupThousands(intPart);
  const sign = value < 0 ? '-' : '';
  return decPart ? `${sign}${grouped},${decPart}` : `${sign}${grouped}`;
}

export function formatCurrency(value: number): string {
  if (value == null || !isFinite(value)) return '—';
  const decimals = Math.abs(value) >= 1000 || value % 1 === 0 ? 0 : 2;
  return `R$ ${formatNumber(value, decimals)}`;
}

/** Compact currency for KPIs: R$ 4,2 mi / R$ 850 mil. */
export function formatCurrencyCompact(value: number): string {
  if (value == null || !isFinite(value)) return '—';
  if (Math.abs(value) >= 1_000_000) return `R$ ${formatNumber(value / 1_000_000, 1)} mi`;
  if (Math.abs(value) >= 1_000) return `R$ ${formatNumber(value / 1_000, 0)} mil`;
  return `R$ ${formatNumber(value, 0)}`;
}

export function formatPpb(value: number): string {
  return `${formatNumber(Math.round(value))} ppb`;
}

export function formatEmission(value: number): string {
  return `${formatNumber(value, 1)} kg/h`;
}

export function formatTco2e(value: number): string {
  return `${formatNumber(value, 0)} tCO₂e`;
}

export function formatPercent(value: number, decimals = 0): string {
  return `${formatNumber(value, decimals)}%`;
}

export function formatConfidence(value: number): string {
  if (value == null || !isFinite(value)) return '—';
  return `${Math.round(value * 100)}%`;
}

export function formatCoord(lat: number, lng: number): string {
  if (!isFinite(lat) || !isFinite(lng)) return '—';
  const ns = lat >= 0 ? 'N' : 'S';
  const ew = lng >= 0 ? 'L' : 'O';
  return `${Math.abs(lat).toFixed(4)}° ${ns}, ${Math.abs(lng).toFixed(4)}° ${ew}`;
}

const MONTHS_PT = [
  'jan', 'fev', 'mar', 'abr', 'mai', 'jun',
  'jul', 'ago', 'set', 'out', 'nov', 'dez',
];

function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function formatDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';
  return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}`;
}

export function formatDateLong(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';
  return `${d.getDate()} de ${MONTHS_PT[d.getMonth()]}. de ${d.getFullYear()}`;
}

export function formatDateTime(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';
  return `${formatDate(iso)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

export function formatRelative(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';
  const diffMs = Date.now() - d.getTime();
  const min = Math.round(diffMs / 60000);
  if (min < 1) return 'agora';
  if (min < 60) return `há ${min} min`;
  const hours = Math.round(min / 60);
  if (hours < 24) return `há ${hours} h`;
  const days = Math.round(hours / 24);
  if (days < 30) return `há ${days} d`;
  return formatDate(iso);
}

export function formatPayback(months: number): string {
  if (months == null || !isFinite(months) || months <= 0) return '—';
  if (months < 1) return '< 1 mês';
  if (months < 12) return `${Math.round(months)} meses`;
  const years = months / 12;
  return years % 1 === 0
    ? `${years} ano${years > 1 ? 's' : ''}`
    : `${formatNumber(years, 1)} anos`;
}
