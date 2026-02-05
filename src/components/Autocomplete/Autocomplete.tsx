import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import styles from './Autocomplete.module.css';
import { cn } from '../../utils/cn';
import { Input } from '../Input';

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
export const Autocomplete = React.forwardRef<HTMLDivElement, AutocompleteProps>(
  (
    {
      options,
      value,
      onChange,
      onSearch,
      multiple = false,
      freeSolo = false,
      loading = false,
      disabled = false,
      placeholder = 'Search...',
      className,
      renderOption,
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [filteredOptions, setFilteredOptions] = useState(options);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [isSearching, setIsSearching] = useState(false);
    const [containerNode, setContainerNode] = useState<HTMLDivElement | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchTimeoutRef = useRef<NodeJS.Timeout>();

    // Get selected values as array
    const selectedValues = useMemo(() => {
      if (!value) return [];
      return Array.isArray(value) ? value : [value];
    }, [value]);

    // Filter options based on input
    const handleSearch = useCallback(
      async (query: string) => {
        setInputValue(query);

        if (onSearch) {
          setIsSearching(true);
          if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);

          searchTimeoutRef.current = setTimeout(async () => {
            try {
              const results = await onSearch(query);
              setFilteredOptions(results);
            } catch (error) {
              console.error('Search error:', error);
              setFilteredOptions([]);
            } finally {
              setIsSearching(false);
            }
          }, 300); // Debounce 300ms
        } else {
          // Local filtering
          const filtered = options.filter((opt) =>
            opt.label.toLowerCase().includes(query.toLowerCase())
          );
          setFilteredOptions(filtered);
        }

        setHighlightedIndex(-1);
      },
      [options, onSearch]
    );

    // Handle option selection
    const handleSelectOption = useCallback(
      (option: AutocompleteOption) => {
        if (multiple) {
          const isSelected = selectedValues.some((v) => v.value === option.value);
          const newValue = isSelected
            ? selectedValues.filter((v) => v.value !== option.value)
            : [...selectedValues, option];
          onChange?.(newValue);
          setInputValue('');
        } else {
          onChange?.(option);
          setInputValue(option.label);
          setIsOpen(false);
        }
      },
      [multiple, selectedValues, onChange]
    );

    // Handle keyboard navigation
    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (!isOpen) {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            setIsOpen(true);
          }
          return;
        }

        switch (e.key) {
          case 'ArrowDown':
            e.preventDefault();
            setHighlightedIndex((prev) =>
              prev < filteredOptions.length - 1 ? prev + 1 : prev
            );
            break;
          case 'ArrowUp':
            e.preventDefault();
            setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : -1));
            break;
          case 'Enter':
            e.preventDefault();
            if (highlightedIndex >= 0) {
              handleSelectOption(filteredOptions[highlightedIndex]);
            } else if (freeSolo && inputValue) {
              handleSelectOption({ value: inputValue, label: inputValue });
            }
            break;
          case 'Escape':
            e.preventDefault();
            setIsOpen(false);
            break;
          default:
            break;
        }
      },
      [isOpen, filteredOptions, highlightedIndex, freeSolo, inputValue, handleSelectOption]
    );

    // Handle click outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerNode &&
          !containerNode.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [containerNode]);

    // Handle input focus
    const handleFocus = () => {
      setIsOpen(true);
      if (!inputValue && !onSearch) {
        setFilteredOptions(options);
      }
    };

    // Clear selection
    const handleClear = () => {
      if (multiple) {
        onChange?.([]);
      } else {
        onChange?.(undefined as any);
      }
      setInputValue('');
    };

    // Remove tag (for multiple mode)
    const handleRemoveTag = (optionValue: string) => {
      const newValue = selectedValues.filter((v) => v.value !== optionValue);
      onChange?.(newValue);
    };

    const handleContainerRef = useCallback((node: HTMLDivElement | null) => {
      setContainerNode(node);
      if (ref) {
        if (typeof ref === 'function') {
          ref(node);
        }
      }
    }, [ref]);;

    return (
      <div
        ref={handleContainerRef}
        className={cn(styles.container, className)}
      >
        <div className={styles.inputWrapper}>
          {multiple && selectedValues.length > 0 && (
            <div className={styles.tags}>
              {selectedValues.map((tag) => (
                <div key={tag.value} className={styles.tag}>
                  <span>{tag.label}</span>
                  <button
                    type="button"
                    className={styles.tagRemove}
                    onClick={() => handleRemoveTag(tag.value)}
                    aria-label={`Remove ${tag.label}`}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
          <Input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => handleSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            placeholder={placeholder}
            disabled={disabled}
            aria-autocomplete="list"
            aria-expanded={isOpen}
            aria-controls="autocomplete-listbox"
          />
          {inputValue && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={handleClear}
              aria-label="Clear"
            >
              ✕
            </button>
          )}
        </div>

        {isOpen &&
          createPortal(
            <div
              ref={dropdownRef}
              id="autocomplete-listbox"
              role="listbox"
              className={styles.dropdown}
              style={{
                top: inputRef.current
                  ? inputRef.current.getBoundingClientRect().bottom + window.scrollY
                  : 0,
                left: inputRef.current
                  ? inputRef.current.getBoundingClientRect().left + window.scrollX
                  : 0,
                width: inputRef.current?.offsetWidth,
              }}
            >
              {isSearching || loading ? (
                <div className={styles.loading}>
                  <span>Loading...</span>
                </div>
              ) : filteredOptions.length === 0 ? (
                <div className={styles.empty}>
                  {freeSolo && inputValue ? (
                    <>
                      <p>No results found</p>
                      <button
                        type="button"
                        className={styles.createOption}
                        onClick={() =>
                          handleSelectOption({ value: inputValue, label: inputValue })
                        }
                      >
                        Create "{inputValue}"
                      </button>
                    </>
                  ) : (
                    <p>No options available</p>
                  )}
                </div>
              ) : (
                <ul className={styles.list}>
                  {filteredOptions.map((option, index) => (
                    <li
                      key={option.value}
                      role="option"
                      aria-selected={selectedValues.some((v) => v.value === option.value)}
                      className={cn(styles.option, {
                        [styles.highlighted]: index === highlightedIndex,
                        [styles.selected]: selectedValues.some(
                          (v) => v.value === option.value
                        ),
                        [styles.disabled]: option.disabled,
                      })}
                      onClick={() => !option.disabled && handleSelectOption(option)}
                    >
                      {renderOption ? renderOption(option) : option.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>,
            document.body
          )}
      </div>
    );
  }
);

Autocomplete.displayName = 'Autocomplete';
