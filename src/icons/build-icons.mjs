// Convierte raw.json (SVG exportados de Figma) en un módulo TypeScript.
// Los colores se eliminan para que cada icono herede el color del texto (currentColor).
import fs from 'node:fs';
const raw = JSON.parse(fs.readFileSync(new URL('./raw.json', import.meta.url)));
const out = {};
for (const [name, svg] of Object.entries(raw)) {
  const viewBox = svg.match(/viewBox="([^"]+)"/)[1];
  const body = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/ fill="#[0-9A-Fa-f]{6}"/g, '');
  out[name] = { viewBox, body };
}
const ts = `// Generado por build-icons.mjs a partir de los iconos de Figma. No editar a mano.\n` +
  `export const iconData = ${JSON.stringify(out, null, 0)} as const;\n` +
  `export type IconName = keyof typeof iconData;\n`;
fs.writeFileSync(new URL('./iconData.ts', import.meta.url), ts);
console.log(`✔ ${Object.keys(out).length} iconos generados`);
