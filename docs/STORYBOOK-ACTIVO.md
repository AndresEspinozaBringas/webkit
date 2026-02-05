# 🚀 Storybook Activo - Febrero 5, 2026

## ✅ Estado: STORYBOOK CORRIENDO

**URL:** http://localhost:6006

---

## 📋 Cómo Acceder

### Opción 1: Navegador Web
1. Abre tu navegador web
2. Ve a: **http://localhost:6006**
3. Verás la interfaz de Storybook con todos los componentes

### Opción 2: Desde la Terminal
```bash
# Si quieres ver el estado del proceso
npm run dev
```

---

## 🎯 Componentes para Validar

### ✅ Componentes Completados (Validar Primero)

#### 1. **DatePicker**
- **Ubicación en Storybook:** Components → DatePicker
- **Stories Disponibles:**
  - Default (Selección de fecha única)
  - RangeMode (Selección de rango)
  - MultipleMode (Selección múltiple)
  - WithConstraints (Con restricciones)
  - Disabled (Estado deshabilitado)
  - MobileResponsive (Vista móvil)
  - TabletResponsive (Vista tablet)

**Qué Validar:**
- [ ] Input se muestra correctamente
- [ ] Calendario se abre al hacer clic
- [ ] Seleccionar fecha actualiza el input
- [ ] Calendario se cierra después de seleccionar
- [ ] Navegación de meses funciona
- [ ] Modo range funciona
- [ ] Modo multiple funciona
- [ ] Funciona en mobile (iPhone 12)
- [ ] Funciona en tablet (iPad)

#### 2. **Charts**
- **Ubicación en Storybook:** Components → Charts
- **Stories Disponibles:**
  - LineChart (Gráfico de líneas)
  - BarChart (Gráfico de barras)
  - PieChart (Gráfico de pie)
  - AreaChart (Gráfico de área)

**Qué Validar:**
- [ ] LineChart se muestra correctamente
- [ ] BarChart se muestra correctamente
- [ ] PieChart se muestra correctamente
- [ ] AreaChart se muestra correctamente
- [ ] Tooltip funciona al pasar el mouse
- [ ] Leyenda se muestra
- [ ] Grid se muestra
- [ ] Funciona en mobile
- [ ] Funciona en tablet

#### 3. **Form**
- **Ubicación en Storybook:** Components → Form
- **Stories Disponibles:**
  - Default (Formulario básico)
  - WithValidation (Con validación)
  - MultiStep (Multi-paso)
  - FieldArrays (Campos dinámicos)

**Qué Validar:**
- [ ] Formulario se renderiza correctamente
- [ ] Campos se actualizan al escribir
- [ ] Validación funciona
- [ ] Errores se muestran correctamente
- [ ] Submit funciona
- [ ] Reset funciona
- [ ] Funciona en mobile

---

## 🔍 Cómo Usar Storybook

### 1. Navegar por Componentes
- En el panel izquierdo, verás una lista de componentes
- Haz clic en un componente para verlo
- Haz clic en una story para ver una variante específica

### 2. Ver Diferentes Viewports
- En la esquina superior derecha, haz clic en el icono de "Viewport"
- Selecciona diferentes tamaños de pantalla:
  - Desktop (1280x720)
  - Tablet (iPad - 768x1024)
  - Mobile (iPhone 12 - 390x844)

### 3. Inspeccionar Elementos
- Abre Developer Tools (F12)
- Inspecciona los elementos para ver la estructura HTML
- Revisa la consola para errores

### 4. Probar Interactividad
- Haz clic en botones
- Escribe en inputs
- Abre/cierra dropdowns
- Verifica que todo funciona correctamente

---

## 📸 Capturar Screenshots

### Para DatePicker
1. Abre DatePicker → Default
2. Captura screenshot del input
3. Haz clic en el input para abrir el calendario
4. Captura screenshot del calendario
5. Selecciona una fecha
6. Captura screenshot del input con la fecha seleccionada

### Para Charts
1. Abre Charts → LineChart
2. Captura screenshot del gráfico
3. Pasa el mouse sobre el gráfico
4. Captura screenshot del tooltip
5. Abre BarChart, PieChart, AreaChart
6. Captura screenshot de cada uno

