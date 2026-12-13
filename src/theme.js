// ---------------------------------------------------------------------------
// Paleta centralizada - cores sólidas (sem gradientes, sem brilho), base emerald.
//
// Nomes principais:
//   primary / accent1   emerald (cor de destaque)
//   danger  / accent2   vermelho (favoritos, erros, remover)
//   background          fundo do ecrã
//   surface / cardBg    fundo de cards, cabeçalhos e modais
//   text, textMuted     texto principal e secundário (textDim = textMuted)
// ---------------------------------------------------------------------------

function build(base) {
  return {
    // nomes alternativos, para os componentes poderem usar qualquer um
    accent1: base.primary,
    accent2: base.danger,
    accent1Soft: base.primarySoft,
    accent2Soft: base.dangerSoft,
    textDim: base.textMuted,
    cardBg: base.surface,
    inputBg: base.surface,
    modalBg: base.surface,
    bg0: base.background,
    ...base,
  };
}

export const palettes = {
  light: build({
    isDark: false,
    primary: '#059669',
    primaryPressed: '#047857',
    primarySoft: '#D1FAE5',
    onPrimary: '#FFFFFF',
    background: '#F4F7F6',
    surface: '#FFFFFF',
    chip: '#EDF2F0',
    text: '#111827',
    textMuted: '#6B7280',
    border: '#E2E8E5',
    danger: '#DC2626',
    dangerSoft: '#FEE2E2',
    success: '#059669',
    successSoft: '#D1FAE5',
    warning: '#D97706',
    warningSoft: '#FEF3C7',
    info: '#0F766E',
    infoSoft: '#CCFBF1',
    overlay: 'rgba(0, 0, 0, 0.45)',
  }),
  dark: build({
    isDark: true,
    primary: '#10B981',
    primaryPressed: '#059669',
    primarySoft: '#064E3B',
    onPrimary: '#03140D',
    background: '#0B1110',
    surface: '#131B19',
    chip: '#1C2724',
    text: '#F1F5F4',
    textMuted: '#9CA3AF',
    border: '#253330',
    danger: '#F87171',
    dangerSoft: '#3B1414',
    success: '#34D399',
    successSoft: '#064E3B',
    warning: '#FBBF24',
    warningSoft: '#3A2A06',
    info: '#2DD4BF',
    infoSoft: '#0F3B36',
    overlay: 'rgba(0, 0, 0, 0.65)',
  }),
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
};

// Moeda: Metical moçambicano (MZN)
function groupDigits(intStr, sep) {
  return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}

export function formatMZN(value, lang = 'pt') {
  const n = Number(value) || 0;
  const [int, dec] = Math.abs(n).toFixed(2).split('.');
  const sign = n < 0 ? '-' : '';
  if (lang === 'en') return `${sign}MZN ${groupDigits(int, ',')}.${dec}`;
  return `${sign}${groupDigits(int, '.')},${dec} MZN`;
}

const MONTHS = {
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

export function formatDate(iso, lang = 'pt') {
  if (!iso) return '';
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  const month = (MONTHS[lang] || MONTHS.pt)[m - 1];
  return lang === 'en' ? `${month} ${d}, ${y}` : `${d} ${month} ${y}`;
}
