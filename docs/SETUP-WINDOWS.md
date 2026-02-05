<!--
Ruta: docs/SETUP-WINDOWS.md
Guía de instalación en Windows
-->

# Setup en Windows 🪟

Guía paso a paso para instalar y usar @oopart.cl/ui-componentes en Windows.

## 📋 Requisitos previos

### 1. Instalar Node.js 18+

**Opción A: Con nvm-windows (recomendado)**

1. Descarga nvm-windows: https://github.com/coreybutler/nvm-windows/releases
2. Ejecuta `nvm-setup.exe`
3. Abre PowerShell o CMD como **Administrador**:

```powershell
# Instalar Node 18
nvm install 18
nvm use 18

# Verificar
node -v  # Debe mostrar v18.x.x
npm -v   # Debe mostrar 9.x.x o superior
```

**Opción B: Instalador oficial**

1. Descarga desde: https://nodejs.org/
2. Ejecuta el instalador `.msi`
3. Reinicia la terminal
4. Verifica:

```powershell
node -v
npm -v
```

### 2. Instalar pnpm

**PowerShell:**

```powershell
npm install -g pnpm

# Verificar
pnpm -v  # Debe mostrar 8.x.x o superior
```

**Si hay error de permisos:**

```powershell
# Ejecutar PowerShell como Administrador
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Reintentar instalación
npm install -g pnpm
```

### 3. Instalar Git

1. Descarga desde: https://git-scm.com/download/win
2. Ejecuta el instalador
3. Configuración recomendada:
   - ✅ Git Bash
   - ✅ Git from the command line
   - ✅ Use Windows' default console

**Verificar:**

```powershell
git --version
```

## 🔐 Configurar acceso a GitHub Packages

### 1. Crear GitHub Personal Access Token (PAT)

1. Ve a: https://github.com/settings/tokens
2. Click en **"Generate new token"** → **"Generate new token (classic)"**
3. Nombre: `ui-kit-npm-access`
4. Permisos necesarios:
   - ✅ `read:packages`
   - ✅ `write:packages` (solo si vas a publicar)
5. Click en **"Generate token"**
6. **¡Copia el token!** (solo se muestra una vez)

### 2. Configurar token localmente

**PowerShell:**

```powershell
# Navega a tu proyecto
cd C:\Users\TU_USUARIO\mi-proyecto

# Crea archivo .npmrc
@"
@oopart.cl:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=TU_TOKEN_AQUI
"@ | Out-File -FilePath .npmrc -Encoding utf8

# Reemplaza TU_TOKEN_AQUI con tu token real
```

**CMD:**

```cmd
cd C:\Users\TU_USUARIO\mi-proyecto

echo @oopart.cl:registry=https://npm.pkg.github.com > .npmrc
echo //npm.pkg.github.com/:_authToken=TU_TOKEN_AQUI >> .npmrc
```

**Git Bash (igual que Mac/Linux):**

```bash
cat > .npmrc << 'EOF'
@oopart.cl:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=TU_TOKEN_AQUI
EOF
```

**Alternativa con variable de entorno:**

1. Buscar "variables de entorno" en Windows
2. Click en **"Variables de entorno"**
3. En **Variables de usuario** → **Nueva**:
   - Nombre: `GITHUB_TOKEN`
   - Valor: `tu_token_aqui`
4. Click en **OK**

En `.npmrc`:

```
@oopart.cl:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

## 📦 Instalar la librería

### En un proyecto existente

**PowerShell/CMD:**

```powershell
cd C:\Users\TU_USUARIO\mi-proyecto
pnpm add @oopart.cl/ui-componentes
```

### En un proyecto nuevo

**PowerShell:**

```powershell
# Crear proyecto con Vite
pnpm create vite mi-app --template react-ts
cd mi-app

# Configurar .npmrc (ver sección anterior)

