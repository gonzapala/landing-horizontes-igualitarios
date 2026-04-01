# Horizontes Igualitarios — Landing Web

## Stack
- React + Vite
- Tailwind CSS
- Deploy: Vercel (conectar repo GitHub)
- Datos: `/public/data/*.json`

## Comandos
```bash
npm install
npm run dev      # desarrollo local
npm run build    # build para producción
npm run preview  # previsualizar build
```

## Estructura de datos (`/public/data/`)

| Archivo | Estado | Pendiente |
|---------|--------|-----------|
| `site.json` | ✅ Base completa | Tagline definitivo |
| `nosotros.json` | ⚠️ Incompleto | Historia, Misión, Visión, Equipo |
| `programas.json` | ⚠️ Incompleto | Descripciones de cada área |
| `impacto.json` | ⚠️ Incompleto | Números reales |
| `contacto.json` | ⚠️ Incompleto | Email, tel, dirección, redes |
| `donaciones.json` | ⏸️ Desactivado | CBU/alias o link MP cuando estén listos |
| `redes.json` | ⏸️ Desactivado | Usuario IG, Page FB, Behold feed ID |

## Contenido pendiente de completar

### nosotros.json
- [ ] Historia de la asociación (3-5 párrafos)
- [ ] Misión (1-2 oraciones)
- [ ] Visión (1-2 oraciones)
- [ ] Datos del equipo (nombre, rol, foto)

### programas.json
- [ ] Descripción corta Área Social (1 oración)
- [ ] Descripción larga Área Social (2-3 párrafos)
- [ ] Descripción corta Área Educativa
- [ ] Descripción larga Área Educativa
- [ ] Descripción corta Área Deportiva
- [ ] Descripción larga Área Deportiva
- [ ] Fotos de cada área (`/public/assets/programas/`)

### impacto.json
- [ ] Familias/personas acompañadas
- [ ] Años de trayectoria
- [ ] Cantidad de voluntarios
- [ ] Actividades/eventos realizados

### contacto.json
- [ ] Email institucional
- [ ] Teléfono / WhatsApp
- [ ] Dirección física (si corresponde)
- [ ] @instagram
- [ ] URL Facebook Page
- [ ] Horarios de atención

### Logos (ya disponibles)
- [x] `logo_horizontal.png`
- [x] `logo_horizontal_blanco.png`
- [x] `logo_4096x4096.png` (cuadrado)
- [ ] Copiar a `/public/assets/logos/`

## Roadmap de etapas

### Etapa 1 — Base institucional (MVP) 🚀
- [x] Estructura de proyecto
- [x] JSONs base
- [ ] Header + Nav
- [ ] Hero
- [ ] Nosotros / Misión
- [ ] Valores
- [ ] Programas
- [ ] Impacto (números)
- [ ] Contacto
- [ ] Footer

### Etapa 2 — Credibilidad
- [ ] Galería de fotos
- [ ] Equipo
- [ ] Testimonios

### Etapa 3 — Redes sociales
- [ ] Feed Instagram (Behold.so)
- [ ] Facebook Page Plugin
- [ ] Botón flotante WhatsApp

### Etapa 4 — Conversión
- [ ] Formulario de voluntariado
- [ ] Botón de donación
- [ ] Newsletter

### Etapa 5 — Backoffice
- [ ] CMS propio o headless (TBD)
- [ ] Migrar JSONs a API

## Integración Instagram/Facebook

**Instagram feed:**
1. Crear cuenta en https://behold.so
2. Conectar cuenta de Instagram
3. Copiar Feed ID en `redes.json → instagram.behold_feed_id`
4. Cambiar `activo: true`

**Facebook Page Plugin:**
1. Obtener URL de la Page
2. Completar `redes.json → facebook.page_url`
3. Cambiar `activo: true`
