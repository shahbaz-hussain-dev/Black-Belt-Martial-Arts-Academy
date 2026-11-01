import { render, screen } from '@testing-library/react';
import { Input, Select, Textarea } from '@/components/ui/Form';

describe('Form Components', () => {
  test('Input has 2px dark gray border', () => {
    render(<Input id="test-input" />);
    const input = screen.getByRole('textbox', { hidden: true });
    expect(input).toHaveClass('border-2');
    expect(input).toHaveClass('border-neutral-mediumGray');
  });

  test('Input has gold border on focus', () => {
    render(<Input id="test-input" />);
    const input = screen.getByRole('textbox', { hidden: true });
    expect(input).toHaveClass('focus:border-primary-gold');
  });

  test('Input has aria-describedby for error messages', () => {
    render(<Input id="email" aria-describedby="email-error" />);
    const input = screen.getByRole('textbox', { hidden: true });
    expect(input).toHaveAttribute('aria-describedby', 'email-error');
  });

  test('Select has 2px border and gold focus', () => {
    render(
      <Select id="belt">
        <option>White</option>
        <option>Black</option>
      </Select>
    );
    const select = screen.getByRole('combobox');
    expect(select).toHaveClass('border-2');
    expect(select).toHaveClass('focus:border-primary-gold');
  });

  test('Textarea has proper styling', () => {
    render(<Textarea id="message" />);
    const textarea = screen.getByRole('textbox', { hidden: true });
    expect(textarea).toHaveClass('border-2');
    expect(textarea).toHaveClass('focus:border-primary-gold');
    expect(textarea).toHaveClass('min-h-[120px]');
  });
});
