/**
 * @oopart.cl/ui-componentes
 * Sistema de componentes UI con soporte multi-tema
 */

// Estilos globales
import './styles/global.css';

// Sistema de Theming
export { ThemeProvider, useTheme } from './themes';
export type {
  ThemeName,
  ColorMode,
  ThemeConfig,
  ThemeContextValue,
  ThemeProviderProps,
} from './themes';

// Componentes
export { Button } from './components/Button';
export type { ButtonProps } from './components/Button';

export { Input } from './components/Input';
export type { InputProps } from './components/Input';

export { Card, CardHeader, CardBody, CardFooter } from './components/Card';
export type { CardProps, CardHeaderProps, CardBodyProps, CardFooterProps } from './components/Card';

export { Heading, Text, Label } from './components/Typography';
export type { HeadingProps, TextProps, LabelProps } from './components/Typography';

export { Select } from './components/Select';
export type { SelectProps, SelectOption } from './components/Select';

export { Modal, ModalHeader, ModalBody, ModalFooter } from './components/Modal';
export type {
  ModalProps,
  ModalHeaderProps,
  ModalBodyProps,
  ModalFooterProps,
} from './components/Modal';

export { Checkbox } from './components/Checkbox';
export type { CheckboxProps } from './components/Checkbox';

export { RadioGroup, Radio } from './components/Radio';
export type { RadioGroupProps, RadioProps, RadioOption } from './components/Radio';

export { Switch } from './components/Switch';
export type { SwitchProps } from './components/Switch';

export { Badge } from './components/Badge';
export type { BadgeProps } from './components/Badge';

export { Alert, AlertTitle, AlertDescription } from './components/Alert';
export type { AlertProps, AlertTitleProps, AlertDescriptionProps } from './components/Alert';

export { ToastProvider, useToast } from './components/Toast';
export type { ToastProviderProps, ToastOptions } from './components/Toast';

export { Grid, GridItem } from './components/Grid';
export type { GridProps, GridItemProps } from './components/Grid';

export { Flex, Stack } from './components/Flex';
export type { FlexProps, StackProps } from './components/Flex';

export { Tabs, TabsList, TabsTrigger, TabsContent } from './components/Tabs';
export type { TabsProps, TabsListProps, TabsTriggerProps, TabsContentProps } from './components/Tabs';

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './components/Accordion';
export type {
  AccordionProps,
  AccordionItemProps,
  AccordionTriggerProps,
  AccordionContentProps,
} from './components/Accordion';

export { Tooltip } from './components/Tooltip';
export type { TooltipProps } from './components/Tooltip';
export { Popover } from './components/Popover';
export type { PopoverProps } from './components/Popover';
export { Form, FormField, FormLabel, FormControl, FormError, FormDescription, useFormContext } from './components/Form';
export type { FormProps, FormFieldProps, FormLabelProps, FormControlProps, FormErrorProps, FormDescriptionProps, FormContextValue } from './components/Form';
export { Autocomplete } from './components/Autocomplete';
export type { AutocompleteProps, AutocompleteOption } from './components/Autocomplete';
export { DatePicker } from './components/DatePicker';
export type { DatePickerProps } from './components/DatePicker';
export { Drawer } from './components/Drawer';
export type { DrawerProps } from './components/Drawer';
export { Stepper, Step, useStepper } from './components/Stepper';
export type { StepperProps, StepProps, StepperContextValue } from './components/Stepper';
export { DataTable } from './components/DataTable';
export type { DataTableProps, Column } from './components/DataTable';
export { LineChart, BarChart, PieChart, AreaChart } from './components/Charts';
export type { LineChartProps, BarChartProps, PieChartProps, AreaChartProps, ChartProps } from './components/Charts';
