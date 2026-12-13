import { useWindowDimensions } from 'react-native';

// Pontos de quebra: telemóvel < 640 <= tablet < 1024 <= computador
export const BREAKPOINTS = { tablet: 640, desktop: 1024, wide: 1280 };

export function useResponsive() {
  const { width, height } = useWindowDimensions();
  const isDesktop = width >= BREAKPOINTS.desktop;
  const isTablet = width >= BREAKPOINTS.tablet && !isDesktop;
  const isMobile = width < BREAKPOINTS.tablet;

  const gridColumns =
    width >= BREAKPOINTS.wide ? 5 : isDesktop ? 4 : isTablet ? 3 : 2;

  return {
    width,
    height,
    isMobile,
    isTablet,
    isDesktop,
    isWide: !isMobile, // tablet ou computador
    gridColumns,
    gutter: isMobile ? 16 : 24,
    contentMaxWidth: 1200,
    formMaxWidth: 640,
  };
}
