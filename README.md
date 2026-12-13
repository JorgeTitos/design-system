# Design system + código + IA

Un laboratorio para practicar cómo trabajar con un design system cuando diseño, código e IA van juntos.

La idea: llevar un design system de Figma a código **una sola vez, bien hecho**, para después **prototipar y diseñar pantallas nuevas con IA (Claude Code) usando exactamente los mismos tokens y componentes**. Así lo que se prototipa ya nace dentro del sistema, sin colores ni medidas inventadas.

## El flujo

```
1. Figma (variables + componentes)
      │  «sincroniza los tokens» (Claude + MCP de Figma)
      ▼
2. tokens/*.json  ──Style Dictionary──►  variables CSS, JS y JSON
      │
      ▼
3. Componentes React (solo usan tokens semánticos) + Storybook
      │
      ▼
4. Prototipos y diseños nuevos con Claude Code, usando este sistema
```

1. **Figma es la fuente de verdad.** Los valores se cambian siempre en Figma, nunca en el código.
2. **Los tokens se sincronizan con IA.** Con el MCP de Figma, Claude lee las variables del archivo y regenera los tokens en formato W3C DTCG.
3. **Los componentes solo usan tokens semánticos** (`--color-text-primary`), nunca valores sueltos. Un cambio en Figma se propaga a todo.
4. **La IA diseña dentro del sistema.** [`CLAUDE.md`](CLAUDE.md) le explica a Claude cómo usar los componentes y los tokens, para que cualquier pantalla nueva respete el sistema.

## Qué he practicado

- **Pasar un design system de Figma a código.** Parte de un UI kit gratuito de la comunidad de Figma ([Design System | Ui Kit Free](https://www.figma.com/design/7Ixp65rNg0nv2PC05uAPyC/Design-System-%7C-Ui-Kit-Free)), convertido en 48 componentes React y 58 iconos.
- **Detectar lo que falta al llevarlo a producción.** Añadí en Figma tokens que el kit no tenía (estado de foco, estados de enlaces, fondo de modales, escala de sombras) y apunté cada valor que no encajaba en [`docs/informe-figma-vs-codigo.md`](docs/informe-figma-vs-codigo.md).
- **Automatizar la sincronización** entre Figma y código con Style Dictionary y el MCP de Figma.
- **Documentar para personas y para la IA**: Storybook con comprobación de accesibilidad para personas, y `CLAUDE.md` con reglas de uso para la IA.
- **Prototipar con IA sin salirse del sistema.**

**Stack:** Figma · MCP de Figma · Claude Code · Style Dictionary · React · TypeScript · CSS Modules · Storybook · Vite

## Estructura

| Carpeta | Qué contiene |
|---|---|
| `tokens/` | Variables de Figma en formato W3C DTCG. **No se editan a mano**, se regeneran desde Figma |
| `build/` | Generado por Style Dictionary. `build/css/index.css` es lo que importan los proyectos |
| `src/components/` | 48 componentes: `Componente.tsx` + `.module.css` + `.stories.tsx` |
| `src/icons/` | 58 iconos exportados de Figma (`raw.json` → `iconData.ts`) |
| `src/styles/global.css` | Tokens + reset + foco visible + scroll del sistema |
| `CLAUDE.md` | Instrucciones para que la IA sincronice tokens y diseñe con el sistema |
| `docs/informe-figma-vs-codigo.md` | Qué no encajaba entre Figma y código y qué se decidió |
| `scripts/figma-export.js` | Exportador de variables y sombras de Figma a DTCG |

## Verlo en local

```bash
npm install
npm run storybook    # abre el catálogo en http://localhost:6006
npm run build        # regenera tokens e iconos
npm run typecheck    # comprueba tipos
```

Para usarlo en un proyecto React:

```tsx
import './design-system/src/styles/global.css';
import { Button, Input } from './design-system/src';
```

Y carga la fuente en el HTML:
`<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">`
