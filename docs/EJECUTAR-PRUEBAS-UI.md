# Cómo Ejecutar las Pruebas de UI

## ⚡ Inicio Rápido

### Paso 1: Iniciar Storybook

```bash
npm run dev
```

Storybook se abrirá automáticamente en `http://localhost:6006`

### Paso 2: Navegar a DatePicker

1. En el sidebar izquierdo, busca: **Components > DatePicker**
2. Selecciona la historia **Default**

### Paso 3: Probar Selección de Fecha

1. Haz clic en el input (donde dice "Select date...")
2. **Resultado esperado:** Se abre un calendario
3. Haz clic en un día (ej: día 15)
4. **Resultado esperado:**
   - El input se actualiza con la fecha
   - El calendario se cierra
   - El panel inferior muestra la fecha seleccionada

### Paso 4: Navegar a Charts

1. En el sidebar, busca: **Components > Charts**
2. Selecciona la historia **LineChartStory**

### Paso 5: Probar Gráfico

1. Observa que se renderiza un gráfico de líneas
2. Pasa el mouse sobre los datos
3. **Resultado esperado:** Aparece un tooltip con los valores

---

## 🧪 Pruebas Completas

### DatePicker - Todas las Historias

| Historia | Qué Probar | Resultado |
|----------|-----------|-----------|
| Default | Seleccionar fecha única | [ ] ✅ [ ] ❌ |
| RangeMode | Seleccionar rango (2 fechas) | [ ] ✅ [ ] ❌ |
| MultipleMode | Seleccionar múltiples fechas | [ ] ✅ [ ] ❌ |
| WithConstraints | Fechas deshabilitadas | [ ] ✅ [ ] ❌ |
| Disabled | Input deshabilitado | [ ] ✅ [ ] ❌ |
| MobileResponsive | Responsividad en iPhone 12 | [ ] ✅ [ ] ❌ |
| TabletResponsive | Responsividad en iPad | [ ] ✅ [ ] ❌ |

### Charts - Todas las Historias

| Historia | Qué Probar | Resultado |
|----------|-----------|-----------|
| LineChartStory | Gráfico de líneas se renderiza | [ ] ✅ [ ] ❌ |
| BarChartStory | Gráfico de barras se renderiza | [ ] ✅ [ ] ❌ |
| PieChartStory | Gráfico de pastel se renderiza | [ ] ✅ [ ] ❌ |
| AreaChartStory | Gráfico de área se renderiza | [ ] ✅ [ ] ❌ |
| AllCharts | Todos los gráficos juntos | [ ] ✅ [ ] ❌ |
| MobileResponsive | Responsividad en iPhone 12 | [ ] ✅ [ ] ❌ |
| TabletResponsive | Responsividad en iPad | [ ] ✅ [ ] ❌ |

---

## 📱 Cambiar Viewport (Mobile/Tablet)

### En Storybook:

1. Haz clic en el icono de **Viewport** (esquina inferior derecha)
2. Selecciona:
   - **iPhone 12** para mobile (375px)
   - **iPad** para tablet (768px)
   - **Responsive** para desktop (por defecto)

### Resultado:

- La historia se renderiza en el tamaño seleccionado
- Puedes probar responsividad sin cambiar el navegador

---

## 🔍 Qué Buscar en Cada Prueba

### DatePicker

✅ **Debe pasar:**
- Input se actualiza después de seleccionar
- Calendario se cierra automáticamente
- Días se muestran correctamente
- Funciona en mobile (iPhone 12)
- Funciona en tablet (iPad)

❌ **No debe pasar:**
- Input no se actualiza
- Calendario no se cierra
- Días están fuera de formato
- Calendario sale del viewport en mobile

### Charts

✅ **Debe pasar:**
- Gráfico se renderiza completamente
- Tooltip aparece al pasar el mouse
- Leyenda se muestra
- Funciona en mobile (iPhone 12)
- Funciona en tablet (iPad)

❌ **No debe pasar:**
- Gráfico no se renderiza
- Tooltip no funciona
- Gráfico se corta en los lados
- Gráfico es demasiado pequeño en mobile

---

## 📊 Checklist de Validación

### DatePicker

- [ ] Default: Seleccionar fecha actualiza input
- [ ] Default: Calendario se cierra después de seleccionar
- [ ] RangeMode: Rango se calcula correctamente
- [ ] MultipleMode: Múltiples fechas se muestran
- [ ] WithConstraints: Fechas fuera de rango están deshabilitadas
- [ ] Disabled: Input está deshabilitado
- [ ] MobileResponsive: Calendario cabe en iPhone 12
- [ ] TabletResponsive: Calendario se muestra en iPad
- [ ] Navegación: Puedes cambiar de mes
- [ ] Click outside: Calendario se cierra

### Charts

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

## 🐛 Troubleshooting

### DatePicker no se actualiza

**Problema:** Selecciono una fecha pero el input no cambia

**Soluciones:**
1. Abre la consola (F12) y busca errores
2. Verifica que estés en la historia "Default"
3. Intenta hacer clic en otro día
4. Recarga Storybook (F5)

### Charts no se renderizan

**Problema:** Veo un área en blanco donde debería estar el gráfico

**Soluciones:**
1. Verifica que estés en la historia correcta (ej: LineChartStory)
2. Abre la consola (F12) y busca errores
3. Intenta cambiar el viewport
4. Recarga Storybook (F5)

### Problemas en mobile

**Problema:** Componente no se ve bien en iPhone 12

**Soluciones:**
1. Verifica que hayas seleccionado "iPhone 12" en Viewport
2. Intenta hacer zoom out (Ctrl+- o Cmd+-)
3. Intenta cambiar la orientación (si es posible)
4. Verifica que el componente tenga media queries

---

## 📝 Documentar Resultados

Cuando completes las pruebas, documenta:

1. **Fecha:** [Hoy]
2. **Navegador:** [Chrome, Safari, Firefox, etc.]
3. **Dispositivo:** [Desktop, iPhone 12, iPad, etc.]
4. **Resultados:**
   - DatePicker: ___ / 10 pruebas pasaron
   - Charts: ___ / 10 pruebas pasaron
5. **Problemas encontrados:** [Listar aquí]

---

## ✅ Conclusión

Cuando todas las pruebas pasen, el componente está **listo para producción**.

**Estado Actual:** 🚀 LISTO PARA PROBAR

