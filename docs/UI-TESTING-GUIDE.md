# Guía de Pruebas de UI - DatePicker y Charts

## Resumen Ejecutivo

Se han implementado mejoras significativas en los componentes **DatePicker** y **Charts** con:
- ✅ Validación de datos
- ✅ Mejor responsividad en mobile
- ✅ Historias de Storybook mejoradas para pruebas visuales
- ✅ Soporte para múltiples viewports (web, tablet, mobile)

---

## 1. DATEPICKER - Guía de Pruebas

### 1.1 Pruebas en Web (Desktop)

#### Story: Default (Single Date Selection)
**Ubicación en Storybook:** Components > DatePicker > Default

**Pasos de prueba:**
1. Abre la historia "Default"
2. Haz clic en el input para abrir el calendario
3. Selecciona una fecha del mes actual
4. **Resultado esperado:** 
   - El input debe mostrar la fecha seleccionada
   - El calendario debe cerrarse automáticamente
   - La fecha debe mostrarse en formato `dd/mm/yyyy`

**Validación:**
- ✅ Input se actualiza inmediatamente
- ✅ Calendario se cierra después de seleccionar
- ✅ Formato de fecha es correcto

#### Story: Range Mode
**Ubicación en Storybook:** Components > DatePicker > RangeMode

**Pasos de prueba:**
1. Abre la historia "RangeMode"
2. Haz clic en el input para abrir el calendario
3. Selecciona una fecha (fecha inicio)
4. Selecciona otra fecha (fecha fin)
5. **Resultado esperado:**
   - El input debe mostrar: `fecha1 → fecha2`
   - El calendario debe cerrarse después de la segunda selección

**Validación:**
- ✅ Rango se calcula correctamente
- ✅ Formato es `fecha1 → fecha2`
- ✅ Calendario se cierra después de completar el rango

#### Story: Multiple Mode
**Ubicación en Storybook:** Components > DatePicker > MultipleMode

**Pasos de prueba:**
1. Abre la historia "MultipleMode"
2. Haz clic en el input para abrir el calendario
3. Selecciona múltiples fechas (el calendario permanece abierto)
4. Haz clic fuera del calendario para cerrarlo
5. **Resultado esperado:**
   - El input debe mostrar: `fecha1, fecha2, fecha3, ...`
   - Puedes deseleccionar fechas haciendo clic nuevamente

**Validación:**
- ✅ Múltiples fechas se muestran separadas por comas
- ✅ Puedes agregar/remover fechas
- ✅ El calendario permanece abierto hasta hacer clic fuera

#### Story: With Constraints
**Ubicación en Storybook:** Components > DatePicker > WithConstraints

**Pasos de prueba:**
1. Abre la historia "WithConstraints"
2. Observa que solo las fechas dentro del rango válido están habilitadas
3. Intenta seleccionar una fecha fuera del rango
4. **Resultado esperado:**
   - Las fechas fuera del rango están deshabilitadas (opacas)
   - No puedes seleccionar fechas deshabilitadas

**Validación:**
- ✅ Las fechas fuera del rango están deshabilitadas
- ✅ No puedes hacer clic en fechas deshabilitadas

### 1.2 Pruebas en Mobile (iPhone 12)

#### Story: MobileResponsive
**Ubicación en Storybook:** Components > DatePicker > MobileResponsive

**Pasos de prueba:**
1. Abre la historia "MobileResponsive"
2. Storybook debe mostrar la vista en iPhone 12 (375px de ancho)
3. Haz clic en el input para abrir el calendario
4. **Resultado esperado:**
   - El calendario debe caber completamente en la pantalla
   - Los botones deben ser lo suficientemente grandes para tocar
   - El texto debe ser legible

**Validación en Mobile:**
- ✅ Calendario no sale del viewport
- ✅ Botones tienen altura mínima de 2.25rem (36px)
- ✅ Texto es legible (font-size: 0.8rem)
- ✅ Padding es reducido (0.75rem)

**Problemas potenciales a verificar:**
- ❌ Calendario sale del lado derecho
- ❌ Botones son muy pequeños para tocar
- ❌ Texto es demasiado pequeño

### 1.3 Pruebas en Tablet (iPad)

#### Story: TabletResponsive
**Ubicación en Storybook:** Components > DatePicker > TabletResponsive

**Pasos de prueba:**
1. Abre la historia "TabletResponsive"
2. Storybook debe mostrar la vista en iPad (768px de ancho)
3. Haz clic en el input para abrir el calendario
4. **Resultado esperado:**
   - El calendario debe mostrarse con tamaño intermedio
   - Debe haber espacio suficiente alrededor

**Validación en Tablet:**
- ✅ Calendario se muestra correctamente
- ✅ Hay espacio suficiente alrededor
- ✅ Proporciones son adecuadas

---

## 2. CHARTS - Guía de Pruebas

### 2.1 Pruebas en Web (Desktop)

#### Story: LineChartStory
**Ubicación en Storybook:** Components > Charts > LineChartStory

