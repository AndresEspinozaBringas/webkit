# Completar Pruebas Visuales Interactivas

## 🎯 Objetivo

Ejecutar pruebas visuales interactivas en Storybook para validar que DatePicker y Charts funcionan correctamente.

---

## ⚡ Inicio Rápido

### Paso 1: Asegúrate que Storybook esté corriendo

```bash
npm run dev
```

Debería abrir automáticamente `http://localhost:6006`

Si no se abre, ve manualmente a: `http://localhost:6006`

---

## 🧪 Pruebas DatePicker

### Test 1: Default - Seleccionar Fecha Única

**Ubicación:** Components > DatePicker > Default

**Pasos:**
1. Haz clic en el input (donde dice "Select date...")
2. Se debe abrir un calendario
3. Haz clic en un día (ej: día 15)

**Validación:**
- [ ] El input se actualiza con la fecha seleccionada
- [ ] El calendario se cierra automáticamente
- [ ] El panel inferior muestra la fecha en formato largo
- [ ] El ISO se muestra correctamente

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

### Test 2: RangeMode - Seleccionar Rango de Fechas

**Ubicación:** Components > DatePicker > RangeMode

**Pasos:**
1. Haz clic en el input
2. Se abre el calendario
3. Haz clic en un día (ej: día 10)
4. Haz clic en otro día (ej: día 20)

**Validación:**
- [ ] El input muestra: `10/02/2026 - 20/02/2026`
- [ ] El calendario se cierra después de la segunda selección
- [ ] El panel muestra el rango correctamente

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

### Test 3: MultipleMode - Seleccionar Múltiples Fechas

**Ubicación:** Components > DatePicker > MultipleMode

**Pasos:**
1. Haz clic en el input
2. Se abre el calendario
3. Haz clic en día 5
4. Haz clic en día 10
5. Haz clic en día 15
6. Haz clic fuera del calendario para cerrarlo

**Validación:**
- [ ] El input muestra: `5/02/2026, 10/02/2026, 15/02/2026`
- [ ] El calendario permanece abierto hasta hacer clic fuera
- [ ] El panel muestra todas las fechas
- [ ] Puedes deseleccionar haciendo clic nuevamente en un día

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

### Test 4: WithConstraints - Fechas Deshabilitadas

**Ubicación:** Components > DatePicker > WithConstraints

**Pasos:**
1. Observa el rango válido mostrado (últimos 7 días a próximos 7 días)
2. Haz clic en el input
3. Observa que solo los días dentro del rango están habilitados
4. Intenta hacer clic en un día fuera del rango

**Validación:**
- [ ] Las fechas fuera del rango están deshabilitadas (opacas)
- [ ] No puedes hacer clic en fechas deshabilitadas
- [ ] Solo puedes seleccionar fechas dentro del rango

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

### Test 5: Disabled - Estado Deshabilitado

**Ubicación:** Components > DatePicker > Disabled

**Pasos:**
1. Observa el input
2. Intenta hacer clic en el input

**Validación:**
- [ ] El input está deshabilitado (gris)
- [ ] No puedes hacer clic en el input
- [ ] No se abre el calendario

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

### Test 6: MobileResponsive - iPhone 12

**Ubicación:** Components > DatePicker > MobileResponsive

**Pasos:**
1. Haz clic en el icono de **Viewport** (esquina inferior derecha)
2. Selecciona **iPhone 12** (375px)
3. Haz clic en el input
4. Observa el calendario

**Validación:**
- [ ] El calendario cabe completamente en la pantalla
- [ ] Los botones son lo suficientemente grandes para tocar
- [ ] El texto es legible
- [ ] El input se actualiza correctamente

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

### Test 7: TabletResponsive - iPad

**Ubicación:** Components > DatePicker > TabletResponsive

**Pasos:**
1. Haz clic en el icono de **Viewport**
2. Selecciona **iPad** (768px)
3. Haz clic en el input
4. Observa el calendario

**Validación:**
- [ ] El calendario se muestra correctamente
- [ ] Hay espacio suficiente alrededor
- [ ] Las proporciones son adecuadas
- [ ] El input se actualiza correctamente

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

## 📊 Pruebas Charts

### Test 1: LineChartStory - Gráfico de Líneas

**Ubicación:** Components > Charts > LineChartStory

**Pasos:**
1. Observa el gráfico
2. Pasa el mouse sobre los datos
3. Observa la leyenda

**Validación:**
- [ ] El gráfico se renderiza completamente
- [ ] Aparece un tooltip al pasar el mouse
- [ ] La leyenda muestra "sales" y "revenue"
- [ ] El grid está visible

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

### Test 2: BarChartStory - Gráfico de Barras

**Ubicación:** Components > Charts > BarChartStory

