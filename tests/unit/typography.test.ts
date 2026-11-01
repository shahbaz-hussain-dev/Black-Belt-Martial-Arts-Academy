import { colors, spacing } from '@/config/theme.config';

describe('Typography System', () => {
  test('typography configuration is exported', () => {
    expect(colors).toBeDefined();
    expect(spacing).toBeDefined();
  });

  test('primary colors are defined', () => {
    expect(colors.black).toBe('#000000');
    expect(colors.gold).toBe('#D4AF37');
    expect(colors.white).toBe('#FFFFFF');
  });

  test('typography colors are correctly configured', () => {
    expect(colors.darkGray).toBe('#1A1A1A');
    expect(colors.mediumGray).toBe('#4A4A4A');
    expect(colors.lightGray).toBe('#F5F5F5');
  });

  test('new South Asian warmth colors exist', () => {
    expect((colors as any).warmCream).toBe('#F5E6D3');
    expect((colors as any).deepNavy).toBe('#1A3A52');
  });

  test('spacing system has correct base values', () => {
    expect(spacing.md).toBe('16px');
    expect(spacing.lg).toBe('24px');
    expect(spacing.xl).toBe('32px');
  });
});
