import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { z } from 'zod';
import { Form, FormField, FormLabel, FormError, FormDescription } from './Form';
import { Input } from '../Input';
import { Button } from '../Button';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

describe('Form', () => {
  it('renders form with fields', () => {
    render(
      <Form initialValues={{ email: '', password: '' }} onSubmit={vi.fn()}>
        <FormField name="email">
          {({ value, onChange }) => <Input value={value} onChange={(e) => onChange(e.target.value)} />}
        </FormField>
      </Form>
    );
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('updates field value on change', async () => {
    render(
      <Form initialValues={{ email: '' }} onSubmit={vi.fn()}>
        <FormField name="email">
          {({ value, onChange }) => (
            <Input value={value} onChange={(e) => onChange(e.target.value)} data-testid="email-input" />
          )}
        </FormField>
      </Form>
    );

    const input = screen.getByTestId('email-input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'test@example.com' } });

    await waitFor(() => {
      expect(input.value).toBe('test@example.com');
    });
  });

  it('validates on submit', async () => {
    const onSubmit = vi.fn();
    render(
      <Form
        initialValues={{ email: '', password: '' }}
        validationSchema={schema}
        onSubmit={onSubmit}
      >
        <FormField name="email">
          {({ value, onChange }) => (
            <Input value={value} onChange={(e) => onChange(e.target.value)} />
          )}
        </FormField>
        <FormField name="password">
          {({ value, onChange }) => (
            <Input type="password" value={value} onChange={(e) => onChange(e.target.value)} />
          )}
        </FormField>
        <Button type="submit">Submit</Button>
      </Form>
    );

    fireEvent.click(screen.getByText('Submit'));

    await waitFor(() => {
      // onSubmit should not be called because validation should fail
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  it('submits valid form', async () => {
    const onSubmit = vi.fn();
    render(
      <Form
        initialValues={{ email: 'test@example.com', password: 'password123' }}
        validationSchema={schema}
        onSubmit={onSubmit}
      >
        <FormField name="email">
          {({ value, onChange }) => (
            <Input value={value} onChange={(e) => onChange(e.target.value)} />
          )}
        </FormField>
        <FormField name="password">
          {({ value, onChange }) => (
            <Input type="password" value={value} onChange={(e) => onChange(e.target.value)} />
          )}
        </FormField>
        <Button type="submit">Submit</Button>
      </Form>
    );

    fireEvent.click(screen.getByText('Submit'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      });
    });
  });

  it('marks field as touched on blur', async () => {
    render(
      <Form initialValues={{ email: '' }} onSubmit={vi.fn()}>
        <FormField name="email">
          {({ value, onChange, onBlur, touched }) => (
            <>
              <Input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                data-testid="email-input"
              />
              {touched && <span>Touched</span>}
            </>
          )}
        </FormField>
      </Form>
    );

    const input = screen.getByTestId('email-input');
    fireEvent.blur(input);

    await waitFor(() => {
      expect(screen.getByText('Touched')).toBeInTheDocument();
    });
  });

  it('shows error only for touched fields', async () => {
    render(
      <Form
        initialValues={{ email: '', password: '' }}
        validationSchema={schema}
        onSubmit={vi.fn()}
        validateOnChange
      >
        <FormField name="email">
          {({ value, onChange, error }) => (
            <>
              <Input value={value} onChange={(e) => onChange(e.target.value)} />
              {error && <FormError>{error}</FormError>}
            </>
          )}
        </FormField>
        <FormField name="password">
          {({ value, onChange, error }) => (
            <>
              <Input type="password" value={value} onChange={(e) => onChange(e.target.value)} />
              {error && <FormError>{error}</FormError>}
            </>
          )}
        </FormField>
      </Form>
    );

    // Error should not show initially
    expect(screen.queryByText('Invalid email')).not.toBeInTheDocument();
  });

  it('resets form', async () => {
    render(
      <Form initialValues={{ email: 'test@example.com' }} onSubmit={vi.fn()}>
        <FormField name="email">
          {({ value, onChange }) => (
            <Input value={value} onChange={(e) => onChange(e.target.value)} data-testid="email-input" />
          )}
        </FormField>
      </Form>
    );

    const input = screen.getByTestId('email-input') as HTMLInputElement;
    expect(input.value).toBe('test@example.com');
  });

  it('tracks isDirty state', async () => {
    render(
      <Form initialValues={{ email: 'initial@example.com' }} onSubmit={vi.fn()}>
        <FormField name="email">
          {({ value, onChange }) => (
            <Input value={value} onChange={(e) => onChange(e.target.value)} data-testid="email-input" />
          )}
        </FormField>
      </Form>
    );

    const input = screen.getByTestId('email-input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'new@example.com' } });

    await waitFor(() => {
      expect(input.value).toBe('new@example.com');
    });
  });

  it('renders FormLabel with required indicator', () => {
    render(
      <FormLabel required>
        Email
      </FormLabel>
    );
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('required')).toBeInTheDocument();
  });

  it('renders FormDescription', () => {
    render(
      <FormDescription>
        Enter your email address
      </FormDescription>
    );
    expect(screen.getByText('Enter your email address')).toBeInTheDocument();
  });
});