# Instalar dependencias
pnpm install
pnpm add @oopart.cl/ui-componentes
```

## 🚀 Configuración del proyecto

### 1. Configurar ThemeProvider

```tsx
// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from '@oopart.cl/ui-componentes';
import '@oopart.cl/ui-componentes/styles';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider defaultTheme="default" defaultMode="light">
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
```

### 2. Usar componentes

```tsx
// src/App.tsx
import { useTheme } from '@oopart.cl/ui-componentes';

function App() {
  const { theme, setTheme, mode, toggleMode } = useTheme();

  return (
    <div>
      <h1>Mi App con UI Kit</h1>
      <p>Tema actual: {theme}</p>
      <p>Modo: {mode}</p>
      
      <button onClick={() => setTheme('fintech')}>
        Fintech Theme
      </button>
      <button onClick={toggleMode}>
        Toggle Dark Mode
      </button>
    </div>
  );
}

export default App;
```

### 3. Ejecutar proyecto

```powershell
pnpm dev
```

Abre http://localhost:5173

## 🛠️ Desarrollo de la librería

Si vas a contribuir:

**PowerShell:**

```powershell
# Clonar repositorio
git clone https://github.com/TU_USUARIO/ui-kit.git
cd ui-kit

# Instalar dependencias
pnpm install

# Storybook en desarrollo
pnpm dev

# En otra terminal - tests en watch
pnpm test

# Build
pnpm build
```

## 🐛 Troubleshooting

### Error: "execution of scripts is disabled on this system"

**Solución:**

```powershell
# Ejecutar PowerShell como Administrador
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Reintentar comando
```

### Error: "Unable to authenticate"

**Solución:**
- Verifica el token en `.npmrc`
- Confirma permisos `read:packages` en GitHub
- Regenera el token si es necesario

### pnpm no reconocido

**Solución:**

```powershell
# Reinstalar pnpm globalmente
npm uninstall -g pnpm
npm install -g pnpm

# Reiniciar terminal
```

### Node version incorrecta

**Con nvm-windows:**

```powershell
nvm list
nvm use 18
```

**Sin nvm:**
- Desinstala Node desde Panel de Control
- Reinstala desde nodejs.org

### Rutas largas (error ENAMETOOLONG)

**Solución:**

1. Ejecutar CMD como Administrador:

```cmd
reg add HKLM\SYSTEM\CurrentControlSet\Control\FileSystem /v LongPathsEnabled /t REG_DWORD /d 1 /f
```

2. Reiniciar Windows

### Cache corrupto

**PowerShell:**

```powershell
pnpm store prune
Remove-Item -Recurse -Force node_modules
pnpm install
```

### WSL (Windows Subsystem for Linux)

Si prefieres usar Linux en Windows:

```bash
# Instalar WSL
wsl --install

# Usar Ubuntu
wsl

# Seguir guía de Mac/Linux desde aquí
```

## 📚 Siguientes pasos

- Ver [Guía de Theming](./THEMING.md)
- Leer [Guía de Contribución](../CONTRIBUTING.md)
- Explorar [Storybook](http://localhost:6006)

## 💡 Tips para Windows

### Usar Windows Terminal (recomendado)

1. Instalar desde Microsoft Store: **Windows Terminal**
2. Soporta PowerShell, CMD y Git Bash en pestañas
3. Configuración moderna con temas

### VS Code integrado

```powershell
# Instalar code command (si no funciona)
# VS Code → Ctrl+Shift+P → "Shell Command: Install 'code' command in PATH"

# Abrir proyecto
code .
```

### Atajos útiles

- **Ctrl + T**: Nueva pestaña en Terminal
- **Ctrl + L**: Limpiar terminal
- **Ctrl + Shift + P**: Command Palette en VS Code

### Antivirus y permisos

Si hay problemas con antivirus:
1. Agregar excepción para carpeta `node_modules`
2. Agregar excepción para proceso `node.exe`

---

¿Problemas? Abre un [Issue](https://github.com/TU_USUARIO/ui-kit/issues) 🚀
