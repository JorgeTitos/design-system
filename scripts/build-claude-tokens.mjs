// Convierte tokens/*.json (DTCG) al tokens.json que lee el Design System de Claude (listas con nota de uso).
// Uso: node scripts/build-claude-tokens.mjs <carpeta-salida>
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const out = process.argv[2] ?? 'claude-ds';
const read = (f) => JSON.parse(fs.readFileSync(`tokens/${f}.json`, 'utf8'));
const flat = (obj, pre = []) => Object.entries(obj).flatMap(([k, v]) => (v && v.$value !== undefined ? [[[...pre, k], v]] : v && typeof v === 'object' ? flat(v, [...pre, k]) : []));
const name = (p) => p.join('-');
const alias = (v) => (typeof v === 'string' && v.startsWith('{') ? `{${v.slice(1, -1).replace(/\./g, '-')}}` : v);

const semantic = flat(read('semantic'));
const usedBy = {};
for (const [p, t] of semantic) { const a = alias(t.$value); if (a.startsWith('{')) (usedBy[a.slice(1, -1)] ??= []).push(name(p)); }

const semUsage = {
  'color-text-primary': 'Texto principal sobre bg-page y bg-subtle.', 'color-text-secondary': 'Texto de apoyo: descripciones, valores de tabla secundarios.',
  'color-text-tertiary': 'Placeholders, fechas, migas de pan, iconos inactivos. OJO: 2,4:1 sobre blanco, no pasa AA como texto.',
  'color-text-on-brand': 'Texto e iconos sobre bg-brand / bg-action-*.', 'color-text-link': 'Enlaces de texto (Link).', 'color-text-link-hover': 'Enlace al pasar el ratón.', 'color-text-link-pressed': 'Enlace al pulsar.',
  'color-text-action-default': 'Texto e iconos de acciones sin fondo (Button secondary/text, pestaña activa).', 'color-text-action-hover': 'Hover de acciones de texto: oscurece un paso.', 'color-text-action-pressed': 'Acción de texto pulsada.',
  'color-text-disabled': 'Texto de controles deshabilitados (exento de contraste).',
  'color-bg-page': 'Fondo de página, tarjetas, inputs, modales.', 'color-bg-subtle': 'Fondos suaves: cabecera de tabla, filas alternas, hover de listas, tags.', 'color-bg-disabled': 'Fondo de controles deshabilitados.',
  'color-bg-brand': 'Superficies de marca: avatar, bloques destacados.', 'color-bg-action-default': 'Fondo del Button main, selección en listas, casillas marcadas.', 'color-bg-action-hover': 'Hover del Button main (oscurece).', 'color-bg-action-pressed': 'Button main pulsado.',
  'color-bg-overlay': 'Capa oscura detrás de Modal y Drawer.',
  'color-border-default': 'Borde de casillas y radios; borde de inputs al pasar el ratón.', 'color-border-subtle': 'Borde de inputs, selects y cajas de texto.', 'color-border-action-default': 'Borde de Button secondary e inputs enfocados.',
  'color-border-action-hover': 'Hover de bordes de acción.', 'color-border-action-pressed': 'Borde de acción pulsado.', 'color-border-disabled': 'Borde de controles deshabilitados.', 'color-border-error-subtle': 'Borde de error en controles deshabilitados.', 'color-border-focus': 'Anillo de foco de teclado (2px).',
  'color-divider-default': 'Separadores, pistas de slider/progress, fondo de Tabs.',
  'color-status-error': 'Errores: borde, icono y mensaje de error.', 'color-status-warning': 'Avisos. Como texto no pasa contraste: solo iconos y fondos.', 'color-status-success': 'Éxito. Como texto no pasa contraste: solo iconos y fondos.',
  'color-icon-rating-active': 'Estrella llena en Rating.', 'color-icon-rating-inactive': 'Estrella vacía en Rating.',
};

const colorTokens = [];
for (const [p, t] of flat(read('primitives')).filter(([p]) => p[0] === 'color')) {
  const n = name(p);
  colorTokens.push({ name: n, value: t.$value, usage: `Primitivo: no usar directamente.${usedBy[n] ? ' Alimenta a ' + usedBy[n].join(', ') + '.' : ' Sin uso (huérfano).'}` });
}
for (const [p, t] of semantic) { const n = name(p); colorTokens.push({ name: n, value: alias(t.$value), usage: semUsage[n] ?? 'Token semántico.' }); }

