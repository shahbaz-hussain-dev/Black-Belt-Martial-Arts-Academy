import { render, screen } from '@testing-library/react';
import Card from '@/components/ui/Card';

describe('Card Component', () => {
  test('card has gold top border', () => {
    render(<Card title="Test" description="Test desc" />);
    const card = screen.getByRole('article');

    expect(card).toHaveClass('border-t-2');
    expect(card).toHaveClass('border-primary-gold');
  });

  test('card has 12px rounded corners', () => {
    render(<Card title="Test" description="Test desc" />);
    const card = screen.getByRole('article');

    expect(card).toHaveClass('rounded-lg');
  });

  test('card has 32px padding', () => {
    render(<Card title="Test" description="Test desc" />);
    const card = screen.getByRole('article');

    expect(card).toHaveClass('p-8');
  });

  test('card has white background', () => {
    render(<Card title="Test" description="Test desc" />);
    const card = screen.getByRole('article');

    expect(card).toHaveClass('bg-white');
  });

  test('card has shadow on hover', () => {
    render(<Card title="Test" description="Test desc" />);
    const card = screen.getByRole('article');

    expect(card).toHaveClass('hover:shadow-lg');
  });

  test('card renders title and description', () => {
    render(<Card title="Test Title" description="Test Description" />);

    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  test('card renders children when provided', () => {
    render(
      <Card title="Test" description="Test desc">
        <button>Test Button</button>
      </Card>
    );

    expect(screen.getByRole('button', { name: /test button/i })).toBeInTheDocument();
  });
});
