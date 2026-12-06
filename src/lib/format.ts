const EDIT = /\[EDITAR[^\]]*\]/g;

/** true si el valor está vacío o aún contiene un marcador [EDITAR]. */
export const isPlaceholder = (v?: string): boolean => !v || v.includes('[EDITAR');

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Escapa el texto y resalta los marcadores [EDITAR] para que sean fáciles de encontrar. */
export const fmt = (s: string): string =>
  escape(s).replace(EDIT, (m) => `<mark class="edit">${m}</mark>`);

/** Prefija una ruta pública con el base path del sitio (necesario en GitHub Pages). */
export const withBase = (path: string): string =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
