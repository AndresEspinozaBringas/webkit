import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Autocomplete, AutocompleteOption } from './Autocomplete';

const mockOptions: AutocompleteOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'date', label: 'Date' },
];

describe('Autocomplete', () => {
  it('renders input field', () => {
    render(<Autocomplete options={mockOptions} />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('filters options on input', async () => {
    render(<Autocomplete options={mockOptions} />);
    const input = screen.getByRole('textbox');

    fireEvent.change(input, { target: { value: 'app' } });
    fireEvent.focus(input);

    await waitFor(() => {
      expect(screen.getByText('Apple')).toBeInTheDocument();
    });
  });

  it('selects option on click', async () => {
    const onChange = vi.fn();
    render(<Autocomplete options={mockOptions} onChange={onChange} />);

    const input = screen.getByRole('textbox');
    fireEvent.focus(input);

    await waitFor(() => {
      fireEvent.click(screen.getByText('Apple'));
    });

    expect(onChange).toHaveBeenCalledWith({ value: 'apple', label: 'Apple' });
  });

  it('navigates options with arrow keys', async () => {
    render(<Autocomplete options={mockOptions} />);
    const input = screen.getByRole('textbox');

    fireEvent.focus(input);
    fireEvent.keyDown(input, { key: 'ArrowDown' });

    await waitFor(() => {
      expect(screen.getByText('Apple')).toBeInTheDocument();
    });
  });

  it('selects option with Enter key', async () => {
    const onChange = vi.fn();
    render(<Autocomplete options={mockOptions} onChange={onChange} />);

    const input = screen.getByRole('textbox');
    fireEvent.focus(input);
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'Enter' });

    await waitFor(() => {
      expect(onChange).toHaveBeenCalled();
    });
  });

  it('closes dropdown on Escape', async () => {
    render(<Autocomplete options={mockOptions} />);
    const input = screen.getByRole('textbox');

    fireEvent.focus(input);
    await waitFor(() => {
      expect(screen.getByText('Apple')).toBeInTheDocument();
    });

    fireEvent.keyDown(input, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByText('Apple')).not.toBeInTheDocument();
    });
  });

  it('supports multiple selection', async () => {
    const onChange = vi.fn();
    render(<Autocomplete options={mockOptions} multiple onChange={onChange} />);

    const input = screen.getByRole('textbox');
    fireEvent.focus(input);

    await waitFor(() => {
      fireEvent.click(screen.getByText('Apple'));
    });

    expect(onChange).toHaveBeenCalledWith([{ value: 'apple', label: 'Apple' }]);
  });

  it('clears input with clear button', async () => {
    const onChange = vi.fn();
    render(<Autocomplete options={mockOptions} onChange={onChange} />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'apple' } });

    await waitFor(() => {
      const clearButton = screen.getByLabelText('Clear');
      fireEvent.click(clearButton);
    });

    expect(input.value).toBe('');
  });

  it('supports async search', async () => {
    const onSearch = vi.fn().mockResolvedValue([
      { value: 'async1', label: 'Async Result 1' },
    ]);

    render(<Autocomplete options={mockOptions} onSearch={onSearch} />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'search' } });

    await waitFor(() => {
      expect(onSearch).toHaveBeenCalledWith('search');
    });
  });

  it('shows loading state', async () => {
    render(<Autocomplete options={mockOptions} loading />);

    const input = screen.getByRole('textbox');
    fireEvent.focus(input);

    await waitFor(() => {
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });
  });

  it('shows empty state', async () => {
    render(<Autocomplete options={[]} />);

    const input = screen.getByRole('textbox');
    fireEvent.focus(input);

    await waitFor(() => {
      expect(screen.getByText('No options available')).toBeInTheDocument();
    });
  });

  it('supports freeSolo mode', async () => {
    const onChange = vi.fn();
    render(<Autocomplete options={mockOptions} freeSolo onChange={onChange} />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'custom' } });
    fireEvent.focus(input);

    await waitFor(() => {
      fireEvent.keyDown(input, { key: 'Enter' });
    });

    expect(onChange).toHaveBeenCalledWith({ value: 'custom', label: 'custom' });
  });

  it('disables input when disabled prop is true', () => {
    render(<Autocomplete options={mockOptions} disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('closes dropdown on click outside', async () => {
    render(
      <div>
        <Autocomplete options={mockOptions} />
        <div data-testid="outside">Outside</div>
      </div>
    );

    const input = screen.getByRole('textbox');
    fireEvent.focus(input);

    await waitFor(() => {
      expect(screen.getByText('Apple')).toBeInTheDocument();
    });

    fireEvent.mouseDown(screen.getByTestId('outside'));

    await waitFor(() => {
      expect(screen.queryByText('Apple')).not.toBeInTheDocument();
    });
  });
});