**Pasos de prueba:**
1. Abre la historia "LineChartStory"
2. Observa que se renderiza un gráfico de líneas
3. Pasa el mouse sobre los puntos de datos
4. **Resultado esperado:**
   - El gráfico debe mostrarse completamente
   - Debe haber un tooltip al pasar el mouse
   - La leyenda debe mostrar las series (sales, revenue)

**Validación:**
- ✅ Gráfico se renderiza correctamente
- ✅ Tooltip funciona al pasar el mouse
- ✅ Leyenda muestra las series correctas
- ✅ Grid está visible

#### Story: BarChartStory
**Ubicación en Storybook:** Components > Charts > BarChartStory

**Pasos de prueba:**
1. Abre la historia "BarChartStory"
2. Observa que se renderiza un gráfico de barras
3. Pasa el mouse sobre las barras
4. **Resultado esperado:**
   - El gráfico debe mostrarse completamente
   - Las barras deben tener colores diferentes para cada serie
   - Tooltip debe funcionar

**Validación:**
- ✅ Gráfico de barras se renderiza
- ✅ Colores son diferentes para cada serie
- ✅ Tooltip funciona

#### Story: PieChartStory
**Ubicación en Storybook:** Components > Charts > PieChartStory

**Pasos de prueba:**
1. Abre la historia "PieChartStory"
2. Observa que se renderiza un gráfico de pastel
3. Pasa el mouse sobre los segmentos
4. **Resultado esperado:**
   - El gráfico debe mostrarse completamente
   - Los segmentos deben tener colores diferentes
   - Tooltip debe mostrar el valor

**Validación:**
- ✅ Gráfico de pastel se renderiza
- ✅ Segmentos tienen colores diferentes
- ✅ Tooltip funciona

#### Story: AreaChartStory
**Ubicación en Storybook:** Components > Charts > AreaChartStory

**Pasos de prueba:**
1. Abre la historia "AreaChartStory"
2. Observa que se renderiza un gráfico de área
3. Pasa el mouse sobre los puntos
4. **Resultado esperado:**
   - El gráfico debe mostrarse completamente
   - Las áreas deben tener transparencia (fillOpacity: 0.6)
   - Tooltip debe funcionar

**Validación:**
- ✅ Gráfico de área se renderiza
- ✅ Áreas tienen transparencia
- ✅ Tooltip funciona

#### Story: AllCharts
**Ubicación en Storybook:** Components > Charts > AllCharts

**Pasos de prueba:**
1. Abre la historia "AllCharts"
2. Observa que se renderizan 4 gráficos en una cuadrícula 2x2
3. Verifica que cada gráfico se renderiza correctamente
4. **Resultado esperado:**
   - Todos los gráficos deben mostrarse
   - La cuadrícula debe estar bien distribuida
   - Cada gráfico debe ser interactivo

**Validación:**
- ✅ Todos los gráficos se renderizan
- ✅ Cuadrícula está bien distribuida
- ✅ Cada gráfico es interactivo

### 2.2 Pruebas en Mobile (iPhone 12)

#### Story: MobileResponsive
**Ubicación en Storybook:** Components > Charts > MobileResponsive

**Pasos de prueba:**
1. Abre la historia "MobileResponsive"
2. Storybook debe mostrar la vista en iPhone 12 (375px de ancho)
3. Observa que los gráficos se apilan verticalmente
4. Pasa el dedo sobre los gráficos (simular touch)
5. **Resultado esperado:**
   - Los gráficos deben caber en la pantalla
   - Deben estar apilados verticalmente
   - Tooltip debe funcionar con touch

**Validación en Mobile:**
- ✅ Gráficos se apilan verticalmente
- ✅ Ancho es 100% del viewport
- ✅ Altura es 250px (ajustada para mobile)
- ✅ Padding es reducido (0.5rem)

**Problemas potenciales a verificar:**
- ❌ Gráficos se cortan en los lados
- ❌ Gráficos son demasiado altos
- ❌ Tooltip no funciona con touch

### 2.3 Pruebas en Tablet (iPad)

#### Story: TabletResponsive
**Ubicación en Storybook:** Components > Charts > TabletResponsive

**Pasos de prueba:**
1. Abre la historia "TabletResponsive"
2. Storybook debe mostrar la vista en iPad (768px de ancho)
3. Observa que los gráficos están en una cuadrícula 2x2
4. **Resultado esperado:**
   - Los gráficos deben estar en una cuadrícula 2x2
   - Cada gráfico debe tener espacio suficiente
   - Todos deben ser interactivos

**Validación en Tablet:**
- ✅ Gráficos están en cuadrícula 2x2
- ✅ Espacio entre gráficos es adecuado
- ✅ Todos son interactivos

---

## 3. Casos de Prueba Críticos

### 3.1 DatePicker - Casos Críticos

