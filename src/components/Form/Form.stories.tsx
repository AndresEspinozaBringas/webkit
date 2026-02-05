import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { z } from 'zod';
import { Form, FormField, FormLabel, FormControl, FormError, FormDescription } from './Form';
import { Input } from '../Input';
import { Button } from '../Button';
import { Alert, AlertDescription } from '../Alert';

const meta = {
  title: 'Components/Form',
  component: Form,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const Default: Story = {
  render: () => {
    const [submitted, setSubmitted] = useState(false);

    return (
      <div style={{ maxWidth: '400px' }}>
        {submitted && (
          <Alert style={{ marginBottom: '1rem' }}>
            <AlertDescription>Form submitted successfully!</AlertDescription>
          </Alert>
        )}
        <Form
          initialValues={{ email: '', password: '', confirmPassword: '' }}
          validationSchema={schema}
          onSubmit={(values) => {
            console.log('Form submitted:', values);
            setSubmitted(true);
          }}
        >
          <FormField name="email">
            {({ value, onChange, onBlur, error, touched }) => (
              <FormControl error={error}>
                <FormLabel required>Email</FormLabel>
                <Input
                  type="email"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  onBlur={onBlur}
                  placeholder="Enter your email"
                />
                {touched && error && <FormError>{error}</FormError>}
                <FormDescription>We'll never share your email</FormDescription>
              </FormControl>
            )}
          </FormField>

          <FormField name="password">
            {({ value, onChange, onBlur, error, touched }) => (
              <FormControl error={error}>
                <FormLabel required>Password</FormLabel>
                <Input
                  type="password"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  onBlur={onBlur}
                  placeholder="Enter your password"
                />
                {touched && error && <FormError>{error}</FormError>}
                <FormDescription>At least 8 characters</FormDescription>
              </FormControl>
            )}
          </FormField>

          <FormField name="confirmPassword">
            {({ value, onChange, onBlur, error, touched }) => (
              <FormControl error={error}>
                <FormLabel required>Confirm Password</FormLabel>
                <Input
                  type="password"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  onBlur={onBlur}
                  placeholder="Confirm your password"
                />
                {touched && error && <FormError>{error}</FormError>}
              </FormControl>
            )}
          </FormField>

          <Button type="submit" style={{ width: '100%' }}>
            Sign Up
          </Button>
        </Form>
      </div>
    );
  },
};

export const WithValidation: Story = {
  render: () => {
    const [submitted, setSubmitted] = useState(false);

    return (
      <div style={{ maxWidth: '400px' }}>
        {submitted && (
          <Alert style={{ marginBottom: '1rem' }}>
            <AlertDescription>Form submitted successfully!</AlertDescription>
          </Alert>
        )}
        <Form
          initialValues={{ email: '', password: '' }}
          validationSchema={schema}
          onSubmit={(values) => {
            console.log('Form submitted:', values);
            setSubmitted(true);
          }}
          validateOnChange
          validateOnBlur
        >
          <FormField name="email">
            {({ value, onChange, onBlur, error, touched }) => (
              <FormControl error={error}>
                <FormLabel required>Email</FormLabel>
                <Input
                  type="email"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  onBlur={onBlur}
                  placeholder="Enter your email"
                />
                {touched && error && <FormError>{error}</FormError>}
              </FormControl>
            )}
          </FormField>

          <FormField name="password">
            {({ value, onChange, onBlur, error, touched }) => (
              <FormControl error={error}>
                <FormLabel required>Password</FormLabel>
                <Input
                  type="password"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  onBlur={onBlur}
                  placeholder="Enter your password"
                />
                {touched && error && <FormError>{error}</FormError>}
              </FormControl>
            )}
          </FormField>

          <Button type="submit" style={{ width: '100%' }}>
            Submit
          </Button>
        </Form>
      </div>
    );
  },
};

export const SimpleForm: Story = {
  render: () => {
    const [submitted, setSubmitted] = useState(false);

    return (
      <div style={{ maxWidth: '400px' }}>
        {submitted && (
          <Alert style={{ marginBottom: '1rem' }}>
            <AlertDescription>Form submitted successfully!</AlertDescription>
          </Alert>
        )}
        <Form
          initialValues={{ name: '', email: '' }}
          onSubmit={(values) => {
            console.log('Form submitted:', values);
            setSubmitted(true);
          }}
        >
          <FormField name="name">
            {({ value, onChange }) => (
              <FormControl>
                <FormLabel>Name</FormLabel>
                <Input
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  placeholder="Enter your name"
                />
              </FormControl>
            )}
          </FormField>

          <FormField name="email">
            {({ value, onChange }) => (
              <FormControl>
                <FormLabel>Email</FormLabel>
                <Input
                  type="email"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  placeholder="Enter your email"
                />
              </FormControl>
            )}
          </FormField>

          <Button type="submit" style={{ width: '100%' }}>
            Submit
          </Button>
        </Form>
      </div>
    );
  },
};

export const ControlledForm: Story = {
  render: () => {
    const [values, setValues] = useState({ email: '', message: '' });

    return (
      <div style={{ maxWidth: '400px' }}>
        <Form
          initialValues={values}
          onSubmit={(formValues) => {
            console.log('Form submitted:', formValues);
            setValues(formValues);
          }}
        >
          <FormField name="email">
            {({ value, onChange }) => (
              <FormControl>
                <FormLabel>Email</FormLabel>
                <Input
                  type="email"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  placeholder="Enter your email"
                />
              </FormControl>
            )}
          </FormField>

          <FormField name="message">
            {({ value, onChange }) => (
              <FormControl>
                <FormLabel>Message</FormLabel>
                <textarea
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  placeholder="Enter your message"
                  style={{
                    padding: '0.5rem',
                    borderRadius: '0.375rem',
                    border: '1px solid var(--color-border)',
                    fontFamily: 'inherit',
                    minHeight: '100px',
                  }}
                />
              </FormControl>
            )}
          </FormField>

          <Button type="submit" style={{ width: '100%' }}>
            Send
          </Button>
        </Form>

        <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: '0.375rem' }}>
          <p style={{ margin: '0 0 0.5rem 0', fontWeight: 'bold' }}>Current Values:</p>
          <pre style={{ margin: 0, fontSize: '0.875rem' }}>
            {JSON.stringify(values, null, 2)}
          </pre>
        </div>
      </div>
    );
  },
};
