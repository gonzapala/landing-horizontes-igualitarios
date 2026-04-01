# CLAUDE.md — Horizontes Igualitarios Landing Web

Spec de desarrollo para Claude Code. Leer completo antes de escribir código.

---

## Contexto del proyecto

Landing institucional para la **Asociación Civil Horizontes Igualitarios** (Santiago del Estero, Argentina).
ONG con tres áreas de trabajo: Social, Educativa y Deportiva.

**Objetivo de la web:** Presencia institucional clara, captación de voluntarios, futuro botón de donación,
e integración con Instagram y Facebook en etapas posteriores.

**Quién mantiene el contenido:** El desarrollador, editando JSONs en `/public/data/`.
En el futuro se migrará a un backoffice/API — los componentes deben estar preparados para ese cambio.

---

## Stack técnico

```
React 18 + Vite 5
React Router DOM v6         (preparado para rutas futuras, ahora solo "/")
Tailwind CSS v3             (mobile-first, breakpoints: sm:640 md:768 lg:1024 xl:1280)
Deploy: Vercel              (conectado a GitHub, CI automático)
Datos: /public/data/*.json  (fetch estático, sin backend)
Fuentes: Google Fonts       (Fraunces + DM Sans)
```

**No usar:** Next.js, TypeScript (por ahora), librerías de UI (Chakra, MUI, etc.), CSS Modules.
Todo el estilo va en Tailwind. Clases custom solo en `index.css` si es absolutamente necesario.

---

## Estructura de carpetas