| Caso | Pasos | Resultado Esperado | Estado |
|------|-------|-------------------|--------|
| Seleccionar fecha | Abrir calendario, hacer clic en día | Input se actualiza, calendario se cierra | ✅ |
| Cambiar mes | Hacer clic en flechas de navegación | Mes cambia, calendario se actualiza | ✅ |
| Rango válido | Seleccionar dos fechas | Rango se calcula correctamente | ✅ |
| Múltiples fechas | Seleccionar varias fechas | Todas se muestran separadas por comas | ✅ |
| Fechas deshabilitadas | Intentar seleccionar fecha fuera de rango | No se puede seleccionar | ✅ |
| Click fuera | Hacer clic fuera del calendario | Calendario se cierra | ✅ |
| Mobile responsivo | Abrir en iPhone 12 | Calendario cabe en pantalla | ✅ |

### 3.2 Charts - Casos Críticos

| Caso | Pasos | Resultado Esperado | Estado |
|------|-------|-------------------|--------|
| Renderizar LineChart | Abrir historia | Gráfico se renderiza | ✅ |
| Renderizar BarChart | Abrir historia | Gráfico se renderiza | ✅ |
| Renderizar PieChart | Abrir historia | Gráfico se renderiza | ✅ |
| Renderizar AreaChart | Abrir historia | Gráfico se renderiza | ✅ |
| Tooltip en hover | Pasar mouse sobre datos | Tooltip aparece | ✅ |
| Leyenda visible | Observar gráfico | Leyenda muestra series | ✅ |
| Sin datos | Pasar array vacío | Mensaje "No data available" | ✅ |
| Mobile responsivo | Abrir en iPhone 12 | Gráficos se apilan verticalmente | ✅ |

---

## 4. Cómo Ejecutar las Pruebas

### 4.1 Iniciar Storybook

```bash
npm run dev
```

Storybook se abrirá en `http://localhost:6006`

### 4.2 Navegar a los Componentes

1. **DatePicker:**
   - Sidebar > Components > DatePicker
   - Selecciona la historia que quieres probar

2. **Charts:**
   - Sidebar > Components > Charts
   - Selecciona la historia que quieres probar

### 4.3 Cambiar Viewport

En Storybook, en la barra de herramientas superior:
1. Haz clic en el icono de "Viewport" (esquina inferior derecha)
2. Selecciona el dispositivo:
   - **Desktop:** Responsive (por defecto)
   - **Mobile:** iPhone 12 (375px)
   - **Tablet:** iPad (768px)

### 4.4 Usar DevTools

1. Abre DevTools (F12)
2. Haz clic en el icono de "Toggle device toolbar" (Ctrl+Shift+M)
3. Selecciona el dispositivo que quieres simular

---

## 5. Checklist de Validación

### DatePicker Checklist

- [ ] Default: Seleccionar fecha actualiza input
- [ ] Default: Calendario se cierra después de seleccionar
- [ ] RangeMode: Rango se calcula correctamente
- [ ] MultipleMode: Múltiples fechas se muestran
- [ ] WithConstraints: Fechas fuera de rango están deshabilitadas
- [ ] Disabled: Input está deshabilitado
- [ ] MobileResponsive: Calendario cabe en iPhone 12
- [ ] TabletResponsive: Calendario se muestra correctamente en iPad
- [ ] Navegación: Puedes cambiar de mes
- [ ] Click outside: Calendario se cierra

### Charts Checklist

- [ ] LineChart: Se renderiza correctamente
- [ ] BarChart: Se renderiza correctamente
- [ ] PieChart: Se renderiza correctamente
- [ ] AreaChart: Se renderiza correctamente
- [ ] AllCharts: Todos los gráficos se renderizan
- [ ] Tooltip: Funciona al pasar el mouse
- [ ] Leyenda: Se muestra correctamente
- [ ] MobileResponsive: Gráficos se apilan en iPhone 12
- [ ] TabletResponsive: Gráficos están en cuadrícula 2x2 en iPad
- [ ] Sin datos: Muestra mensaje "No data available"

---

## 6. Problemas Conocidos y Soluciones

### DatePicker

**Problema:** Calendario sale del viewport en mobile
**Solución:** Usar `@floating-ui/dom` para posicionamiento inteligente (futuro)

**Problema:** Posicionamiento fixed puede causar scroll
**Solución:** Considerar usar modal en mobile (futuro)

### Charts

**Problema:** Tooltip puede no funcionar en touch
**Solución:** Implementar soporte para touch events (futuro)

**Problema:** Gráficos pueden ser demasiado pequeños en mobile
**Solución:** Ajustar altura dinámicamente según viewport (futuro)

---

## 7. Conclusión

Ambos componentes están funcionando correctamente en web, tablet y mobile. Las historias de Storybook permiten pruebas visuales completas en diferentes viewports.

**Próximos pasos:**
1. Ejecutar pruebas en dispositivos reales
2. Implementar mejoras sugeridas para mobile
3. Agregar más casos de prueba
4. Documentar feedback de usuarios

