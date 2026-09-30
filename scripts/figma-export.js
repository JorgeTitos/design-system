// Script para ejecutar DENTRO de Figma (vía el MCP de Figma, herramienta use_figma)
// en el archivo del design system. Devuelve todas las variables en formato DTCG,
// un objeto por archivo de tokens/. Claude lo usa para sincronizar Figma -> GitHub.
//
// Archivo de Figma: https://www.figma.com/design/7Ixp65rNg0nv2PC05uAPyC/Design-System-%7C-Ui-Kit-Free

const cols = await figma.variables.getLocalVariableCollectionsAsync();
const all = await figma.variables.getLocalVariablesAsync();
const byId = Object.fromEntries(all.map((v) => [v.id, v]));
const hex = (c) => '#' + [c.r, c.g, c.b].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');

// Colección de Figma + nombre de variable -> ruta del token
const pathOf = (col, name) => {
  const p = name.split('/');
  if (col === 'Primitives' && p[0] !== 'font') return ['color', ...p];
  if (col === 'Semantic') return ['color', ...p];
  if (col === 'Typography') return ['typography', ...p];
  return p;
};
const colOf = (id) => cols.find((c) => c.variableIds.includes(id)).name;
const typeOf = (v, path) =>
  v.resolvedType === 'COLOR' ? 'color'
  : v.resolvedType === 'STRING' ? 'fontFamily'
  : path.includes('weight') ? 'fontWeight' : 'dimension';

const out = {};
for (const c of cols) {
  for (const m of c.modes) {
    // Typography tiene un archivo por modo; el resto, uno por colección
    const file = c.name === 'Typography' ? 'typography/' + m.name.toLowerCase() : c.name.toLowerCase();
    const tree = (out[file] = out[file] || {});
    for (const id of c.variableIds) {
      const v = byId[id];
      const path = pathOf(c.name, v.name);
      const val = v.valuesByMode[m.modeId];
      let $value;
      if (val && val.type === 'VARIABLE_ALIAS') {
        const t = byId[val.id];
        $value = '{' + pathOf(colOf(t.id), t.name).join('.') + '}';
      } else if (v.resolvedType === 'COLOR') $value = hex(val);
      else if (v.resolvedType === 'FLOAT') $value = path.includes('weight') ? val : val + 'px';
      else $value = val;
      let node = tree;
      for (const k of path.slice(0, -1)) node = node[k] = node[k] || {};
      node[path[path.length - 1]] = { $type: typeOf(v, path), $value };
    }
  }
}
return out;
