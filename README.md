# Design tokens

Tokens del design system, exportados desde Figma en formato estándar **W3C DTCG** y transformados con **Style Dictionary**.

## Estructura

```
tokens/                 ← LA FUENTE DE VERDAD (se edita aquí)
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

1. En los productos se usan **solo tokens semánticos** (`--color-text-primary`), nunca primitivos (`--color-gray-900`).
2. Un cambio de valor se hace en `tokens/`, se ejecuta `npm run build` y se sube con un commit que explique el porqué.
3. Figma y este repositorio deben decir lo mismo. Si cambia uno, cambia el otro.