### Para Form
1. Abre Form → Default
2. Captura screenshot del formulario
3. Escribe en los campos
4. Captura screenshot con valores
5. Abre Form → WithValidation
6. Intenta enviar sin llenar campos
7. Captura screenshot con errores

---

## 🐛 Verificar Errores en Consola

### Paso 1: Abrir Developer Tools
- En Chrome/Firefox: F12 o Cmd+Option+I (Mac)
- Haz clic en la pestaña "Console"

### Paso 2: Buscar Errores
- Busca mensajes de error en rojo
- Busca warnings en amarillo
- Anota cualquier error relacionado con DatePicker, Charts o Form

### Paso 3: Reproducir el Problema
1. Abre DatePicker
2. Selecciona una fecha
3. Verifica si hay errores en la consola
4. Repite para Charts y Form

---

## 📊 Checklist de Validación

### DatePicker ✅
- [ ] Input se muestra correctamente
- [ ] Calendario se abre al hacer clic en el input
- [ ] Días se muestran correctamente
- [ ] Seleccionar una fecha actualiza el input
- [ ] Calendario se cierra después de seleccionar
- [ ] Navegación de meses funciona (← →)
- [ ] Modo range funciona
- [ ] Modo multiple funciona
- [ ] Funciona en mobile (iPhone 12)
- [ ] Funciona en tablet (iPad)
- [ ] No hay errores en la consola

### Charts ✅
- [ ] LineChart se muestra correctamente
- [ ] BarChart se muestra correctamente
- [ ] PieChart se muestra correctamente
- [ ] AreaChart se muestra correctamente
- [ ] Tooltip funciona al pasar el mouse
- [ ] Leyenda se muestra
- [ ] Grid se muestra
- [ ] Funciona en mobile (iPhone 12)
- [ ] Funciona en tablet (iPad)
- [ ] No hay errores en la consola

### Form ✅
- [ ] Formulario se renderiza correctamente
- [ ] Campos se actualizan al escribir
- [ ] Validación funciona
- [ ] Errores se muestran correctamente
- [ ] Submit funciona
- [ ] Reset funciona
- [ ] Funciona en mobile (iPhone 12)
- [ ] Funciona en tablet (iPad)
- [ ] No hay errores en la consola

---

## 🎯 Próximos Pasos

### Después de Validar en Storybook
1. [ ] Ejecutar pruebas de UI web
2. [ ] Ejecutar pruebas de UI mobile
3. [ ] Validar accesibilidad
4. [ ] Certificación final

### Si Encuentras Problemas
1. [ ] Reportar el problema
2. [ ] Crear un test para reproducir el problema
3. [ ] Implementar la corrección
4. [ ] Re-ejecutar las pruebas

---

## 💡 Tips Útiles

### Para DatePicker
- Prueba seleccionar múltiples fechas en modo "multiple"
- Prueba seleccionar un rango en modo "range"
- Prueba con fechas deshabilitadas
- Prueba con restricciones de fecha (minDate, maxDate)
- Prueba en mobile (iPhone 12, iPad)

### Para Charts
- Prueba con diferentes tipos de datos
- Prueba con datos vacíos
- Prueba con datos grandes (>1000 puntos)
- Prueba con diferentes colores
- Prueba en mobile (iPhone 12, iPad)

### Para Form
- Prueba llenar todos los campos
- Prueba dejar campos vacíos
- Prueba con datos inválidos
- Prueba el botón reset
- Prueba en mobile (iPhone 12, iPad)

---

## 📞 Información de Contacto

Para más información:
- Revisar documentos en `docs/`
- Ejecutar tests: `npm run test -- --run`
- Ejecutar tests con UI: `npm run test:ui`

---

## 🚀 Cómo Detener Storybook

Cuando termines de validar, puedes detener Storybook:

```bash
# Presiona Ctrl+C en la terminal donde está corriendo Storybook
```

O desde Kiro:
- Usa el comando para detener el proceso

---

**Storybook Iniciado:** Febrero 5, 2026
**URL:** http://localhost:6006
**Estado:** ✅ CORRIENDO

