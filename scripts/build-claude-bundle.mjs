// Empaqueta la librería para el Design System de Claude:
//   components/bundle.js  -> un script clásico que asigna window.DS (React/ReactDOM vienen del marco)
//   components/bundle.css -> estilos de los componentes + variables de tipografía
// Uso: node scripts/build-claude-bundle.mjs <carpeta-salida>
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const out = process.argv[2] ?? 'claude-ds';
fs.mkdirSync(path.join(out, 'components'), { recursive: true });

// react, react-dom y react/jsx-runtime se resuelven a los globales del marco
const globals = {
  name: 'react-globals',
  setup(b) {
    b.onResolve({ filter: /^(react|react-dom|react-dom\/client|react\/jsx-runtime)$/ }, (a) => ({ path: a.path, namespace: 'g' }));
    b.onLoad({ filter: /.*/, namespace: 'g' }, (a) => ({
      contents: a.path === 'react/jsx-runtime'
        ? `const R = window.React; const j = (t, p, k) => { const { children, ...r } = p || {}; return children === undefined ? R.createElement(t, k === undefined ? r : { ...r, key: k }) : R.createElement(t, k === undefined ? r : { ...r, key: k }, ...(Array.isArray(children) ? children : [children])); }; export const jsx = j; export const jsxs = j; export const Fragment = R.Fragment;`
        : a.path.startsWith('react-dom') ? 'module.exports = window.ReactDOM;' : 'module.exports = window.React;',
      loader: 'js',
    }));
  },
};

const res = await build({
  entryPoints: ['src/index.ts'],
  bundle: true, format: 'iife', globalName: 'DS', minify: true, write: false,
  outdir: path.join(out, 'components'), entryNames: 'bundle',
  loader: { '.module.css': 'local-css', '.json': 'json' },
  define: { 'process.env.NODE_ENV': '"production"' },
  plugins: [globals], logLevel: 'warning',
});

for (const f of res.outputFiles) {
  let text = f.text;
  if (f.path.endsWith('.js')) {
    const exported = [...fs.readFileSync('src/index.ts', 'utf8').matchAll(/export \{ ([^}]+) \}/g)]
      .flatMap((m) => m[1].split(',').map((s) => s.trim()).filter((s) => /^[A-Z]/.test(s) && !s.startsWith('type ')));
    const header = { format: 4, namespace: 'DS', components: exported.filter((n) => n !== 'Field').map((name) => ({ name })) };
    text = `/* @ds-bundle: ${JSON.stringify(header)} */\n` + text.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
    fs.writeFileSync(path.join(out, 'components/bundle.js'), text);
  } else if (f.path.endsWith('.css')) {
    // Variables que el Design System no genera (tipografía responsive, pesos, familia) + estilos globales
    const extra = ['build/css/typography-desktop.css', 'build/css/typography-tablet.css', 'build/css/typography-mobile.css']
      .map((p) => fs.readFileSync(p, 'utf8').replace(/\/\*\*[\s\S]*?\*\/\n?/g, '')).join('\n');
    const weights = ':root {\n  --font-family-base: Poppins;\n  --font-weight-light: 300;\n  --font-weight-regular: 400;\n  --font-weight-medium: 500;\n  --font-weight-semibold: 600;\n  --font-weight-bold: 700;\n}\n';
    const global = fs.readFileSync('src/styles/global.css', 'utf8').replace(/@import[^;]+;\n?/g, '');
    fs.writeFileSync(path.join(out, 'components/bundle.css'), weights + extra + '\n' + global + '\n' + text);
  }
}
console.log('✔ bundle.js', (fs.statSync(path.join(out, 'components/bundle.js')).size / 1024).toFixed(0) + ' KB');
