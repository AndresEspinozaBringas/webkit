import { default as React } from '../../../node_modules/.pnpm/react@18.3.1/node_modules/react';

export interface AutocompleteOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface AutocompleteProps {
    options: AutocompleteOption[];
    value?: AutocompleteOption | AutocompleteOption[];
    onChange?: (value: AutocompleteOption | AutocompleteOption[]) => void;
    onSearch?: (query: string) => Promise<AutocompleteOption[]>;
    multiple?: boolean;
    freeSolo?: boolean;
    loading?: boolean;
    disabled?: boolean;
    placeholder?: string;
    className?: string;
    renderOption?: (option: AutocompleteOption) => React.ReactNode;
}
/**
 * Autocomplete component - input with dynamic suggestions
 *
 * @example
 * ```tsx
 * <Autocomplete
 *   options={options}
 *   value={selected}
 *   onChange={setSelected}
 *   placeholder="Search..."
 * />
 * ```
 */
export declare const Autocomplete: React.ForwardRefExoticComponent<AutocompleteProps & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Autocomplete.d.ts.map