# Mi Primer Proyecto Android 🤖

Proyecto Android desarrollado con **React Native + Expo** que cumple todos los requisitos del enunciado sin necesidad de Android Studio.

---

## ✅ Requisitos cumplidos

| Requisito | Estado |
|---|---|
| Soporte 4 idiomas (ES, EN, FR, DE) | ✅ |
| Imagen de fondo con nine-patch equivalente | ✅ |
| Soporte múltiples tamaños de pantalla | ✅ |
| Soporte orientación vertical y horizontal | ✅ |

---

## 📁 Estructura del proyecto

```
MiPrimerProyectoAndroid/
├── app/
│   ├── _layout.js          # Configuración de navegación
│   └── index.js            # Pantalla principal
├── assets/
│   └── background.png      # Imagen de fondo (reemplaza el nine-patch)
├── constants/
│   └── i18n.js             # Traducciones: ES, EN, FR, DE
├── app.json                # Configuración de Expo
├── babel.config.js
├── package.json
└── README.md
```

---

## 🚀 Instalación paso a paso (SIN Android Studio)

### Paso 1 — Instalar Node.js
Descarga e instala Node.js desde: https://nodejs.org (versión LTS recomendada)

Verifica la instalación:
```bash
node --version
npm --version
```

### Paso 2 — Instalar Expo CLI
```bash
npm install -g expo-cli
```

### Paso 3 — Clonar el repositorio (cuando lo subas a GitHub)
```bash
git clone https://github.com/TU_USUARIO/mi-primer-proyecto-android.git
cd mi-primer-proyecto-android
```

O si tienes los archivos localmente:
```bash
cd MiPrimerProyectoAndroid
```

### Paso 4 — Instalar dependencias
```bash
npm install
```

### Paso 5 — Agregar la imagen de fondo
Coloca la imagen `background.png` (la imagen del robot Android en el cielo) dentro de la carpeta `assets/`.

---

## ▶️ Cómo ejecutar la app

### Opción A — En el navegador web 🌐
```bash
npx expo start --web
```
Se abrirá automáticamente en tu navegador en `http://localhost:8081`

### Opción B — En tu celular Android 📱 (recomendado para ver el resultado real)
1. Instala la app **Expo Go** desde Google Play Store
2. Ejecuta:
   ```bash
   npx expo start
   ```
3. Escanea el código QR con la cámara o con Expo Go

### Opción C — En tu celular iOS 🍎
1. Instala **Expo Go** desde App Store
2. Ejecuta `npx expo start`
3. Escanea el QR con la cámara

---

## 🌍 Idiomas soportados

El idioma se detecta automáticamente según la configuración del dispositivo.
También puedes cambiarlo manualmente tocando el botón de idioma (🌐) en la esquina superior derecha.

| Código | Idioma | Bienvenida |
|---|---|---|
| `es` | Español (default) | Bienvenido |
| `en` | Inglés | Welcome |
| `fr` | Francés | Bienvenue |
| `de` | Alemán | Willkommen |

---

## 🖼️ Imagen de fondo (equivalente al nine-patch)

En Android nativo, los archivos `.9.png` (nine-patch) definen zonas estirables de una imagen.
En Expo/React Native, esto se logra con `resizeMode="cover"` en el componente `ImageBackground`, que:

- Escala la imagen para cubrir toda la pantalla
- Mantiene la proporción correcta
- Funciona en cualquier tamaño de pantalla o tableta

---

## 📤 Subir a GitHub

```bash
# Dentro de la carpeta del proyecto
git init
cp gitignore.txt .gitignore
git add .
git commit -m "Mi primer proyecto Android con Expo"

# Crear repo en github.com y luego:
git remote add origin https://github.com/TU_USUARIO/mi-primer-proyecto-android.git
git branch -M main
git push -u origin main
```

---

## 📱 Pantallas soportadas

La app es completamente responsiva y se adapta a:
- 📱 Teléfonos pequeños (portrait y landscape)
- 📱 Teléfonos grandes
- 📟 Tablets 7"
- 📟 Tablets 10"
- 📺 Android TV / pantallas grandes

Los tamaños de fuente y botones escalan automáticamente usando `useWindowDimensions()`.

---

## 🛠️ Tecnologías usadas

- **React Native** — Framework multiplataforma
- **Expo SDK 51** — Toolchain sin Android Studio
- **expo-localization** — Detección automática de idioma del dispositivo
- **i18n-js** — Internacionalización (traducciones)
- **expo-router** — Navegación basada en archivos
