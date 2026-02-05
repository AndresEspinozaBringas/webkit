import React, { useState, useRef, useEffect, useId, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/utils';
import styles from './Select.module.css';

export interface SelectOption {
  /** Valor de la opción */
  value: string | number;
  /** Texto a mostrar */
  label: string;
  /** Opción deshabilitada */
  disabled?: boolean;
  /** Icono opcional */
  icon?: React.ReactNode;
}

export interface SelectProps {
  /** Opciones disponibles */
  options: SelectOption[];
  /** Valor seleccionado (controlled) */
  value?: string | number;
  /** Valor inicial (uncontrolled) */
  defaultValue?: string | number;
  /** Callback de cambio */
  onChange?: (value: string | number) => void;
  /** Etiqueta del campo */
  label?: string;
  /** Placeholder cuando no hay selección */
  placeholder?: string;
  /** Texto de ayuda */
  helperText?: string;
  /** Mensaje de error */
  errorMessage?: string;
  /** Estado de error */
  error?: boolean;
  /** Estado deshabilitado */
  disabled?: boolean;
  /** Campo requerido */
  required?: boolean;
  /** Permitir limpiar selección */
  clearable?: boolean;
  /** Ancho completo @default true */
  fullWidth?: boolean;
  /** Clases adicionales */
  className?: string;
  /** ID del elemento */
  id?: string;
  /** Nombre del campo */
  name?: string;
}

/** Icono de chevron para el trigger */
const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    className={cn(styles.chevron, isOpen && styles['chevron--open'])}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M4 6L8 10L12 6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Icono de limpiar */
const ClearIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Select - Componente dropdown para selección de opciones
 */
export const Select: React.FC<SelectProps> = ({
  options = [],
  value: controlledValue,
  defaultValue,
  onChange,
  label,
  placeholder = 'Seleccionar...',
  helperText,
  errorMessage,
  error = false,
  disabled = false,
  required = false,
  clearable = false,
  fullWidth = true,
  className,
  id: providedId,
  name,
}) => {
  const generatedId = useId();
  const id = providedId || generatedId;
  const listboxId = `${id}-listbox`;
  const labelId = `${id}-label`;
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;

  // Estado interno para modo uncontrolled
  const [internalValue, setInternalValue] = useState<string | number | undefined>(defaultValue);
  const isControlled = controlledValue !== undefined;
  const selectedValue = isControlled ? controlledValue : internalValue;

  // Estado del dropdown
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  // Refs
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef<(HTMLLIElement | null)[]>([]);

  // Posición del dropdown
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });

  // Encontrar opción seleccionada
  const selectedOption = options.find((opt) => opt.value === selectedValue);

  // Opciones habilitadas para navegación
  const enabledOptions = options.filter((opt) => !opt.disabled);


  // Calcular posición del dropdown
  const updateDropdownPosition = useCallback(() => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 4,
        left: rect.left + window.scrollX,
        width: rect.width,
      });
    }
  }, []);

  // Abrir dropdown
  const openDropdown = useCallback(() => {
    if (disabled) return;
    updateDropdownPosition();
    setIsOpen(true);
    // Highlight opción seleccionada o primera habilitada
    const selectedIndex = options.findIndex((opt) => opt.value === selectedValue);
    setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : enabledOptions.length > 0 ? options.indexOf(enabledOptions[0]) : -1);
  }, [disabled, updateDropdownPosition, options, selectedValue, enabledOptions]);

  // Cerrar dropdown
  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setHighlightedIndex(-1);
    triggerRef.current?.focus();
  }, []);

  // Seleccionar opción
  const selectOption = useCallback(
    (option: SelectOption) => {
      if (option.disabled) return;
      if (!isControlled) {
        setInternalValue(option.value);
      }
      onChange?.(option.value);
      closeDropdown();
    },
    [isControlled, onChange, closeDropdown]
  );

  // Limpiar selección
  const clearSelection = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!isControlled) {
        setInternalValue(undefined);
      }
      onChange?.('' as string);
    },
    [isControlled, onChange]
  );

  // Click outside handler
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current &&
        !triggerRef.current.contains(target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(target)
      ) {
        closeDropdown();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, closeDropdown]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (disabled) return;

      switch (e.key) {
        case 'Enter':
        case ' ':
          e.preventDefault();
          if (isOpen && highlightedIndex >= 0) {
            const option = options[highlightedIndex];
            if (option && !option.disabled) {
              selectOption(option);
            }
          } else {
            openDropdown();
          }
          break;

        case 'ArrowDown':
          e.preventDefault();
          if (!isOpen) {
            openDropdown();
          } else {
            // Encontrar siguiente opción habilitada
            let nextIndex = highlightedIndex;
            do {
              nextIndex = (nextIndex + 1) % options.length;
            } while (options[nextIndex]?.disabled && nextIndex !== highlightedIndex);
            setHighlightedIndex(nextIndex);
          }
          break;

        case 'ArrowUp':
          e.preventDefault();
          if (!isOpen) {
            openDropdown();
          } else {
            // Encontrar opción anterior habilitada
            let prevIndex = highlightedIndex;
            do {
              prevIndex = prevIndex <= 0 ? options.length - 1 : prevIndex - 1;
            } while (options[prevIndex]?.disabled && prevIndex !== highlightedIndex);
            setHighlightedIndex(prevIndex);
          }
          break;

        case 'Escape':
          if (isOpen) {
            e.preventDefault();
            closeDropdown();
          }
          break;

        case 'Tab':
          if (isOpen) {
            closeDropdown();
          }
          break;

        case 'Home':
          if (isOpen) {
            e.preventDefault();
            const firstEnabled = options.findIndex((opt) => !opt.disabled);
            if (firstEnabled >= 0) setHighlightedIndex(firstEnabled);
          }
          break;

        case 'End':
          if (isOpen) {
            e.preventDefault();
            for (let i = options.length - 1; i >= 0; i--) {
              if (!options[i].disabled) {
                setHighlightedIndex(i);
                break;
              }
            }
          }
          break;
      }
    },
    [disabled, isOpen, highlightedIndex, options, openDropdown, closeDropdown, selectOption]
  );

  // Scroll highlighted option into view
  useEffect(() => {
    if (isOpen && highlightedIndex >= 0 && optionsRef.current[highlightedIndex]) {
      optionsRef.current[highlightedIndex]?.scrollIntoView?.({ block: 'nearest' });
    }
  }, [isOpen, highlightedIndex]);

  // Update position on scroll/resize
  useEffect(() => {
    if (!isOpen) return;

    const handleUpdate = () => updateDropdownPosition();
    window.addEventListener('scroll', handleUpdate, true);
    window.addEventListener('resize', handleUpdate);
    return () => {
      window.removeEventListener('scroll', handleUpdate, true);
      window.removeEventListener('resize', handleUpdate);
    };
  }, [isOpen, updateDropdownPosition]);

  const showError = error || !!errorMessage;
  const describedBy = [showError && errorId, helperText && helperId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn(styles.container, fullWidth && styles['container--fullWidth'], className)}>
      {label && (
        <label id={labelId} htmlFor={id} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}

      <button
        ref={triggerRef}
        type="button"
        id={id}
        name={name}
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={describedBy}
        aria-invalid={showError}
        aria-required={required}
        disabled={disabled}
        className={cn(
          styles.trigger,
          isOpen && styles['trigger--open'],
          showError && styles['trigger--error'],
          disabled && styles['trigger--disabled']
        )}
        onClick={() => (isOpen ? closeDropdown() : openDropdown())}
        onKeyDown={handleKeyDown}
      >
        <span className={cn(styles.value, !selectedOption && styles['value--placeholder'])}>
          {selectedOption ? (
            <>
              {selectedOption.icon && <span className={styles.optionIcon}>{selectedOption.icon}</span>}
              {selectedOption.label}
            </>
          ) : (
            placeholder
          )}
        </span>

        <span className={styles.icons}>
          {clearable && selectedOption && !disabled && (
            <span
              role="button"
              className={styles.clearButton}
              onClick={clearSelection}
              aria-label="Limpiar selección"
              tabIndex={-1}
            >
              <ClearIcon />
            </span>
          )}
          <ChevronIcon isOpen={isOpen} />
        </span>
      </button>

      {helperText && !showError && (
        <span id={helperId} className={styles.helperText}>
          {helperText}
        </span>
      )}

      {showError && (
        <span id={errorId} className={styles.errorMessage} role="alert">
          {errorMessage || 'Error'}
        </span>
      )}

      {isOpen &&
        createPortal(
          <div
            ref={dropdownRef}
            className={styles.dropdown}
            style={{
              position: 'absolute',
              top: dropdownPosition.top,
              left: dropdownPosition.left,
              width: dropdownPosition.width,
            }}
          >
            <ul id={listboxId} role="listbox" aria-labelledby={label ? labelId : undefined} className={styles.listbox}>
              {options.map((option, index) => (
                <li
                  key={option.value}
                  ref={(el) => (optionsRef.current[index] = el)}
                  role="option"
                  aria-selected={option.value === selectedValue}
                  aria-disabled={option.disabled}
                  className={cn(
                    styles.option,
                    option.value === selectedValue && styles['option--selected'],
                    option.disabled && styles['option--disabled'],
                    index === highlightedIndex && styles['option--highlighted']
                  )}
                  onClick={() => selectOption(option)}
                  onMouseEnter={() => !option.disabled && setHighlightedIndex(index)}
                >
                  {option.icon && <span className={styles.optionIcon}>{option.icon}</span>}
                  <span className={styles.optionLabel}>{option.label}</span>
                  {option.value === selectedValue && (
                    <svg
                      className={styles.checkIcon}
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M13.5 4.5L6 12L2.5 8.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </li>
              ))}
            </ul>
          </div>,
          document.body
        )}
    </div>
  );
};

Select.displayName = 'Select';