**Pasos:**
1. Observa el gráfico
2. Pasa el mouse sobre las barras
3. Observa los colores

**Validación:**
- [ ] El gráfico se renderiza completamente
- [ ] Las barras tienen colores diferentes para cada serie
- [ ] Aparece un tooltip al pasar el mouse
- [ ] La leyenda se muestra

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

### Test 3: PieChartStory - Gráfico de Pastel

**Ubicación:** Components > Charts > PieChartStory

**Pasos:**
1. Observa el gráfico
2. Pasa el mouse sobre los segmentos
3. Observa los colores

**Validación:**
- [ ] El gráfico se renderiza completamente
- [ ] Los segmentos tienen colores diferentes
- [ ] Aparece un tooltip al pasar el mouse
- [ ] La leyenda se muestra

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

### Test 4: AreaChartStory - Gráfico de Área

**Ubicación:** Components > Charts > AreaChartStory

**Pasos:**
1. Observa el gráfico
2. Pasa el mouse sobre los datos
3. Observa la transparencia

**Validación:**
- [ ] El gráfico se renderiza completamente
- [ ] Las áreas tienen transparencia (fillOpacity: 0.6)
- [ ] Aparece un tooltip al pasar el mouse
- [ ] La leyenda se muestra

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

### Test 5: AllCharts - Todos los Gráficos

**Ubicación:** Components > Charts > AllCharts

**Pasos:**
1. Observa la cuadrícula 2x2
2. Verifica que cada gráfico se renderiza
3. Pasa el mouse sobre cada gráfico

**Validación:**
- [ ] Todos los gráficos se renderizan
- [ ] La cuadrícula está bien distribuida
- [ ] Cada gráfico es interactivo
- [ ] Los tooltips funcionan en todos

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

### Test 6: MobileResponsive - iPhone 12

**Ubicación:** Components > Charts > MobileResponsive

**Pasos:**
1. Haz clic en el icono de **Viewport**
2. Selecciona **iPhone 12** (375px)
3. Observa los gráficos

**Validación:**
- [ ] Los gráficos se apilan verticalmente
- [ ] Todos se renderizan correctamente
- [ ] El ancho es 100% del viewport
- [ ] Los tooltips funcionan con touch

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

### Test 7: TabletResponsive - iPad

**Ubicación:** Components > Charts > TabletResponsive

**Pasos:**
1. Haz clic en el icono de **Viewport**
2. Selecciona **iPad** (768px)
3. Observa los gráficos

**Validación:**
- [ ] Los gráficos están en una cuadrícula 2x2
- [ ] Cada gráfico tiene espacio suficiente
- [ ] Todos son interactivos
- [ ] Las proporciones son adecuadas

**Resultado:** [ ] ✅ PASÓ [ ] ❌ FALLÓ

---

## 📋 Resumen de Resultados

### DatePicker
- Test 1 (Default): [ ] ✅ [ ] ❌
- Test 2 (Range): [ ] ✅ [ ] ❌
- Test 3 (Multiple): [ ] ✅ [ ] ❌
- Test 4 (Constraints): [ ] ✅ [ ] ❌
- Test 5 (Disabled): [ ] ✅ [ ] ❌
- Test 6 (Mobile): [ ] ✅ [ ] ❌
- Test 7 (Tablet): [ ] ✅ [ ] ❌

**Total DatePicker:** ___ / 7 PASARON

### Charts
- Test 1 (Line): [ ] ✅ [ ] ❌
- Test 2 (Bar): [ ] ✅ [ ] ❌
- Test 3 (Pie): [ ] ✅ [ ] ❌
- Test 4 (Area): [ ] ✅ [ ] ❌
- Test 5 (All): [ ] ✅ [ ] ❌
- Test 6 (Mobile): [ ] ✅ [ ] ❌
- Test 7 (Tablet): [ ] ✅ [ ] ❌

**Total Charts:** ___ / 7 PASARON

---

## 🐛 Problemas Encontrados

Documenta aquí cualquier problema encontrado:

### Problema 1
- **Componente:** 
- **Test:** 
- **Descripción:** 
- **Pasos para reproducir:** 
- **Resultado esperado:** 
- **Resultado actual:** 

### Problema 2
- **Componente:** 
- **Test:** 
- **Descripción:** 
- **Pasos para reproducir:** 
- **Resultado esperado:** 
- **Resultado actual:** 

---

## ✅ Conclusión

**Cuando todos los tests pasen:**

1. Actualiza este documento con los resultados
2. Marca todos los checkboxes como ✅
3. El componente está **LISTO PARA PRODUCCIÓN**

**Estado Final:** [ ] LISTO PARA PRODUCCIÓN [ ] NECESITA CORRECCIONES

---

**Fecha de Pruebas:** _______________
**Probado por:** _______________
**Navegador:** _______________
**Dispositivo:** _______________

