# 🌐 Portafolio Web — Melvitap.Dev

Sitio personal de una sola página para presentar el perfil, las habilidades, los proyectos y los datos de contacto de **Melva Suárez**, estudiante de Desarrollo de Software en la Escuela Politécnica Nacional (Quito, Ecuador).

Identidad visual: tema oscuro tecnológico, acentos neón cian/violeta, gradientes, glassmorphism, sombras con glow, fondo animado de circuitos y red de nodos en Canvas 2D, y micro-interacciones.

> **Repositorio:** [github.com/MelvaSuarez29/Portafolio_Web](https://github.com/MelvaSuarez29/Portafolio_Web.git)

---

## 👩‍💻 Autora

- **Nombre:** Melva Suárez
- **Marca:** Melvitap.Dev
- **Rol:** Estudiante de Desarrollo de Software y Desarrolladora Frontend Creativa
- **Institución:** Escuela Politécnica Nacional
- **Ubicación:** Quito, Ecuador
- **GitHub:** [@MelvaSuarez29](https://github.com/MelvaSuarez29)
- **LinkedIn:** [Melva Suárez](https://www.linkedin.com/in/melvasu%C3%A1rez/)
- **Repositorio del proyecto:** [Portafolio_Web](https://github.com/MelvaSuarez29/Portafolio_Web.git)

---

## ✨ Vista general

- Landing page responsive en español.
- Secciones de inicio, sobre mí, habilidades, proyectos y contacto.
- Fondo tecnológico animado con Canvas 2D y respaldo CSS.
- Formulario de contacto validado en el cliente.
- Metadatos SEO, Open Graph, Twitter Card, JSON-LD y manifiesto web.
- Accesibilidad cuidada: navegación por teclado, foco visible, skip-link y reducción de movimiento.

---

## 🧰 Tecnologías implementadas

### Lenguajes

- **JavaScript (ES2020+)**
- **JSX**
- **HTML5**
- **CSS3**
- **JSON**
- **Markdown**

### Frameworks y herramientas

| Tecnología | Versión | Uso |
|---|---:|---|
| React | 19.2.6 | Interfaz y componentes |
| Vite | 8.0.13 | Servidor de desarrollo y build |
| Tailwind CSS | 3.4.17 | Utilidades y sistema de diseño |
| PostCSS | 8.4.49 | Procesamiento de CSS |
| Autoprefixer | 10.4.20 | Compatibilidad entre navegadores |
| ESLint | 10.3.0 | Análisis estático del código |
| Firebase | 13.4.0 | SDK web para Firestore |
| Firestore | Cloud | Almacenamiento de mensajes de contacto |
| Canvas 2D | API del navegador | Fondo animado sin librerías externas |
| Google Fonts | Plus Jakarta Sans | Tipografía principal |

### Librerías principales

- **react** y **react-dom**: base de la aplicación.
- **firebase**: inicialización del proyecto y escritura en Firestore.
- **react-icons**: iconografía SVG.
- **react-router**: instalado para futuras rutas; la landing actual no utiliza un router.
- **@vitejs/plugin-react**: integración de React con Vite.
- **eslint-plugin-react-hooks** y **eslint-plugin-react-refresh**: reglas para hooks y HMR.

> El fondo no usa WebGL ni librerías de animación: está implementado con Canvas 2D puro y CSS.

---

## ✅ Requisitos

- **Node.js:** `^20.19.0` o `>=22.12.0`
- **npm:** 10 o superior
- Navegador moderno con soporte para ES modules, Canvas 2D y `prefers-reduced-motion`

Comprobar versiones:

```bash
node -v
npm -v
```

---

## 🚀 Pasos de ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/MelvaSuarez29/Portafolio_Web.git
cd Portafolio_Web
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar en desarrollo

```bash
npm run dev
```

Abre la URL que muestra Vite en la terminal, normalmente `http://localhost:5173`.

### 4. Compilar para producción

```bash
npm run build
```

El resultado se genera en `dist/`.

### 5. Previsualizar la build

```bash
npm run preview
```

### 6. Verificar el código

```bash
npm run lint
```

### 7. Variables de entorno de Firebase

La configuración de Firebase **no se guarda en el código**. Copia `.env.example` a `.env.local` y completa los valores:

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

`.env.local` está ignorado por Git. Para Netlify, agrega esas mismas variables en **Site configuration → Environment variables** y vuelve a desplegar.

> Las variables `VITE_*` se incluyen en el bundle del navegador. La configuración web de Firebase no es un secreto; la seguridad depende de las reglas de Firestore. Nunca pongas claves de cuenta de servicio, contraseñas ni secretos privados en variables `VITE_*`.

---

## 📜 Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con HMR |
| `npm run build` | Genera la versión optimizada en `dist/` |
| `npm run preview` | Sirve localmente la build de producción |
| `npm run lint` | Ejecuta ESLint sobre el proyecto |

---

## 📁 Estructura de carpetas

```text
Portafolio_Web/
├── .env.example
├── .firebaserc
├── .gitignore
├── README.md
├── eslint.config.js
├── firebase.json
├── firestore.rules
├── index.html
├── netlify.toml
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── public/
│   ├── cv-melva-suarez.pdf
│   ├── favicon.svg
│   ├── icon-1.svg
│   ├── icon-2.svg
│   ├── icon-4.svg
│   ├── icon-5.svg
│   ├── og-cover.jpg
│   └── site.webmanifest
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── assets/
    │   ├── 1-Perfil.jpg
    │   ├── 2-img.jpg
    │   ├── 3-img.avif
    │   ├── 4-img.avif
    │   ├── 5-img.avif
    │   ├── 6-img.avif
    │   ├── 7-img.avif
    │   ├── 8-img.avif
    │   └── 9-img.avif
    ├── components/
    │   ├── about/About.jsx
    │   ├── background/TechBackground.jsx
    │   ├── contact/Contact.jsx
    │   ├── footer/Footer.jsx
    │   ├── header/Header.jsx
    │   ├── main/Main.jsx
    │   ├── project/Project.jsx
    │   └── ui/
    │       ├── BackToTop.jsx
    │       ├── Counter.jsx
    │       ├── Reveal.jsx
    │       └── ScrollProgress.jsx
    ├── data/site.js
    ├── js/
    │   ├── contact-service.js
    │   ├── firebase.js
    │   └── tech-background.js
    └── pages/
        ├── Dashboard.jsx
        ├── Landing.jsx
        ├── Login.jsx
        ├── NotFound.jsx
        └── Register.jsx
```

> `src/pages/` contiene vistas de ejemplo que **no están conectadas** a la landing actual. La aplicación principal se monta desde `src/main.jsx` y se compone en `src/App.jsx`.

---

## 🧩 Secciones del sitio

- **Inicio:** presentación principal, rol, enlaces sociales y llamadas a la acción.
- **Sobre mí:** trayectoria, enfoque de trabajo y métricas personales.
- **Habilidades:** tecnologías y chips secundarios.
- **Proyectos:** tarjetas con filtros, enlaces a demo y repositorio.
- **Contacto:** información directa y formulario con validación, envío a Firestore y estados de guardado.
- **Footer:** navegación secundaria, redes y créditos.

---

## 🎨 Personalización

### Contenido editable

Casi todo el contenido vive en **`src/data/site.js`**:

- `PROFILE`: nombre, marca, ubicación, enlaces sociales y ruta del CV.
- `NAV_LINKS`: secciones de navegación.
- `SOCIALS`: redes con usuario e icono.
- `HERO_METRICS` y `ABOUT_METRICS`: métricas y contadores.
- `SKILLS` y `SECONDARY_CHIPS`: catálogo de tecnologías.
- `PROJECTS` y `PROJECT_FILTERS`: proyectos, categorías y enlaces.
- `CONTACT_INFO`: datos de contacto rápido.

### Imágenes

- **Avatar:** `src/assets/1-Perfil.jpg` (idealmente 600×600 px, WebP/AVIF). Actualmente mide 150×150 px; se recomienda subir una versión de mayor resolución.
- **Miniaturas:** archivos en `src/assets/` (`2-img.jpg`, `4-img.avif`, `5-img.avif`, `6-img.avif`, `8-img.avif`, `9-img.avif`). Mantén la misma proporción o ajusta `width`/`height` en `PROJECTS`.
- **Portada social:** `public/og-cover.jpg` (1200×630 px).
- Conserva `loading="lazy"`, `decoding="async"` y las dimensiones declaradas para evitar CLS.

### CV

Sustituye `public/cv-melva-suarez.pdf` por el currículum real. El botón «Descargar CV» ya apunta a `/cv-melva-suarez.pdf` con el atributo `download`.

### Enlaces

- GitHub, LinkedIn, Threads, YouTube y Pinterest están centralizados en `PROFILE` (`src/data/site.js`).
- Los enlaces «Ver Demo / Ver Prototipo / Ver Ejecutable» sin URL pública se muestran como **“Próximamente”** para evitar enlaces rotos. Cuando exista la URL, asígnala en `demoLink` dentro de `PROJECTS`.
- «Privacidad», «Términos» y «Colofón» del pie son marcadores deshabilitados a la espera de páginas reales.

---

## 🔥 Formulario de contacto y Firestore

El formulario de la sección **«Envíame un mensaje»** guarda cada envío en Firestore:

- **Proyecto:** `melvitap-s`
- **Colección:** `contactMessages`
- **Inicialización:** `src/js/firebase.js`
- **Guardado:** `src/js/contact-service.js`
- **Formulario:** `src/components/contact/Contact.jsx`

Cada documento contiene:

```json
{
  "name": "Nombre de la persona",
  "email": "correo@ejemplo.com",
  "subject": "Asunto del mensaje",
  "message": "Contenido del mensaje",
  "createdAt": "timestamp del servidor",
  "status": "nuevo",
  "source": "portafolio-web",
  "page": "/"
}
```

La configuración se lee desde variables `VITE_FIREBASE_*` (`.env.local` en desarrollo y variables de entorno en Netlify). Las reglas de seguridad están en `firestore.rules` y permiten únicamente **crear** mensajes validados desde el formulario; la lectura, edición y eliminación quedan bloqueadas desde el cliente.

Para desplegar las reglas:

```bash
npx firebase-tools@latest login
npx firebase-tools@latest use melvitap-s
npx firebase-tools@latest deploy --only firestore:rules
```

> Si vas a consultar los mensajes desde un panel administrativo, hazlo con Firebase Console o con una cuenta de servicio segura; no habilites lectura pública en las reglas.

### Solución de problemas del formulario

Si al enviar el formulario aparece un error de permisos (`permission-denied`) o de configuración:

1. **Publicar las reglas de Firestore:** asegúrate de que las reglas de `firestore.rules` (colección `contactMessages`) estén desplegadas en el proyecto `melvitap-s` (configurado en `.firebaserc`) ejecutando `firebase deploy --only firestore:rules`, o copiando el contenido de `firestore.rules` en **Firebase Console → Firestore Database → Reglas → Publicar**.
2. **Configurar variables en Netlify:** verifica que las 6 variables `VITE_FIREBASE_*` estén cargadas en **Netlify → Site configuration → Environment variables** y luego ejecuta **Clear cache and deploy site** para regenerar el bundle con esos valores.
3. **Verificar la base de datos:** confirma en **Firebase Console → Firestore Database** que la base de datos exista y esté creada en el proyecto `melvitap-s`.

---

## 🌌 Fondo tecnológico

El fondo vive en `src/js/tech-background.js` y se monta desde `src/components/background/TechBackground.jsx`. Usa un único `<canvas id="tech-bg">` y combina:

1. Base y viñeta en CSS (`.tech-bg`), con rejilla estática de respaldo.
2. Rejilla PCB y pistas de circuito con ángulos de 45°.
3. Pulsos cian/violeta que recorren las pistas con estela.
4. Red de partículas (60–100 nodos en escritorio, 30–40 en móvil) con conexiones y reacción al cursor.
5. Lluvia de código sutil, solo en pantallas anchas.
6. Fragmentos de código flotantes, solo en pantallas anchas de alta calidad.

Todo se ajusta desde el objeto **`CONFIG`** al inicio de `src/js/tech-background.js`:

- `CONFIG.rejilla`: separación, opacidad y desplazamiento por scroll.
- `CONFIG.circuito`: cantidad de pistas, longitud y opacidad.
- `CONFIG.pulsos`: cantidad, velocidad, estela y espera aleatoria.
- `CONFIG.red`: nodos, distancia de conexión, radio/fuerza del mouse y velocidades.
- `CONFIG.codigo` y `CONFIG.snippets`: columnas, tamaño, opacidad y ancho mínimo.
- `CONFIG.parallax` y `CONFIG.rendimiento`: intensidad del parallax, DPR, FPS y umbral de degradación.

Para desactivar una capa por separado, edita su bandera antes de montar el componente:

```js
CONFIG.codigo.activo = false;
CONFIG.snippets.activo = false;
CONFIG.pulsos.activo = false;
CONFIG.red.activo = false;
CONFIG.circuito.activo = false;
CONFIG.rejilla.activo = false;
```

Si desactivas `circuito`, también conviene desactivar `pulsos` porque los pulsos necesitan sus pistas. La malla de luz atmosférica del `main` se conserva para dar profundidad detrás del contenido.

---

## ♿ Accesibilidad y rendimiento

- Skip-link, `aria-expanded`/`aria-controls` en el menú móvil, cierre con `Esc` y clic fuera.
- Scroll-spy con `aria-current="page"`, foco visible global y objetivos táctiles de al menos 44 px.
- Formulario con `label`, `aria-invalid` y mensajes de error asociados.
- Imágenes con `alt` real, dimensiones, `loading="lazy"` y avatar con `fetchPriority="high"`.
- Fondo Canvas 2D: `prefers-reduced-motion` (frame estático), pausa con `visibilitychange`, DPR con tope de 2, `ResizeObserver` con debounce, cantidad de nodos por área, 30 fps y menos capas en móvil, y degradación automática si baja de ~40 fps durante 2 s.
- Fallback sin canvas o sin JavaScript: gradiente profundo y rejilla CSS estática; el canvas es `aria-hidden` y `pointer-events: none`, y se cancelan rAF y listeners al desmontar.
- Tailwind compilado con purga, fuente única con `display=swap`, iconos SVG y JS modular.

---

## 🔎 SEO

`index.html` incluye título, descripción, keywords, autor, robots, Open Graph, Twitter Card, `theme-color`, favicon, manifiesto y JSON-LD `Person` con los perfiles sociales reales. Actualiza `og:image`/`og:url` con el dominio final al desplegar.

---

## ☁️ Despliegue

Sitio publicado: **https://melvitaps.netlify.app**

El proyecto incluye `netlify.toml` con Node 22, instalación de dependencias de desarrollo, build de Vite, redirección de SPA, cabeceras de seguridad y caché para los assets:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"
  NPM_FLAGS = "--include=dev"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Para actualizar el sitio, haz `git push` a `main` si el repositorio está conectado a Netlify, o ejecuta:

```bash
netlify deploy --build --prod
```

También puede desplegarse en Vercel, GitHub Pages o cualquier hosting estático. En GitHub Pages puede ser necesario ajustar `base` en `vite.config.js` si el sitio se publica en una subruta.

---

## 🤝 Contribuciones

Este es un proyecto personal de portafolio. Si encuentras un error o quieres sugerir una mejora, puedes abrir un issue o un pull request en el repositorio.

---

## 📄 Licencia y derechos

No se incluye una licencia de uso abierto. Todo el contenido, el diseño y el código están protegidos:

© 2026 Melva Suárez. Todos los derechos reservados.
