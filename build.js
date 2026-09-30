// Convierte los tokens JSON (formato DTCG) en CSS y JS.
// Se ejecuta con: npm run build
import StyleDictionary from 'style-dictionary';

const BASE = ['tokens/primitives.json', 'tokens/semantic.json', 'tokens/dimensions.json', 'tokens/effects.json'];

// Tablet y Mobile se envuelven en un media query para que la tipografía sea responsive.
const BREAKPOINTS = {
  desktop: null,
  tablet: '(max-width: 1024px)',
  mobile: '(max-width: 640px)',
};

// Sombras: igual que la transformación estándar, pero conservando "inset" en las sombras interiores
StyleDictionary.registerTransform({
  name: 'shadow/css/shorthand-inset',
  type: 'value',
  transitive: true,
  filter: (t) => (t.$type ?? t.type) === 'shadow',
  transform: (t) => {
    const v = t.$value ?? t.value;
    const one = (s) => typeof s === 'string' ? s
      : [s.inset ? 'inset' : '', s.offsetX, s.offsetY, s.blur, s.spread, s.color].filter(Boolean).join(' ');
    return Array.isArray(v) ? v.map(one).join(', ') : one(v);
  },
});
const CSS_TRANSFORMS = StyleDictionary.hooks.transformGroups.css
  .filter((t) => t !== 'shadow/css/shorthand')
  .concat('shadow/css/shorthand-inset');

StyleDictionary.registerFormat({
  name: 'css/responsive-variables',
  format: ({ dictionary, options }) => {
    const lines = dictionary.allTokens
      .map((t) => `  --${t.name}: ${options.outputReferences && t.original.$value.toString().startsWith('{')
        ? `var(--${t.original.$value.slice(1, -1).replace(/\./g, '-')})`
        : t.$value};`)
      .join('\n');
    const block = `:root {\n${lines}\n}`;
    return options.media ? `@media ${options.media} {\n${block.replace(/^/gm, '  ')}\n}\n` : `${block}\n`;
  },
});

// 1) Colores, espaciados y radios
const core = new StyleDictionary({
  source: BASE,
  usesDtcg: true,
  platforms: {
    css: {
      transforms: CSS_TRANSFORMS,
      buildPath: 'build/css/',
      files: [{ destination: 'tokens.css', format: 'css/variables', options: { outputReferences: true } }],
    },
    js: {
      transformGroup: 'js',
      buildPath: 'build/js/',
      files: [{ destination: 'tokens.js', format: 'javascript/es6' }],
    },
    json: {
      transformGroup: 'js',
      buildPath: 'build/json/',
      files: [{ destination: 'tokens.json', format: 'json/flat' }],
    },
  },
});
await core.buildAllPlatforms();

// 2) Tipografía: un archivo por modo (Desktop, Tablet, Mobile)
for (const [mode, media] of Object.entries(BREAKPOINTS)) {
  const sd = new StyleDictionary({
    source: [...BASE, `tokens/typography/${mode}.json`],
    usesDtcg: true,
    log: { verbosity: 'silent' },
    platforms: {
      css: {
        transformGroup: 'css',
        buildPath: 'build/css/',
        files: [{
          destination: `typography-${mode}.css`,
          format: 'css/responsive-variables',
          filter: (t) => t.path[0] === 'typography',
          options: { media, outputReferences: true },
        }],
      },
    },
  });
  await sd.buildAllPlatforms();
}

// 3) Un único archivo que importa todo en el orden correcto
import fs from 'node:fs';
fs.writeFileSync('build/css/index.css', [
  '/* Importa este archivo en tu proyecto. Generado automáticamente. */',
  "@import './tokens.css';",
  "@import './typography-desktop.css';",
  "@import './typography-tablet.css';",
  "@import './typography-mobile.css';",
  '',
].join('\n'));

console.log('\n✔ Tokens generados en la carpeta build/');
