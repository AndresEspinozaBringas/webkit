# Instrucciones para Pruebas de UI - Fase 3

## Fecha: Febrero 5, 2026
## Objetivo: Ejecutar pruebas de UI web y mobile para validar DatePicker y Charts

---

## 🚀 Cómo Ejecutar Storybook

### Paso 1: Iniciar Storybook
```bash
npm run dev
```

**Resultado esperado:**
- Storybook se abre en http://localhost:6006
- Puedes ver todos los componentes y sus variantes

### Paso 2: Navegar a DatePicker
1. En el panel izquierdo, busca "DatePicker"
2. Haz clic en "Default"
3. Verifica que:
   - El input se muestra correctamente
   - Al hacer clic en el input, se abre el calendario
   - Al seleccionar una fecha, aparece en el input
   - El calendario se cierra después de seleccionar

### Paso 3: Navegar a Charts
1. En el panel izquierdo, busca "Charts"
2. Haz clic en "LineChart"
3. Verifica que:
   - El gráfico se muestra correctamente
   - Los datos se renderizan
   - El tooltip funciona al pasar el mouse
   - La leyenda se muestra

### Paso 4: Probar en Mobile
1. En Storybook, haz clic en el icono de "Viewport" (esquina superior derecha)
2. Selecciona "iPhone 12" o "iPad"
3. Verifica que:
   - DatePicker se adapta al tamaño de pantalla
   - Charts se adapta al tamaño de pantalla
   - Los elementos son clickeables

---

## 📸 Capturar Screenshots

### Para DatePicker
1. Abre DatePicker en Storybook
2. Captura screenshot del input
3. Haz clic en el input para abrir el calendario
4. Captura screenshot del calendario
5. Selecciona una fecha
6. Captura screenshot del input con la fecha seleccionada

### Para Charts
1. Abre LineChart en Storybook
2. Captura screenshot del gráfico
3. Pasa el mouse sobre el gráfico
4. Captura screenshot del tooltip
5. Abre BarChart, PieChart, AreaChart
6. Captura screenshot de cada uno

---

## 🔍 Verificar Errores en la Consola

### Paso 1: Abrir Developer Tools
- En Chrome/Firefox: F12 o Cmd+Option+I (Mac)
- Haz clic en la pestaña "Console"

### Paso 2: Buscar Errores
- Busca mensajes de error en rojo
- Busca warnings en amarillo
- Anota cualquier error relacionado con DatePicker o Charts

### Paso 3: Reproducir el Problema
1. Abre DatePicker
2. Selecciona una fecha
3. Verifica si hay errores en la consola
4. Repite para Charts

---

## 📋 Checklist de Validación

### DatePicker
- [ ] Input se muestra correctamente
- [ ] Calendario se abre al hacer clic en el input
- [ ] Días se muestran correctamente
- [ ] Seleccionar una fecha actualiza el input
- [ ] Calendario se cierra después de seleccionar
- [ ] Navegación de meses funciona
- [ ] Modo range funciona
- [ ] Modo multiple funciona
- [ ] Funciona en mobile
- [ ] No hay errores en la consola

### Charts
- [ ] LineChart se muestra correctamente
- [ ] BarChart se muestra correctamente
- [ ] PieChart se muestra correctamente
- [ ] AreaChart se muestra correctamente
- [ ] Tooltip funciona al pasar el mouse
- [ ] Leyenda se muestra
- [ ] Grid se muestra
- [ ] Funciona en mobile
- [ ] No hay errores en la consola

---

## 🐛 Problemas Conocidos

### DatePicker
**Problema:** Fecha no se muestra después de seleccionar
**Síntoma:** Usuario selecciona fecha pero no aparece en el input
**Causa:** Problema de sincronización entre el estado del componente y el input
**Solución:** Revisar sincronización de props y estado

### Charts
**Problema:** Gráficos no se renderizan
**Síntoma:** No se ve nada en la pantalla
**Causa:** Posible problema con ResponsiveContainer o dimensiones
**Solución:** Revisar configuración de recharts y dimensiones del contenedor

---

## 📝 Cómo Reportar Problemas

### Formato de Reporte
```
**Componente:** [DatePicker/Charts]
**Problema:** [Descripción del problema]
**Síntoma:** [Qué se ve en la pantalla]
**Pasos para Reproducir:**
1. [Paso 1]
2. [Paso 2]
3. [Paso 3]
**Resultado Esperado:** [Qué debería pasar]
**Resultado Actual:** [Qué está pasando]
**Errores en Consola:** [Copiar errores de la consola]
**Screenshots:** [Adjuntar screenshots]
```

---

## 🎯 Próximos Pasos

### Después de Validar en Storybook
1. [ ] Ejecutar pruebas de UI web
2. [ ] Ejecutar pruebas de UI mobile
3. [ ] Validar accesibilidad
4. [ ] Certificación final

### Si Encuentras Problemas
1. [ ] Reportar el problema usando el formato anterior
2. [ ] Crear un test para reproducir el problema
3. [ ] Implementar la corrección
4. [ ] Re-ejecutar las pruebas

---

## 💡 Tips

### Para DatePicker
- Prueba seleccionar múltiples fechas en modo "multiple"
- Prueba seleccionar un rango en modo "range"
- Prueba con fechas deshabilitadas
- Prueba con restricciones de fecha (minDate, maxDate)

### Para Charts
- Prueba con diferentes tipos de datos
- Prueba con datos vacíos
- Prueba con datos grandes (>1000 puntos)
- Prueba con diferentes colores

---

## 📞 Soporte

Si encuentras problemas:
1. Revisa la consola del navegador para errores
2. Verifica que los datos se están pasando correctamente
3. Intenta reproducir el problema en un test
4. Reporta el problema con el formato anterior

---

**Instrucciones Creadas:** Febrero 5, 2026
**Próxima Revisión:** Febrero 6, 2026

