import { render, screen } from '@testing-library/react';
import Header from '@/components/layout/Header';

// Mock usePathname to control the active route
jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('Header Component', () => {
  test('header has black background', () => {
    render(<Header />);
    const header = screen.getByRole('banner') || document.querySelector('header');
    expect(header).toHaveClass('bg-primary-black');
  });

  test('header has sticky positioning', () => {
    render(<Header />);
    const header = document.querySelector('header');
    expect(header).toHaveClass('sticky');
  });

  test('header text is white', () => {
    render(<Header />);
    const header = document.querySelector('header');
    expect(header).toHaveClass('text-white');
  });

  test('mobile menu button exists', () => {
    render(<Header />);
    const menuButton = screen.getByRole('button');
    expect(menuButton).toBeInTheDocument();
    expect(menuButton).toHaveAttribute('aria-label');
  });
});