```
horizontes-igualitarios/
├── public/
│   ├── data/
│   │   ├── site.json
│   │   ├── nosotros.json
│   │   ├── programas.json
│   │   ├── impacto.json
│   │   ├── contacto.json
│   │   ├── donaciones.json
│   │   └── redes.json
│   └── assets/
│       ├── logos/
│       │   ├── logo_horizontal.png
│       │   ├── logo_horizontal_blanco.png
│       │   └── logo_4096x4096.png
│       ├── programas/       (imágenes de cada área)
│       └── equipo/          (fotos del equipo, futuro)
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css            (CSS vars + Tailwind base)
│   ├── hooks/
│   │   └── useData.js       (hook genérico para fetch de JSONs)
│   ├── utils/
│   │   └── helpers.js       (formatNumber, etc.)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   ├── sections/        (secciones de la página, en orden)
│   │   │   ├── Hero.jsx
│   │   │   ├── Nosotros.jsx
│   │   │   ├── Valores.jsx
│   │   │   ├── Programas.jsx
│   │   │   ├── Impacto.jsx
│   │   │   └── Contacto.jsx
│   │   └── ui/              (componentes reutilizables atómicos)
│   │       ├── Button.jsx
│   │       ├── SectionHeader.jsx
│   │       ├── Card.jsx
│   │       ├── Badge.jsx
│   │       └── LoadingSpinner.jsx
│   └── pages/
│       └── Home.jsx
├── CLAUDE.md                (este archivo)
├── README.md
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## Paleta de colores y design tokens

Definir en `tailwind.config.js` y como CSS vars en `index.css`:

```js
// tailwind.config.js — colors extend
colors: {
  verde: {
    oscuro:  '#0E5E33',   // color institucional principal
    medio:   '#408F59',   // color institucional secundario
    claro:   '#e8f5ee',   // fondos suaves, badges
    hover:   '#0a4a28',   // hover del oscuro
  },
  crema: '#F5F5EE',       // fondo general de página
}
```

```css
/* index.css */
:root {
  --verde-oscuro: #0E5E33;
  --verde-medio:  #408F59;
  --verde-claro:  #e8f5ee;
  --crema:        #F5F5EE;
  --text-dark:    #1a2e1f;
  --text-mid:     #4a6652;
  --text-light:   #7a9985;
}
```

**Regla:** Nunca hardcodear colores de marca en componentes. Siempre usar las clases de Tailwind
extendidas (`bg-verde-oscuro`, `text-verde-medio`, etc.) o las CSS vars.

---

## Tipografía

```css
/* Google Fonts — cargar en index.html */
Fraunces: weights 400, 700 (display/títulos, con itálica)
DM Sans:  weights 400, 500, 600 (cuerpo y UI)
```

```js
// tailwind.config.js — fontFamily extend
fontFamily: {
  display: ['Fraunces', 'Georgia', 'serif'],
  sans:    ['DM Sans', 'system-ui', 'sans-serif'],
}
```

Uso:
- `font-display` → H1, H2, taglines, números de impacto
- `font-sans` → todo lo demás (default de Tailwind)

---

## Hook de datos: `useData`

Crear un hook genérico en `src/hooks/useData.js`:

```js
// Uso esperado en cualquier componente:
const { data, loading, error } = useData('programas')
// Hace fetch a /data/programas.json
// Retorna { data, loading: bool, error }
```

**Reglas del hook:**
- Cachear resultados en memoria durante la sesión (no re-fetchear si ya se cargó)
- En `loading`, mostrar `<LoadingSpinner />` en el componente que lo usa
- En `error`, mostrar mensaje discreto (no romper el layout)
- Preparar para que en el futuro se pueda cambiar la URL base a una API
  (usar variable de entorno `VITE_DATA_BASE_URL`, default `/data`)

---

## Componentes UI atómicos (`/components/ui/`)

### `Button.jsx`
Props: `variant` ('primary' | 'outline' | 'ghost'), `size` ('sm' | 'md' | 'lg'),
`href` (si es link), `onClick`, `disabled`, `loading`, `children`

```
primary  → bg-verde-oscuro text-white hover:bg-verde-hover
outline  → border-2 border-verde-oscuro text-verde-oscuro hover:bg-verde-claro
ghost    → text-verde-oscuro hover:bg-verde-claro
```

### `SectionHeader.jsx`
Props: `label` (texto pequeño arriba), `title`, `description`, `align` ('left' | 'center')

Renderiza el patrón repetido en todas las secciones:
```
[LABEL EN VERDE CHICO]
Título grande en Fraunces
Descripción opcional en gris
```

### `Card.jsx`
Props: `children`, `hover` (bool), `className`
Base: `bg-white rounded-xl border border-verde-oscuro/10 p-6`
Con hover: agrega `transition-all hover:-translate-y-1 hover:shadow-md`

### `Badge.jsx`
Props: `children`, `variant` ('default' | 'outlined')
Pequeña pastilla de texto. Ej: "Social · Educativo · Deportivo"

### `LoadingSpinner.jsx`
Spinner simple en verde-medio. Usado mientras cargan los JSONs.

---

## Secciones (`/components/sections/`)

### `Header.jsx` (layout)
- Logo horizontal en desktop, isotipo en mobile
- Nav links: Nosotros | Programas | Impacto | Contacto
- CTA "Sumate" → scroll a #contacto
- Sticky, `bg-white/95 backdrop-blur-sm`
- Mobile: hamburger menu con drawer lateral (sin librerías, solo useState + CSS)
- Datos desde `site.json` (logo, nombre)

### `Hero.jsx`
- Fondo `bg-verde-oscuro`
- Layout: texto izq + tarjeta de stats der en desktop / stack en mobile
- H1 con `font-display`, texto en blanco, itálica en palabra clave
- Dos botones: primario blanco + outline blanco
- Tarjeta de stats: 3 métricas de `impacto.json` (número + label)
- Los `—` se muestran si el número es 0 o vacío
- Elemento decorativo: círculo abstracto con opacidad baja (puro CSS, sin imagen)
- Datos desde `site.json` + `impacto.json`

### `Nosotros.jsx`
- Fondo blanco
- Grid 2 col desktop / 1 col mobile
- Izquierda: historia (párrafos de `nosotros.json`)
- Derecha: dos cards apiladas — Misión y Visión
  - Card con `border-l-4 border-verde-oscuro bg-verde-claro`
- Si los campos están vacíos, mostrar placeholder visual (no string vacío)
- Datos desde `nosotros.json`

### `Valores.jsx`
- Fondo `bg-crema`
- Grid 4 col desktop / 2 col tablet / 1 col mobile
- Cada valor: icono SVG inline + título + descripción
- Iconos: NO usar emojis. Usar SVG inline simples para los 4 valores
  (manos, balanza, libro, círculo de personas)
- Hover: `hover:-translate-y-1 hover:border-verde-medio`
- Datos desde `nosotros.json → valores`

### `Programas.jsx`
- Fondo blanco
- Grid 3 col desktop / 1 col mobile
- Cada card tiene header coloreado (`bg-verde-oscuro` / `bg-verde-medio` / `bg-verde-claro`)
  - En verde-claro, el texto es verde-oscuro (no blanco)
- Número grande de fondo (01, 02, 03) con opacidad baja — decorativo
- Icono SVG inline (no emoji) en el header
- Body: descripción corta + badge de área
- Si no hay imagen, el header coloreado actúa como placeholder visual
- Datos desde `programas.json`

### `Impacto.jsx`
- Fondo `bg-verde-oscuro`
- Grid 4 col desktop / 2 col mobile
- Cada stat: número grande en `font-display` + label
- Si el número es 0 o vacío → mostrar `—` (no "0")
- Número puede incluir sufijo: "500+", "12", etc. (string en el JSON)
- Cards con `bg-white/10 border border-white/15`
- Datos desde `impacto.json`

### `Contacto.jsx`
- Fondo `bg-crema`
- Grid 2 col desktop / 1 col mobile
- Izquierda: cards de contacto (email, tel, ubicación, redes)
  - Card de redes: badges IG + FB con links desde `contacto.json → redes`
  - Si un campo está vacío, no renderizar esa card
- Derecha: formulario de contacto
  - Campos: nombre, email, asunto (select), mensaje
  - Submit: `preventDefault`, mostrar estado de éxito inline (sin alert())
  - Por ahora no envía a ningún backend — solo simula éxito con mensaje verde
  - Preparado para conectar a Formspree o similar agregando la URL en `site.json`
- Datos desde `contacto.json`

### `Footer.jsx` (layout)
- Fondo `bg-text-dark` (usar el CSS var o color custom en Tailwind)
- Logo blanco + descripción corta
- Links de redes sociales (IG, FB) desde `contacto.json`
- Links secundarios: Nosotros, Programas, Contacto (anclas)
- Copyright dinámico con año actual (`new Date().getFullYear()`)
- Datos desde `site.json` + `contacto.json`

---

## Página principal (`/pages/Home.jsx`)

```jsx
// Orden de renderizado
<Header />
<main>
  <Hero />
  <Nosotros />
  <Valores />
  <Programas />
  <Impacto />
  <Contacto />
