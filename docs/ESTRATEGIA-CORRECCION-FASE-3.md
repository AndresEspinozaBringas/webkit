# Estrategia de Corrección - Fase 3

## Fecha: Febrero 5, 2026
## Objetivo: Resolver problemas críticos de DatePicker y Charts

---

## 🎯 Problemas Identificados

### 1. DatePicker - Fecha no se muestra
**Síntoma:** Usuario selecciona fecha pero no aparece en el input
**Causa:** Sincronización entre el estado del componente y el input
**Severidad:** 🔴 CRÍTICO

### 2. Charts - No se renderizan
**Síntoma:** Los gráficos no aparecen en la pantalla
**Causa:** Posible problema con ResponsiveContainer o dimensiones
**Severidad:** 🔴 CRÍTICO

### 3. Tests fallando
**Síntoma:** 47 tests fallando (7.4%)
**Causa:** Configuración de vitest vs jest, problemas de selectores
**Severidad:** 🟡 IMPORTANTE

---

## 🔧 Estrategia de Corrección

### Fase 1: Análisis Detallado (Hoy)

#### 1.1 DatePicker
- [x] Revisar código del componente
- [x] Revisar CSS
- [x] Identificar problema de sincronización
- [ ] Crear test para reproducir el problema
- [ ] Ejecutar Storybook para validar visualmente

#### 1.2 Charts
- [x] Revisar código del componente
- [x] Revisar CSS
- [x] Verificar que ResponsiveContainer está configurado correctamente
- [ ] Crear test para reproducir el problema
- [ ] Ejecutar Storybook para validar visualmente

#### 1.3 Tests
- [x] Analizar errores de tests
- [x] Identificar problemas de configuración
- [ ] Crear plan de corrección

---

### Fase 2: Correcciones (Hoy)

#### 2.1 DatePicker - Correcciones
**Problema:** El input no se actualiza cuando se selecciona una fecha

**Análisis:**
```typescript
// El inputValue se calcula correctamente desde el prop value
const inputValue = React.useMemo(() => {
  if (value) {
    if (Array.isArray(value)) {
      // ...
    } else if (value instanceof Date) {
      return format(value, dateFormat);
    }
  }
  return '';
}, [value, dateFormat, mode]);

// El Input recibe el inputValue
<Input
  ref={inputRef}
  type="text"
  value={inputValue}  // ← Aquí está el problema
  onChange={handleInputChange}
  // ...
/>
```

**Problema Real:**
- El Input es un componente controlado
- El `value` prop viene del `inputValue` que se calcula desde el prop `value` del DatePicker
- Cuando se selecciona una fecha, `onChange` se llama correctamente
- Pero el Input no se actualiza porque el `value` prop no cambia en el render

**Solución:**
- El Input debe ser controlado por el `value` prop del DatePicker
- El `inputValue` debe ser el `value` del Input
- Necesitamos asegurar que el Input se actualice cuando `value` cambia

**Implementación:**
```typescript
// El inputValue ya se calcula correctamente
// El problema es que el Input no se actualiza
// Solución: Asegurar que el Input reciba el inputValue actualizado

// El código ya está correcto, el problema podría ser:
// 1. El Input no está siendo re-renderizado
// 2. El Input tiene un estado interno que no se sincroniza
// 3. El onChange del Input no está funcionando correctamente
```

**Acción:**
- Crear test para reproducir el problema
- Ejecutar Storybook para validar visualmente
- Si el problema persiste, revisar el componente Input

#### 2.2 Charts - Correcciones
**Problema:** Los gráficos no se renderizan

**Análisis:**
```typescript
<div 
  ref={ref} 
  className={cn(styles.container, className)}
  style={{ height: `${height}px` }}  // ← Altura definida
>
  <ResponsiveContainer width="100%" height="100%">
    <RechartsLineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
      {/* ... */}
    </RechartsLineChart>
  </ResponsiveContainer>
</div>
```

**Problema Real:**
- ResponsiveContainer necesita que el contenedor padre tenga altura definida ✅
- ResponsiveContainer necesita que el contenedor padre tenga display: flex o similar ✅
- El CSS tiene `display: flex` ✅
- El contenedor tiene altura definida ✅

**Posibles Causas:**
1. ResponsiveContainer no está recibiendo las dimensiones correctas
2. Los datos no están siendo pasados correctamente
3. Hay un error en la consola del navegador

**Solución:**
- Crear test para reproducir el problema
- Ejecutar Storybook para validar visualmente
- Revisar la consola del navegador para errores
- Si el problema persiste, revisar la configuración de recharts

#### 2.3 Tests - Correcciones
**Problema:** Tests fallando por configuración de vitest

**Soluciones:**
1. Cambiar `jest.fn()` por `vi.fn()`
2. Cambiar `jest.mock()` por `vi.mock()`
3. Cambiar `jest.spyOn()` por `vi.spyOn()`
4. Importar desde 'vitest' en lugar de 'jest'

**Archivos a Corregir:**
- src/components/Form/Form.test.tsx
- src/components/Autocomplete/Autocomplete.test.tsx
- src/components/Popover/Popover.test.tsx
- src/components/Tooltip/Tooltip.test.tsx

---

### Fase 3: Validación (Hoy)

#### 3.1 Ejecutar Tests
```bash
npm run test -- --run
```

#### 3.2 Ejecutar Storybook
```bash
npm run dev
```

#### 3.3 Pruebas Visuales
- [ ] Validar DatePicker en web
- [ ] Validar DatePicker en mobile
- [ ] Validar Charts en web
- [ ] Validar Charts en mobile

---

## 📋 Checklist de Correcciones

### DatePicker
- [ ] Revisar sincronización de input
- [ ] Crear test unitario
- [ ] Crear property test
- [ ] Validar en Storybook
- [ ] Validar en mobile

### Charts
- [ ] Revisar renderizado de gráficos
- [ ] Crear test unitario
- [ ] Crear property test
- [ ] Validar en Storybook
- [ ] Validar en mobile

### Tests
- [ ] Corregir Form tests
- [ ] Corregir Autocomplete tests
- [ ] Corregir Popover tests
- [ ] Corregir Tooltip tests
- [ ] Ejecutar todos los tests

---

## 🚀 Próximos Pasos

1. **Ejecutar Storybook** para validar DatePicker y Charts visualmente
2. **Crear tests** para reproducir los problemas
3. **Implementar correcciones** basadas en los hallazgos
4. **Ejecutar pruebas de UI web** para validar en desktop
5. **Ejecutar pruebas de UI mobile** para validar en dispositivos pequeños
6. **Certificación final**

---

## 📝 Notas

- El desarrollador senior en React Native sugiere nuevas estrategias
- Necesitamos pruebas de UI tanto web como mobile
- Los errores de Storybook (viewport) son secundarios
- Enfoque: Corregir DatePicker y Charts primero

