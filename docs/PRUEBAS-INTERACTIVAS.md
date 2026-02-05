# Pruebas Interactivas - DatePicker y Charts

## Inicio Rápido

```bash
npm run dev
# Abre http://localhost:6006
```

---

## DatePicker - Pruebas

### Test 1: Default (Seleccionar Fecha)

**Pasos:**
1. Components > DatePicker > Default
2. Haz clic en el input
3. Haz clic en un día (ej: 15)

**Esperado:**
- ✅ Input se actualiza con la fecha
- ✅ Calendario se cierra
- ✅ Panel muestra la fecha seleccionada

**Resultado:** [ ] PASÓ [ ] FALLÓ

---

### Test 2: RangeMode (Rango de Fechas)

**Pasos:**
1. Components > DatePicker > RangeMode
2. Haz clic en el input
3. Haz clic en día 10
4. Haz clic en día 20

**Esperado:**
- ✅ Input muestra: `10/02/2026 - 20/02/2026`
- ✅ Calendario se cierra
- ✅ Panel muestra el rango

**Resultado:** [ ] PASÓ [ ] FALLÓ

---

### Test 3: MultipleMode (Múltiples Fechas)

**Pasos:**
1. Components > DatePicker > MultipleMode
2. Haz clic en el input
3. Haz clic en día 5
4. Haz clic en día 10
5. Haz clic en día 15
6. Haz clic fuera del calendario

**Esperado:**
- ✅ Input muestra: `5/02/2026, 10/02/2026, 15/02/2026`
- ✅ Puedes deseleccionar tocando nuevamente
- ✅ Panel muestra todas las fechas

**Resultado:** [ ] PASÓ [ ] FALLÓ

---

### Test 4: MobileResponsive (iPhone 12)

**Pasos:**
1. Components > DatePicker > MobileResponsive
2. Haz clic en icono Viewport (esquina inferior derecha)
3. Selecciona "iPhone 12"
4. Haz clic en el input
5. Haz clic en un día

**Esperado:**
- ✅ Calendario cabe en pantalla
- ✅ Botones son lo suficientemente grandes
- ✅ Texto es legible
- ✅ Input se actualiza

**Resultado:** [ ] PASÓ [ ] FALLÓ

---

### Test 5: TabletResponsive (iPad)

**Pasos:**
1. Components > DatePicker > TabletResponsive
2. Haz clic en icono Viewport
3. Selecciona "iPad"
4. Haz clic en el input
5. Haz clic en un día

**Esperado:**
- ✅ Calendario se muestra correctamente
- ✅ Hay espacio suficiente
- ✅ Input se actualiza

**Resultado:** [ ] PASÓ [ ] FALLÓ

---

## Charts - Pruebas

### Test 1: LineChartStory

**Pasos:**
1. Components > Charts > LineChartStory
2. Observa el gráfico
3. Pasa el mouse sobre los datos

**Esperado:**
- ✅ Gráfico se renderiza
- ✅ Tooltip aparece al pasar el mouse
- ✅ Leyenda muestra "sales" y "revenue"

**Resultado:** [ ] PASÓ [ ] FALLÓ

---

### Test 2: BarChartStory

**Pasos:**
1. Components > Charts > BarChartStory
2. Observa el gráfico
3. Pasa el mouse sobre las barras

**Esperado:**
- ✅ Gráfico se renderiza
- ✅ Barras tienen colores diferentes
- ✅ Tooltip funciona

**Resultado:** [ ] PASÓ [ ] FALLÓ

---

### Test 3: PieChartStory

**Pasos:**
1. Components > Charts > PieChartStory
2. Observa el gráfico
3. Pasa el mouse sobre los segmentos

**Esperado:**
- ✅ Gráfico se renderiza
- ✅ Segmentos tienen colores diferentes
- ✅ Tooltip funciona

**Resultado:** [ ] PASÓ [ ] FALLÓ

---

### Test 4: AreaChartStory

**Pasos:**
1. Components > Charts > AreaChartStory
2. Observa el gráfico
3. Pasa el mouse sobre los datos

**Esperado:**
- ✅ Gráfico se renderiza
- ✅ Áreas tienen transparencia
- ✅ Tooltip funciona

**Resultado:** [ ] PASÓ [ ] FALLÓ

---

### Test 5: MobileResponsive (iPhone 12)

**Pasos:**
1. Components > Charts > MobileResponsive
2. Haz clic en icono Viewport
3. Selecciona "iPhone 12"
4. Observa los gráficos

**Esperado:**
- ✅ Gráficos se apilan verticalmente
- ✅ Todos se renderizan
- ✅ Tooltip funciona con touch

**Resultado:** [ ] PASÓ [ ] FALLÓ

---

### Test 6: TabletResponsive (iPad)

**Pasos:**
1. Components > Charts > TabletResponsive
2. Haz clic en icono Viewport
3. Selecciona "iPad"
4. Observa los gráficos

**Esperado:**
- ✅ Gráficos están en cuadrícula 2x2
- ✅ Todos se renderizan
- ✅ Hay espacio suficiente

**Resultado:** [ ] PASÓ [ ] FALLÓ

---

## Resumen de Resultados

### DatePicker
- Test 1 (Default): [ ] ✅ [ ] ❌
- Test 2 (Range): [ ] ✅ [ ] ❌
- Test 3 (Multiple): [ ] ✅ [ ] ❌
- Test 4 (Mobile): [ ] ✅ [ ] ❌
- Test 5 (Tablet): [ ] ✅ [ ] ❌

**Total DatePicker:** ___ / 5 PASARON

### Charts
- Test 1 (Line): [ ] ✅ [ ] ❌
- Test 2 (Bar): [ ] ✅ [ ] ❌
- Test 3 (Pie): [ ] ✅ [ ] ❌
- Test 4 (Area): [ ] ✅ [ ] ❌
- Test 5 (Mobile): [ ] ✅ [ ] ❌
- Test 6 (Tablet): [ ] ✅ [ ] ❌

**Total Charts:** ___ / 6 PASARON

---

## Problemas Encontrados

Documenta aquí cualquier problema encontrado durante las pruebas:

1. **Problema:** 
   - **Componente:** 
   - **Pasos para reproducir:** 
   - **Resultado esperado:** 
   - **Resultado actual:** 

---

## Conclusión

**Estado Final:** [ ] LISTO PARA PRODUCCIÓN [ ] NECESITA CORRECCIONES