</main>
<Footer />
```

Cada sección tiene `id` para navegación por ancla:
`id="nosotros"`, `id="programas"`, `id="impacto"`, `id="contacto"`

---

## Responsive — Mobile First

**Regla estricta:** Escribir estilos mobile primero, luego sobrescribir con `md:` y `lg:`.

Breakpoints clave para este proyecto:
- `< 640px`  → mobile (1 columna, nav hamburger, textos reducidos)
- `640-1024px` → tablet (2 columnas en grids, nav completo)
- `> 1024px`  → desktop (3-4 columnas, layout completo)

**Tipografía responsive:**
```
H1 Hero:       text-3xl → md:text-4xl → lg:text-5xl
H2 Secciones:  text-2xl → md:text-3xl
H3 Cards:      text-lg  → md:text-xl
Body:          text-sm  → md:text-base
```

**Imágenes:** Siempre con `loading="lazy"` y `alt` descriptivo.

---

## Accesibilidad mínima requerida

- Todos los `<img>` tienen `alt`
- Botones con texto descriptivo (no solo íconos sin label)
- Links de navegación con `aria-label` donde corresponda
- Focus visible en todos los elementos interactivos (`focus:ring-2 focus:ring-verde-medio`)
- Contraste mínimo WCAG AA (el verde oscuro sobre blanco lo cumple)
- `<main>`, `<nav>`, `<footer>`, `<section>` con roles semánticos correctos
- Formulario con `<label>` asociado a cada input vía `htmlFor`

---

## Performance

- Todas las imágenes en `/public/assets/` — Vite las sirve estáticas
- Fuentes con `display=swap` en Google Fonts URL
- Los JSONs son pequeños, no hace falta lazy loading de datos
- No instalar librerías pesadas sin justificación

---

## Preparación para Etapas futuras (no implementar ahora, solo considerar)

**Etapa 2 — Galería / Equipo:**
- `nosotros.json → equipo` ya tiene estructura lista
- Agregar sección `Equipo.jsx` cuando haya fotos reales

**Etapa 3 — Redes sociales:**
- `redes.json` está configurado con flag `activo: false`
- Instagram: integrar con Behold.so embed (script tag + web component)
- Facebook: Page Plugin embed oficial de Meta
- Cuando `activo: true`, renderizar la sección `Redes.jsx`

**Etapa 4 — Donaciones:**
- `donaciones.json` con flag `activo: false`
- Cuando `activo: true`, mostrar sección/modal con opciones de pago
- Mercado Pago: link externo. Transferencia: mostrar CBU/alias con botón copiar

**Etapa 5 — Backoffice:**
- El hook `useData` ya usa `VITE_DATA_BASE_URL`
- Cambiar la env var de `/data` a la URL de la API
- Los componentes no necesitan cambios

---

## Convenciones de código

- Componentes: PascalCase, un componente por archivo
- Hooks: camelCase con prefijo `use`
- Props destructuradas en la firma del componente
- No usar `default export` anónimo — siempre nombrar la función
- Comentarios en español (el equipo habla español)
- Strings de UI en español rioplatense
- Fechas y números: formato argentino donde corresponda

---

## Orden de implementación sugerido

1. Scaffolding: `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `main.jsx`
2. Tokens: colores + fuentes en `tailwind.config.js` e `index.css`
3. Hook `useData` + helper `formatNumber`
4. Componentes UI atómicos: `Button`, `SectionHeader`, `Card`, `Badge`, `LoadingSpinner`
5. `Header` + `Footer`
6. Secciones en orden: `Hero` → `Nosotros` → `Valores` → `Programas` → `Impacto` → `Contacto`
7. `Home.jsx` ensamblando todo
8. Revisión mobile (probar en 375px de ancho)
9. `App.jsx` con React Router (ruta "/" → Home)

---

## Lo que NO hacer

- No instalar librerías de iconos (Heroicons, FontAwesome) — usar SVG inline simples
- No usar `px` para tipografía — usar las utilidades de Tailwind (`text-sm`, `text-lg`, etc.)
- No usar `position: fixed` para nada que no sea el Header sticky
- No crear estilos globales en `index.css` salvo los tokens — todo en Tailwind
- No hardcodear textos en los componentes — siempre vienen del JSON
- No mostrar campos vacíos del JSON — siempre condicionar el render
- No usar `alert()` ni `console.log` en el código final
