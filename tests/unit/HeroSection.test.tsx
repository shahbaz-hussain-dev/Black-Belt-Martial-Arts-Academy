import { render, screen } from '@testing-library/react';
import HeroSection from '@/components/sections/HeroSection';

// Mock child components
jest.mock('@/components/3d/HeroBackground', () => {
  return function MockHeroBackground() {
    return <div data-testid="hero-background">Background</div>;
  };
});

jest.mock('@/components/forms/FreeTrialButton', () => {
  return function MockFreeTrialButton() {
    return <button>Book Your Free Trial</button>;
  };
});

jest.mock('@/components/common/AnimatedHeadline', () => {
  return function MockAnimatedHeadline({ text }: any) {
    return <h1>{text}</h1>;
  };
});

// Mock Framer Motion to avoid IntersectionObserver issues in tests
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, className, style, ...props }: any) => (
      <div className={className} style={style} {...props}>
        {children}
      </div>
    ),
    line: ({ ...props }: any) => <line {...props} />,
    circle: ({ ...props }: any) => <circle {...props} />,
  },
}));

describe('HeroSection Component', () => {
  test('hero section renders headline', () => {
    render(<HeroSection />);
    expect(screen.getByText(/Transform Through Discipline/i)).toBeInTheDocument();
  });

  test('hero section has full height on desktop', () => {
    render(<HeroSection />);
    const section = screen.getByText(/Transform Through Discipline/i).closest('section');
    expect(section).toHaveClass('h-screen');
    expect(section).toHaveClass('md:min-h-screen');
  });

  test('hero section has CTA button', () => {
    render(<HeroSection />);
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
  });

  test('hero section has subheadline with gold text', () => {
    render(<HeroSection />);
    expect(screen.getByText(/Taekwondo training for all ages/i)).toBeInTheDocument();
  });

  test('hero section has dark overlay', () => {
    render(<HeroSection />);
    const section = screen.getByText(/Transform Through Discipline/i).closest('section');
    const overlay = section?.querySelector('.bg-black');
    expect(overlay).toBeInTheDocument();
  });
});
