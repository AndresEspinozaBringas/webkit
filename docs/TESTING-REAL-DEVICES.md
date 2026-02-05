# Pruebas en Dispositivos Reales

## Cómo Acceder a Storybook desde Dispositivos Reales

### Requisitos
- Storybook corriendo en tu máquina (`npm run dev`)
- Dispositivo móvil o tablet en la misma red WiFi
- Dirección IP de tu máquina

### Paso 1: Obtener tu Dirección IP

#### En macOS (Terminal)
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

Busca algo como: `inet 192.168.1.100`

#### En Windows (PowerShell)
```powershell
ipconfig
```

Busca "IPv4 Address" en la sección de tu red WiFi

#### En Linux (Terminal)
```bash
hostname -I
```

### Paso 2: Acceder desde el Dispositivo

1. En tu dispositivo móvil, abre el navegador
2. Ingresa: `http://TU_IP:6006`
   - Ejemplo: `http://192.168.1.100:6006`
3. Presiona Enter

### Paso 3: Navegar a los Componentes

1. En Storybook, ve a: **Components > DatePicker** o **Components > Charts**
2. Selecciona la historia que quieres probar

---

## Pruebas en iPhone/iPad

### Acceso
1. Conecta tu iPhone/iPad a la misma WiFi
2. Abre Safari
3. Ingresa: `http://TU_IP:6006`

### Pruebas Específicas para DatePicker

#### Test 1: Seleccionar Fecha (Single Mode)
1. Abre: Components > DatePicker > Default
2. Toca el input
3. **Esperado:** Calendario se abre
4. Toca un día
5. **Esperado:** 
   - Input se actualiza con la fecha
   - Calendario se cierra
   - Fecha se muestra en formato correcto

#### Test 2: Rango de Fechas
1. Abre: Components > DatePicker > RangeMode
2. Toca el input
3. Toca un día (fecha inicio)
4. Toca otro día (fecha fin)
5. **Esperado:**
   - Input muestra: `fecha1 → fecha2`
   - Calendario se cierra

#### Test 3: Múltiples Fechas
1. Abre: Components > DatePicker > MultipleMode
2. Toca el input
3. Toca varios días
4. Toca fuera del calendario
5. **Esperado:**
   - Input muestra: `fecha1, fecha2, fecha3`
   - Puedes deseleccionar tocando nuevamente

#### Test 4: Responsividad
1. Abre: Components > DatePicker > MobileResponsive
2. Toca el input
3. **Esperado:**
   - Calendario cabe completamente en pantalla
   - Botones son lo suficientemente grandes para tocar
   - Texto es legible

### Pruebas Específicas para Charts

#### Test 1: LineChart
1. Abre: Components > Charts > LineChartStory
2. Observa que se renderiza el gráfico
3. Toca sobre los puntos de datos
4. **Esperado:**
   - Gráfico se muestra completamente
   - Tooltip aparece al tocar
   - Leyenda es visible

#### Test 2: BarChart
1. Abre: Components > Charts > BarChartStory
2. Observa que se renderiza el gráfico
3. Toca sobre las barras
4. **Esperado:**
   - Gráfico se muestra completamente
   - Tooltip aparece al tocar
   - Colores son diferentes para cada serie

#### Test 3: PieChart
1. Abre: Components > Charts > PieChartStory
2. Observa que se renderiza el gráfico
3. Toca sobre los segmentos
4. **Esperado:**
   - Gráfico se muestra completamente
   - Tooltip aparece al tocar
   - Segmentos tienen colores diferentes

#### Test 4: Responsividad
1. Abre: Components > Charts > MobileResponsive
2. Observa que los gráficos se apilan verticalmente
3. Toca sobre los gráficos
4. **Esperado:**
   - Gráficos se apilan verticalmente
   - Todos son interactivos
   - Tooltip funciona con touch

---

## Pruebas en Android

### Acceso
1. Conecta tu dispositivo Android a la misma WiFi
2. Abre Chrome o Firefox
3. Ingresa: `http://TU_IP:6006`

### Pruebas Específicas

Las pruebas son similares a iPhone/iPad:

