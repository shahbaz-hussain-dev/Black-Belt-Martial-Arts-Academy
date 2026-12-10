import { render, screen } from '@testing-library/react';
import Button from '@/components/ui/Button';

describe('Button Component', () => {
  test('primary variant has gold background and black text', () => {
    render(<Button variant="primary">Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });

    expect(button).toHaveClass('bg-primary-gold');
    expect(button).toHaveClass('text-primary-black');
  });

  test('primary button has 48px height (h-12)', () => {
    render(<Button variant="primary">Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });

    expect(button).toHaveClass('h-12');
  });

  test('button has sharp corners (no rounding)', () => {
    render(<Button variant="primary">Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });

    expect(button).toHaveClass('rounded-none');
  });

  test('secondary variant has black background and gold border', () => {
    render(<Button variant="secondary">Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });

    expect(button).toHaveClass('bg-primary-black');
    expect(button).toHaveClass('border-primary-gold');
  });

  test('button text is semibold', () => {
    render(<Button variant="primary">Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });

    expect(button).toHaveClass('font-semibold');
  });

  test('button is disabled when disabled prop is true', () => {
    render(<Button disabled>Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });

    expect(button).toBeDisabled();
  });

  test('button renders children correctly', () => {
    render(<Button>Test Text</Button>);
    expect(screen.getByText('Test Text')).toBeInTheDocument();
  });
});
