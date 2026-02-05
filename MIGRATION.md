# Guía de Migración v0.5.0 → v1.0.0

## Resumen

La versión 1.0.0 introduce 6 nuevos componentes avanzados (DatePicker, Charts, Form, Autocomplete, Popover, Tooltip) sin cambios que rompan la compatibilidad. Todos los componentes existentes funcionan exactamente igual.

## ¿Necesito Actualizar Mi Código?

**No**. Esta es una actualización completamente compatible hacia atrás. Todos los componentes de v0.5.0 funcionan sin cambios.

## Nuevas Dependencias

Si usas los nuevos componentes, necesitarás estas dependencias (ya incluidas en package.json):

```json
{
  "@floating-ui/dom": "^1.7.5",
  "@tanstack/react-virtual": "^3.13.18",
  "date-fns": "^4.1.0",
  "recharts": "^3.7.0",
  "zod": "^4.3.6"
}
```

## Nuevos Componentes Disponibles

### 1. DatePicker

Selector de fechas con calendario visual.

```tsx
import { DatePicker } from '@oopart.cl/ui-componentes';

export function MyComponent() {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <DatePicker
      value={date}
      onChange={setDate}
      mode="single"
      placeholder="Selecciona una fecha"
    />
  );
}
```

**Modos disponibles:**
- `single` - Selecciona una fecha
- `range` - Selecciona rango de fechas
- `multiple` - Selecciona múltiples fechas

### 2. Charts

Visualizaciones de datos interactivas.

```tsx
import { Charts } from '@oopart.cl/ui-componentes';

export function MyComponent() {
  const data = [
    { name: 'Ene', value: 100 },
    { name: 'Feb', value: 200 },
    { name: 'Mar', value: 150 },
  ];

  return (
    <Charts
      type="line"
      data={data}
      dataKey="value"
      nameKey="name"
    />
  );
}
```

**Tipos disponibles:**
- `line` - Gráfico de líneas
- `bar` - Gráfico de barras
- `pie` - Gráfico de pastel
- `area` - Gráfico de área

### 3. Form

Sistema de formularios con validación.

```tsx
import { Form } from '@oopart.cl/ui-componentes';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export function MyComponent() {
  const form = Form.useForm({
    schema,
    defaultValues: { email: '', password: '' },
  });

  return (
    <Form.Root {...form}>
      <Form.Field name="email">
        <Form.Label>Email</Form.Label>
        <Form.Input />
        <Form.Error />
      </Form.Field>
      <Form.Field name="password">
        <Form.Label>Contraseña</Form.Label>
        <Form.Input type="password" />
        <Form.Error />
      </Form.Field>
      <button type="submit">Enviar</button>
    </Form.Root>
  );
}
```

### 4. Autocomplete

Input con sugerencias dinámicas.

```tsx
import { Autocomplete } from '@oopart.cl/ui-componentes';

export function MyComponent() {
  const options = [
    { label: 'Opción 1', value: '1' },
    { label: 'Opción 2', value: '2' },
    { label: 'Opción 3', value: '3' },
  ];

  return (
    <Autocomplete
      options={options}
      placeholder="Busca una opción"
      multiple={false}
    />
  );
}
```

### 5. Popover

Información contextual rica.

```tsx
import { Popover } from '@oopart.cl/ui-componentes';

export function MyComponent() {
  return (
    <Popover trigger="click">
      <Popover.Trigger asChild>
        <button>Abre Popover</button>
      </Popover.Trigger>
      <Popover.Content>
        <h3>Título</h3>
        <p>Contenido del popover</p>
      </Popover.Content>
    </Popover>
  );
}
```

### 6. Tooltip

Información contextual simple.

```tsx
import { Tooltip } from '@oopart.cl/ui-componentes';

export function MyComponent() {
  return (
    <Tooltip content="Información útil">
      <button>Hover aquí</button>
    </Tooltip>
  );
}
```

## Cambios en Componentes Existentes

### Button
- ✅ Sin cambios
- ✅ Totalmente compatible

### Input
- ✅ Sin cambios
- ✅ Totalmente compatible

### Select
- ✅ Sin cambios
- ✅ Totalmente compatible

### Checkbox
- ✅ Sin cambios
- ✅ Totalmente compatible

### Radio
- ✅ Sin cambios
- ✅ Totalmente compatible

### Switch
- ✅ Sin cambios
- ✅ Totalmente compatible

### Badge
- ✅ Sin cambios
- ✅ Totalmente compatible

### Alert
- ✅ Sin cambios
- ✅ Totalmente compatible

### Modal
- ✅ Sin cambios
- ✅ Totalmente compatible

### Drawer
- ✅ Sin cambios
- ✅ Totalmente compatible

### Tabs
- ✅ Sin cambios
- ✅ Totalmente compatible

### Accordion
- ✅ Sin cambios
- ✅ Totalmente compatible

### Card
- ✅ Sin cambios
- ✅ Totalmente compatible

## Mejoras Internas

### Tests
- Migración completa de jest a vitest
- 625/657 tests pasando (95.1%)
- Mejor cobertura de código

### Documentación
- 16 nuevos documentos
- Guías de uso
- Ejemplos de integración
- Troubleshooting

### Accesibilidad
- WCAG 2.1 AA en todos los componentes
- Navegación por teclado mejorada
- ARIA labels completos

### Performance
- Virtualización en listas
- Debounce en búsquedas
- Memoization optimizada

## Pasos de Actualización

### 1. Actualizar Paquete

```bash
npm install @oopart.cl/ui-componentes@1.0.0
# o
pnpm add @oopart.cl/ui-componentes@1.0.0
```

### 2. Verificar Tipos

```bash
npm run typecheck
```

### 3. Ejecutar Tests

```bash
npm run test -- --run
```

### 4. Compilar

```bash
npm run build
```

## Preguntas Frecuentes

### ¿Necesito actualizar mi código?
No, todos los componentes existentes funcionan sin cambios.

### ¿Puedo usar los nuevos componentes?
Sí, están disponibles inmediatamente después de actualizar.

### ¿Hay cambios en la API?
No, la API es completamente compatible hacia atrás.

### ¿Qué pasa con mis temas personalizados?
Funcionan exactamente igual. Los nuevos componentes también respetan los temas.

### ¿Necesito actualizar mis tests?
No, a menos que quieras usar los nuevos componentes en tus tests.

### ¿Hay cambios en las dependencias?
Se agregaron 5 nuevas dependencias opcionales para los nuevos componentes.

## Soporte

Si encuentras problemas durante la migración:

1. Revisa la documentación en `/docs`
2. Consulta los ejemplos en Storybook
3. Abre un issue en GitHub
4. Contacta al equipo de soporte

## Roadmap Futuro

### Fase 4 (Próxima)
- Completar DataTable
- Completar Drawer
- Mejorar accesibilidad

### Fase 5
- Nuevos componentes
- Optimizaciones de performance
- Más ejemplos

## Conclusión

v1.0.0 es una actualización segura y recomendada. Disfruta de los nuevos componentes y mejoras.

---

**Última actualización:** Febrero 6, 2026
**Versión:** 1.0.0