#### DatePicker
- Seleccionar fecha
- Rango de fechas
- Múltiples fechas
- Responsividad

#### Charts
- Renderización de gráficos
- Interactividad con touch
- Responsividad

---

## Checklist de Pruebas en Dispositivos Reales

### iPhone/iPad

#### DatePicker
- [ ] Seleccionar fecha actualiza input
- [ ] Calendario se cierra después de seleccionar
- [ ] Rango se calcula correctamente
- [ ] Múltiples fechas se muestran
- [ ] Calendario cabe en pantalla
- [ ] Botones son lo suficientemente grandes
- [ ] Texto es legible
- [ ] Puedes cambiar de mes
- [ ] Click fuera cierra calendario

#### Charts
- [ ] LineChart se renderiza
- [ ] BarChart se renderiza
- [ ] PieChart se renderiza
- [ ] AreaChart se renderiza
- [ ] Tooltip funciona con touch
- [ ] Leyenda es visible
- [ ] Gráficos se apilan verticalmente
- [ ] Todos son interactivos

### Android

#### DatePicker
- [ ] Seleccionar fecha actualiza input
- [ ] Calendario se cierra después de seleccionar
- [ ] Rango se calcula correctamente
- [ ] Múltiples fechas se muestran
- [ ] Calendario cabe en pantalla
- [ ] Botones son lo suficientemente grandes
- [ ] Texto es legible

#### Charts
- [ ] LineChart se renderiza
- [ ] BarChart se renderiza
- [ ] PieChart se renderiza
- [ ] AreaChart se renderiza
- [ ] Tooltip funciona con touch
- [ ] Gráficos se apilan verticalmente

---

## Problemas Comunes y Soluciones

### Problema: No puedo acceder a Storybook desde el dispositivo

**Soluciones:**
1. Verifica que ambos dispositivos estén en la misma WiFi
2. Verifica que Storybook esté corriendo (`npm run dev`)
3. Verifica que la dirección IP sea correcta
4. Intenta desactivar el firewall temporalmente
5. Intenta con `http://localhost:6006` si estás en la misma máquina

### Problema: Calendario sale del viewport en mobile

**Soluciones:**
1. Verifica que estés usando la historia "MobileResponsive"
2. Intenta cambiar la orientación del dispositivo
3. Intenta hacer zoom out en el navegador (Ctrl+- o Cmd+-)

### Problema: Tooltip no funciona con touch

**Soluciones:**
1. Intenta tocar y mantener presionado
2. Intenta tocar en diferentes puntos del gráfico
3. Verifica que el navegador sea compatible (Chrome, Safari, Firefox)

### Problema: Gráficos se ven pixelados

**Soluciones:**
1. Intenta hacer zoom in en el navegador (Ctrl++ o Cmd++)
2. Intenta cambiar la orientación del dispositivo
3. Intenta en otro navegador

---

## Reporte de Pruebas

Cuando hayas completado las pruebas, documenta:

1. **Dispositivo:** iPhone 12, Samsung Galaxy S21, iPad, etc.
2. **Sistema Operativo:** iOS 15, Android 12, etc.
3. **Navegador:** Safari, Chrome, Firefox, etc.
4. **Componente:** DatePicker o Charts
5. **Historia:** Default, MobileResponsive, etc.
6. **Resultado:** ✅ Pasó o ❌ Falló
7. **Notas:** Cualquier problema o observación

### Ejemplo de Reporte

```
Dispositivo: iPhone 12
SO: iOS 15.4
Navegador: Safari
Componente: DatePicker
Historia: MobileResponsive

Pruebas:
- [x] Seleccionar fecha actualiza input
- [x] Calendario se cierra después de seleccionar
- [x] Calendario cabe en pantalla
- [x] Botones son lo suficientemente grandes
- [x] Texto es legible

Resultado: ✅ PASÓ

Notas: Todo funciona correctamente. Calendario se posiciona bien en pantalla.
```

---

## Conclusión

Las pruebas en dispositivos reales son cruciales para validar la experiencia del usuario. Asegúrate de probar en múltiples dispositivos y navegadores para garantizar compatibilidad.