const dims = read('dimensions');
const spacing = flat(dims.space).map(([p, t]) => ({ name: `space-${p[0]}`, value: t.$value, usage: `Espaciado de ${t.$value} (escala de 4). Paddings, gaps y márgenes.` }));
const radiusUsage = { none: 'Sin redondeo.', xs: 'Inputs, selects, tags, tooltips.', sm: 'Botones, casillas, tarjetas pequeñas.', md: 'Modales, calendario, tarjetas.', lg: 'Superficies grandes.', xl: 'Elementos de menú de cabecera.', full: 'Pastillas, avatares, badges, toggles.' };
const radius = flat(dims.radius).map(([p, t]) => ({ name: `radius-${p[0]}`, value: t.$value, usage: radiusUsage[p[0]] }));
const shadowUsage = { xs: 'Elevación mínima.', sm: 'Tirador del toggle y slider, notificaciones.', md: 'Menús desplegables, calendario, tooltips, tarjetas elevadas.', lg: 'Modales, drawers y pop-ups.', inset: 'Input enfocado.' };
const shadow = Object.entries(read('effects').shadow).map(([k, t]) => {
  const v = t.$value; const s = [v.inset ? 'inset' : '', v.offsetX, v.offsetY, v.blur, v.spread, v.color].filter(Boolean).join(' ');
  return { name: `shadow-${k}`, value: s, usage: shadowUsage[k] };
});

const typ = (m) => read(`typography/${m}`).typography;
const d = typ('desktop'), tb = typ('tablet'), mo = typ('mobile');
const W = { light: 300, regular: 400, medium: 500, semibold: 600, bold: 700 };
const w = (v) => W[v.replace(/[{}]/g, '').split('.').pop()];
const headings = ['h1', 'h2', 'h3', 'h4'].map((h) => ({
  name: `heading-${h}`, fontSize: d.heading[h].size.$value, lineHeight: d.heading[h]['line-height'].$value, fontWeight: w(d.heading[h].weight.$value),
  usage: `Figma: Heading/${h.toUpperCase()}. Tablet ${tb.heading[h].size.$value}/${tb.heading[h]['line-height'].$value}, móvil ${mo.heading[h].size.$value}/${mo.heading[h]['line-height'].$value} (automático con las variables --typography-heading-${h}-*).`,
  sample: 'El sistema de diseño es la fuente de verdad',
}));
const bodyDefs = [['body-l', 'l', 400], ['body-m', 'm', 300], ['body-m-regular', 'm', 400], ['body-s', 's', 300], ['body-s-regular', 's', 400], ['body-xs', 'xs', 400]];
const body = bodyDefs.map(([n, k, fw]) => ({ name: n, fontSize: d.body[k].size.$value, lineHeight: d.body[k]['line-height'].$value, fontWeight: fw, usage: `Figma: Body/${n.replace('body-', '').toUpperCase()}.` }));

let sha = ''; try { sha = execSync('git rev-parse --short HEAD').toString().trim(); } catch {}
const tokens = {
  name: 'Design System Jorge', version: 1,
  meta: { source: 'github', repo: 'JorgeTitos/desingsystem_test', ref: `main@${sha}`, paths: { tokens: ['tokens/'], docs: ['README.md', 'docs/', 'src/components/'] }, synced: new Date().toISOString().slice(0, 10) },
  color: { themes: [{ id: 'light', name: 'Claro' }], tokens: colorTokens },
  type: { fonts: [], families: { sans: 'Poppins, system-ui, sans-serif' }, groups: [{ name: 'Titulares', family: 'sans', styles: headings }, { name: 'Texto', family: 'sans', styles: body }] },
  spacing: { tokens: spacing }, radius: { tokens: radius }, shadow: { tokens: shadow },
};
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'tokens.json'), JSON.stringify(tokens, null, 2) + '\n');
console.log(`✔ tokens.json: ${colorTokens.length} colores, ${headings.length + body.length} estilos, ${spacing.length} espacios, ${radius.length} radios, ${shadow.length} sombras`);
