import { render, screen } from '@testing-library/react';
import ProgramsOverview from '@/components/sections/ProgramsOverview';

jest.mock('framer-motion', () => ({
  motion: { div: ({ children, className }: any) => <div className={className}>{children}</div> },
}));

describe('ProgramsOverview Component', () => {
  test('renders section with heading', () => {
    render(<ProgramsOverview />);
    const heading = screen.queryByRole('heading', { level: 2 });
    expect(heading || screen.getByText(/program/i)).toBeInTheDocument();
  });

  test('section has proper padding', () => {
    render(<ProgramsOverview />);
    const section = document.querySelector('section');
    expect(section).toHaveClass('py-20');
  });

  test('renders with proper structure', () => {
    const { container } = render(<ProgramsOverview />);
    expect(container.querySelector('section')).toBeInTheDocument();
  });
});
