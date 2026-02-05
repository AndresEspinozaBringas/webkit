<!--
Ruta: docs/SETUP-MAC.md
Guía de instalación en macOS
-->

# Setup en macOS 🍎

Guía paso a paso para instalar y usar @oopart.cl/ui-componentes en Mac.

## 📋 Requisitos previos

### 1. Instalar Homebrew (si no lo tienes)

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### 2. Instalar Node.js 18+

**Opción A: Con nvm (recomendado)**

```bash
# Instalar nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Cerrar y reabrir terminal, luego:
nvm install 18
nvm use 18
nvm alias default 18
```

**Opción B: Con Homebrew**

```bash
brew install node@18
```

**Verificar instalación:**

```bash
node -v  # Debe mostrar v18.x.x
npm -v   # Debe mostrar 9.x.x o superior
```

### 3. Instalar pnpm

```bash
npm install -g pnpm

# Verificar
pnpm -v  # Debe mostrar 8.x.x o superior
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

```bash
# Navega a tu proyecto
cd tu-proyecto

# Crea archivo .npmrc
cat > .npmrc << 'EOF'
@oopart.cl:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=TU_TOKEN_AQUI
EOF

# Reemplaza TU_TOKEN_AQUI con tu token real
```

**Alternativa con variable de entorno:**

```bash
# Agregar a ~/.zshrc o ~/.bashrc
export GITHUB_TOKEN="tu_token_aqui"

# En .npmrc del proyecto:
cat > .npmrc << 'EOF'
@oopart.cl:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
EOF

# Recargar shell
source ~/.zshrc  # o source ~/.bashrc
```

## 📦 Instalar la librería

### En un proyecto existente

```bash
cd tu-proyecto
pnpm add @oopart.cl/ui-componentes
```

### En un proyecto nuevo

```bash
# Crear proyecto con Vite
pnpm create vite mi-app --template react-ts
cd mi-app

# Configurar .npmrc (ver sección anterior)

# Instalar dependencias + ui-componentes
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

```bash
pnpm dev
```

Abre http://localhost:5173

## 🛠️ Desarrollo de la librería

Si vas a contribuir a la librería:

```bash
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

### Error: "Unable to authenticate need: BASIC realm="GitHub Package Registry""

**Solución:**
- Verifica que tu token tenga permisos `read:packages`
- Confirma que el token esté correctamente en `.npmrc`
- Intenta regenerar el token

### Error: "404 Not Found - GET https://npm.pkg.github.com/@oopart.cl/ui-componentes"

**Solución:**
- El paquete aún no está publicado
- Verifica que tengas acceso al repositorio privado
- Confirma la ortografía del scope `@oopart.cl`

### Node version incorrecta

```bash
# Con nvm
nvm use 18

# Sin nvm - reinstala Node 18
brew uninstall node
brew install node@18
```

### pnpm no encontrado después de instalación

```bash
# Agregar pnpm al PATH
echo 'export PATH="$HOME/.local/share/pnpm:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

### Cache corrupto

```bash
# Limpiar caches
pnpm store prune
rm -rf node_modules
pnpm install
```

## 📚 Siguientes pasos

- Ver [Guía de Theming](./THEMING.md)
- Leer [Guía de Contribución](../CONTRIBUTING.md)
- Explorar [Storybook](http://localhost:6006)

## 💡 Tips para Mac

### Usar terminal integrada de VS Code

```bash
# Instalar code command
# VS Code → Command Palette (Cmd+Shift+P) → "Shell Command: Install 'code' command in PATH"

# Abrir proyecto
code .
```

### Atajos útiles

- **Cmd + T**: Nueva pestaña en Terminal
- **Cmd + K**: Limpiar terminal
- **Cmd + D**: Dividir terminal

### Permisos de ejecución

Si scripts no ejecutan:

```bash
chmod +x scripts/create-component.js
```

---

¿Problemas? Abre un [Issue](https://github.com/TU_USUARIO/ui-kit/issues) 🚀
