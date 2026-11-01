import { colors } from '@/config/theme.config';

/**
 * Helper to calculate WCAG contrast ratio
 * Formula: (L1 + 0.05) / (L2 + 0.05) where L = relative luminance
 */
const getRelativeLuminance = (hex: string): number => {
  const rgb = parseInt(hex.slice(1), 16);
  const r = ((rgb >> 16) & 255) / 255;
  const g = ((rgb >> 8) & 255) / 255;
  const b = (rgb & 255) / 255;

  const [rs, gs, bs] = [r, g, b].map((c) => {
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

const getContrastRatio = (hex1: string, hex2: string): number => {
  const l1 = getRelativeLuminance(hex1);
  const l2 = getRelativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
};

describe('Color Palette', () => {
  describe('South Asian Warmth Colors Added', () => {
    test('warmCream color is exported', () => {
      expect((colors as any).warmCream).toBeDefined();
      expect((colors as any).warmCream).toBe('#F5E6D3');
    });

    test('burntOrange color is exported', () => {
      expect((colors as any).burntOrange).toBeDefined();
      expect((colors as any).burntOrange).toBe('#D97706');
    });

    test('deepNavy color is exported', () => {
      expect((colors as any).deepNavy).toBeDefined();
      expect((colors as any).deepNavy).toBe('#1A3A52');
    });

    test('sageGreen color is exported', () => {
      expect((colors as any).sageGreen).toBeDefined();
      expect((colors as any).sageGreen).toBe('#6B8E6F');
    });
  });

  describe('WCAG AA Compliance', () => {
    test('gold on black meets WCAG AA (4.5:1)', () => {
      const ratio = getContrastRatio(colors.gold, colors.black);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    });

    test('white text on black meets WCAG AA (4.5:1)', () => {
      const ratio = getContrastRatio(colors.white, colors.black);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    });

    test('black text on light gray meets WCAG AA (4.5:1)', () => {
      const ratio = getContrastRatio(colors.black, colors.lightGray);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    });
  });
});
