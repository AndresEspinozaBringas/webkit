import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Autocomplete, AutocompleteOption } from './Autocomplete';

const meta = {
  title: 'Components/Autocomplete',
  component: Autocomplete,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Autocomplete>;

export default meta;
type Story = StoryObj<typeof meta>;

const fruitOptions: AutocompleteOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'date', label: 'Date' },
  { value: 'elderberry', label: 'Elderberry' },
  { value: 'fig', label: 'Fig' },
  { value: 'grape', label: 'Grape' },
  { value: 'honeydew', label: 'Honeydew' },
];

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();

    return (
      <div style={{ width: '300px' }}>
        <Autocomplete
          options={fruitOptions}
          value={value}
          onChange={setValue}
          placeholder="Select a fruit..."
        />
        {value && <p style={{ marginTop: '1rem' }}>Selected: {value.label}</p>}
      </div>
    );
  },
};

export const MultipleSelection: Story = {
  render: () => {
    const [values, setValues] = useState<AutocompleteOption[]>([]);

    return (
      <div style={{ width: '300px' }}>
        <Autocomplete
          options={fruitOptions}
          value={values}
          onChange={setValues}
          multiple
          placeholder="Select multiple fruits..."
        />
        {values.length > 0 && (
          <p style={{ marginTop: '1rem' }}>
            Selected: {values.map((v) => v.label).join(', ')}
          </p>
        )}
      </div>
    );
  },
};

export const WithAsyncSearch: Story = {
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();
    const [loading, setLoading] = useState(false);

    const handleSearch = async (query: string) => {
      setLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      setLoading(false);

      return fruitOptions.filter((opt) =>
        opt.label.toLowerCase().includes(query.toLowerCase())
      );
    };

    return (
      <div style={{ width: '300px' }}>
        <Autocomplete
          options={fruitOptions}
          value={value}
          onChange={setValue}
          onSearch={handleSearch}
          loading={loading}
          placeholder="Search fruits..."
        />
        {value && <p style={{ marginTop: '1rem' }}>Selected: {value.label}</p>}
      </div>
    );
  },
};

export const FreeSolo: Story = {
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();

    return (
      <div style={{ width: '300px' }}>
        <Autocomplete
          options={fruitOptions}
          value={value}
          onChange={setValue}
          freeSolo
          placeholder="Type or select a fruit..."
        />
        {value && <p style={{ marginTop: '1rem' }}>Selected: {value.label}</p>}
      </div>
    );
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={{ width: '300px' }}>
      <Autocomplete
        options={fruitOptions}
        disabled
        placeholder="Disabled autocomplete..."
      />
    </div>
  ),
};

export const CustomRendering: Story = {
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();

    return (
      <div style={{ width: '300px' }}>
        <Autocomplete
          options={fruitOptions}
          value={value}
          onChange={setValue}
          placeholder="Select a fruit..."
          renderOption={(option) => (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.5rem' }}>🍎</span>
              <span>{option.label}</span>
            </div>
          )}
        />
        {value && <p style={{ marginTop: '1rem' }}>Selected: {value.label}</p>}
      </div>
    );
  },
};

export const WithDisabledOptions: Story = {
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();

    const optionsWithDisabled: AutocompleteOption[] = [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana', disabled: true },
      { value: 'cherry', label: 'Cherry' },
      { value: 'date', label: 'Date', disabled: true },
    ];

    return (
      <div style={{ width: '300px' }}>
        <Autocomplete
          options={optionsWithDisabled}
          value={value}
          onChange={setValue}
          placeholder="Select a fruit (some disabled)..."
        />
        {value && <p style={{ marginTop: '1rem' }}>Selected: {value.label}</p>}
      </div>
    );
  },
};

export const LargeList: Story = {
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();

    const largeOptions: AutocompleteOption[] = Array.from({ length: 100 }, (_, i) => ({
      value: `option-${i}`,
      label: `Option ${i + 1}`,
    }));

    return (
      <div style={{ width: '300px' }}>
        <Autocomplete
          options={largeOptions}
          value={value}
          onChange={setValue}
          placeholder="Select from 100 options..."
        />
        {value && <p style={{ marginTop: '1rem' }}>Selected: {value.label}</p>}
      </div>
    );
  },
};

export const Playground: Story = {
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();
    const [multiple, setMultiple] = useState(false);

    return (
      <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <label>
          <input
            type="checkbox"
            checked={multiple}
            onChange={(e) => setMultiple(e.target.checked)}
          />
          Multiple Selection
        </label>
        <Autocomplete
          options={fruitOptions}
          value={value}
          onChange={setValue}
          multiple={multiple}
          placeholder="Select fruits..."
        />
        {value && (
          <p>
            Selected:{' '}
            {Array.isArray(value)
              ? value.map((v) => v.label).join(', ')
              : value.label}
          </p>
        )}
      </div>
    );
  },
};
