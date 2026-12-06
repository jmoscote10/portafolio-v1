# Portafolio · Jesús Moscote

Portafolio profesional en español: desarrollo de páginas web y software a la medida, bases de datos, arquitectura en la nube e inteligencia de negocios.

- **Stack:** [Astro 5](https://astro.build) + [Tailwind CSS 4](https://tailwindcss.com), sitio 100 % estático.
- **Responsive**, **modo oscuro** (respeta la preferencia del sistema y recuerda la elección), **accesible** (WCAG 2.1 AA) y con **SEO básico** (meta tags, Open Graph, JSON-LD, sitemap y robots.txt).
- Sin dependencias de JavaScript en el cliente más allá de ~2 KB para el menú, el tema y el formulario.

---

## 1. Requisitos

- Node.js 18.20+ (recomendado 22 LTS)
- npm

## 2. Uso local

```bash
npm install       # instala dependencias
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run build     # genera el sitio estático en ./dist
npm run preview   # sirve ./dist para revisarlo antes de publicar
```

## 3. Personalizar el contenido

Todo el texto editable vive en **dos archivos**; no hace falta tocar los componentes.

| Archivo | Qué contiene |
|---|---|
| `src/data/site.ts` | Nombre, semestre, ciudad, disponibilidad, idiomas, correo, LinkedIn, GitHub, WhatsApp y endpoint del formulario |
| `src/data/content.ts` | Competencias, servicios, **proyectos**, pasos del proceso y tecnologías |

### Marcadores `[EDITAR]`

Cualquier texto que contenga `[EDITAR...]` se muestra **resaltado en amarillo** en el sitio para que sea fácil de encontrar, y nunca se convierte en enlace. Busca todos los pendientes con:

```bash
grep -rn "\[EDITAR" src/
```

Antes de publicar, el sitio no debería tener ningún marcador visible.

### Proyectos

Cada proyecto en `src/data/content.ts` tiene esta forma:

```ts
{
  title: 'Sistema de reservas para un consultorio',
  category: 'Software a la medida',
  context: 'Proyecto académico',
  problem: 'Las citas se agendaban por WhatsApp y se cruzaban horarios.',
  solution: 'Aplicación web con calendario, confirmación por correo y panel de administración.',
  stack: ['Astro', 'PostgreSQL', 'Vercel'],
  result: 'Cero citas duplicadas durante el piloto de 4 semanas.',
  repo: 'https://github.com/usuario/reservas',  // opcional
  demo: 'https://reservas.vercel.app',          // opcional
}
```

Puedes agregar o quitar tarjetas libremente; la cuadrícula se ajusta sola.

### Formulario de contacto

El sitio es estático, así que el formulario necesita un servicio externo **o** usa el correo como respaldo:

1. **Con Formspree (recomendado):** crea un formulario gratis en <https://formspree.io>, copia la URL (`https://formspree.io/f/xxxxxx`) en `formEndpoint` dentro de `src/data/site.ts`.
2. **Sin servicio:** deja `formEndpoint: ''` y define tu correo en `contact.email`; al enviar, se abrirá el cliente de correo del visitante con el mensaje redactado.

### Colores y tipografía

Los colores son variables CSS en `src/styles/global.css` (bloques `:root` para claro y `.dark` para oscuro). Si los cambias, verifica que el contraste siga siendo ≥ 4.5:1 (por ejemplo con <https://webaim.org/resources/contrastchecker/>).

Las fuentes (Inter y JetBrains Mono) se sirven desde el propio sitio vía `@fontsource`, sin llamadas a Google Fonts.

## 4. Estructura

```
portafolio/
├─ .github/workflows/deploy.yml   # Despliegue automático a GitHub Pages
├─ public/favicon.svg
├─ src/
│  ├─ components/                 # Una sección = un componente
│  │  ├─ Header.astro             # Navegación, menú móvil, tema
│  │  ├─ Hero.astro               # Propuesta de valor
│  │  ├─ About.astro              # Sobre mí y competencias
│  │  ├─ Services.astro
│  │  ├─ Projects.astro + ProjectCard.astro
│  │  ├─ Process.astro
│  │  ├─ Tech.astro
│  │  ├─ Contact.astro            # Canales y formulario
│  │  ├─ Footer.astro
│  │  ├─ SectionHeading.astro
│  │  └─ Icon.astro               # Iconos SVG en línea
│  ├─ data/
│  │  ├─ site.ts                  # Datos personales y de contacto
│  │  └─ content.ts               # Contenido de las secciones
│  ├─ layouts/Base.astro          # <head>, SEO, JSON-LD, script de tema
│  ├─ lib/format.ts               # Utilidades (marcadores, base path)
│  ├─ pages/
│  │  ├─ index.astro
│  │  └─ robots.txt.ts
│  └─ styles/global.css           # Tailwind + tokens de diseño
├─ astro.config.mjs
└─ package.json
```

## 5. Despliegue

El sitio usa dos variables de entorno en tiempo de compilación (ver `astro.config.mjs`):

| Variable | Para qué sirve | Ejemplo |
|---|---|---|
| `SITE_URL` | URL pública (canonical, sitemap, Open Graph) | `https://usuario.github.io` |
| `BASE_PATH` | Subcarpeta donde vive el sitio | `/portafolio` o `/` |

### Opción A · GitHub Pages (automático con GitHub Actions)

1. Crea un repositorio en GitHub y sube el proyecto:
   ```bash
   git init
   git add .
   git commit -m "Portafolio inicial"
   git branch -M main
   git remote add origin https://github.com/USUARIO/REPO.git
   git push -u origin main
   ```
2. En GitHub ve a **Settings → Pages → Build and deployment → Source** y elige **GitHub Actions**.
3. El flujo `.github/workflows/deploy.yml` compila y publica en cada `push` a `main`. Calcula `SITE_URL` y `BASE_PATH` solo:
   - Repo llamado `USUARIO.github.io` → se publica en `https://USUARIO.github.io/`
   - Cualquier otro nombre → `https://USUARIO.github.io/REPO/`
4. Revisa el avance en la pestaña **Actions**. Al terminar, la URL aparece en Settings → Pages.

**Dominio propio en GitHub Pages:** configúralo en Settings → Pages → Custom domain y, en el workflow, cambia `SITE_URL` por tu dominio y `BASE_PATH` por `/`.

### Opción B · Vercel

1. Sube el proyecto a GitHub (paso 1 de la opción A).
2. En <https://vercel.com/new> importa el repositorio. Vercel detecta Astro automáticamente (build `npm run build`, salida `dist`).
3. En **Settings → Environment Variables** agrega `SITE_URL` con tu URL final (ej. `https://jesus-moscote.vercel.app`). No definas `BASE_PATH`.
4. Cada `push` a `main` publica una nueva versión; cada pull request genera una vista previa.

> Si usas Vercel, puedes borrar `.github/workflows/deploy.yml`.

## 6. Accesibilidad y calidad

- HTML semántico con landmarks (`header`, `nav`, `main`, `footer`), un solo `h1` y jerarquía de encabezados correcta.
- Enlace "Saltar al contenido", foco visible en todos los elementos interactivos y navegación completa con teclado (el menú móvil se cierra con `Esc`).
- Contraste de color AA en ambos temas.
- Formulario con etiquetas, mensajes de error asociados (`aria-describedby`, `aria-invalid`) y estado anunciado (`aria-live`).
- Respeta `prefers-reduced-motion` y `prefers-color-scheme`.
- Recomendado antes de publicar: auditoría de Lighthouse en Chrome DevTools y revisión con [WAVE](https://wave.webaim.org/).

## 7. Pendiente antes de publicar

- [ ] Reemplazar todos los `[EDITAR]` en `src/data/site.ts` y `src/data/content.ts`.
- [ ] Ajustar la lista de tecnologías para que refleje solo lo que dominas.
- [ ] Configurar el formulario (Formspree o correo).
- [ ] (Opcional) Agregar una imagen `public/og.png` de 1200×630 y referenciarla con `og:image` en `src/layouts/Base.astro` para mejores vistas previas al compartir el enlace.
