// Paleta de cores sólidas (sem gradientes)
export const colors = {
  primary: '#1F6FEB',
  primaryDark: '#1A5CC4',
  background: '#F5F6F8',
  surface: '#FFFFFF',
  text: '#111827',
  textMuted: '#6B7280',
  border: '#E5E7EB',
  danger: '#DC2626',
  success: '#16A34A',
  warning: '#F59E0B',
  chip: '#EEF2F7',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const radius = {
  sm: 6,
  md: 10,
  lg: 14,
};

export function formatPrice(value) {
  const n = Number(value) || 0;
  return (
    n.toLocaleString('pt-PT', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + ' Kz'
  );
}
