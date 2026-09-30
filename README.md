# Design system

Tokens y componentes React del design system. **Figma es la fuente de verdad**; este repositorio es su versión en código.

```
Figma (variables + componentes)
   │  «sincroniza los tokens» (Claude + MCP de Figma)
   ▼
tokens/*.json  ──Style Dictionary──►  build/css · build/js · build/json
                                          │
src/components (React) ◄──────────────────┘   solo usan variables CSS semánticas
   │
   ▼
Storybook (catálogo vivo, documentación y auditoría de accesibilidad)
```

## Estructura

| Carpeta | Qué contiene |
|---|---|
| `tokens/` | Variables de Figma en formato W3C DTCG. **No se editan a mano**, se regeneran desde Figma |
| `build/` | Generado por Style Dictionary. `build/css/index.css` es lo que importan los proyectos |
| `src/components/` | ≈50 componentes: `Componente.tsx` + `.module.css` + `.stories.tsx` |
| `src/icons/` | 58 iconos exportados de Figma (`raw.json` → `iconData.ts`) |
| `src/styles/global.css` | Tokens + reset + foco visible + scroll del sistema |
| `docs/informe-figma-vs-codigo.md` | Qué no encajaba entre Figma y código y qué decidir |
| `scripts/figma-export.js` | Exportador de variables y sombras de Figma a DTCG |

## Uso

```bash
npm install          # solo la primera vez
npm run storybook    # abre el catálogo en http://localhost:6006
npm run build        # regenera tokens e iconos
npm run typecheck    # comprueba tipos
```

En un proyecto React:

```tsx
import './design-system/src/styles/global.css';
import { Button, Input } from './design-system/src';
```

Carga la fuente en el HTML:
`<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">`

## Reglas

1. **Figma es la fuente de verdad.** Los valores se cambian en Figma; luego se pide a Claude «sincroniza los tokens».
2. Los componentes usan **solo tokens semánticos** (`--color-text-primary`), nunca primitivos (`--color-gray-900`) ni valores sueltos.
3. Cada componente dice en su comentario de qué componente de Figma sale.
4. Antes de subir cambios: `npm run typecheck` y revisar la pestaña *Accessibility* en Storybook.
