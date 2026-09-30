# Design tokens

Tokens del design system, exportados desde Figma en formato estándar **W3C DTCG** y transformados con **Style Dictionary**.

## Estructura

```
tokens/                 ← Copia de las variables de Figma (se regenera, no se edita)
  primitives.json       Paleta en bruto, fuente y pesos. No se usan directamente.
  semantic.json         Colores con intención: text, bg, border, status…
  dimensions.json       Espaciados y radios
  typography/
    desktop.json        Tamaños de titulares y cuerpo por modo
    tablet.json
    mobile.json

build/                  ← GENERADO. No se edita a mano.
  css/index.css         Importa este en tus proyectos
  js/tokens.js          Tokens para JavaScript
  json/tokens.json      Lista plana, útil para herramientas e IA
```

## Uso

```bash
npm install      # solo la primera vez
npm run build    # regenera build/ a partir de tokens/
```

Abre `preview.html` en el navegador para ver los tokens aplicados.

## Reglas

1. **Figma es la fuente de verdad.** Los valores se cambian en las variables de Figma, nunca en `tokens/` a mano.
2. Para llevar los cambios aquí, se pide a Claude "sincroniza los tokens" (ver `CLAUDE.md`).
3. En los productos se usan **solo tokens semánticos** (`--color-text-primary`), nunca primitivos (`--color-gray-900`).
