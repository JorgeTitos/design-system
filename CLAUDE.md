# Design tokens — instrucciones para Claude y otros agentes de IA

## Fuente de verdad: FIGMA
Las variables del archivo de Figma del design system son la fuente de verdad.
Este repositorio es una copia generada. **Nunca edites `tokens/` ni `build/` a mano**
para cambiar un valor de diseño: el cambio se hace en Figma y se sincroniza.

- Archivo de Figma: fileKey `7Ixp65rNg0nv2PC05uAPyC`
- Colecciones: `Primitives`, `Semantic`, `Typography` (modos Desktop/Tablet/Mobile), `Dimensions`

## Cuando Jorge pida "sincroniza los tokens"
1. Ejecuta `scripts/figma-export.js` en Figma con la herramienta `use_figma` del MCP de Figma.
2. Escribe cada clave del resultado en `tokens/<clave>.json` (JSON con 2 espacios y salto de línea final).
3. Ejecuta `npm install` (si hace falta) y `npm run build`.
4. Revisa `git diff tokens/` y explícale a Jorge en español, en lenguaje de diseño, qué ha cambiado
   (ej.: "el hover de los botones pasa de purple/400 a purple/600").
5. Avisa si detectas: tokens semánticos que apuntan a primitivas inexistentes, primitivas que ya
   no usa ningún semántico (huérfanas) o contrastes de texto por debajo de 4,5:1.
6. Haz commit con un mensaje que explique el porqué del cambio y súbelo a `main`.
7. Si una colección nueva aparece en Figma, pregunta cómo nombrarla antes de inventar una ruta.

## Cómo generar pantallas o código con este sistema
- Importa los componentes desde `src/index.ts`. **No crees botones, inputs, modales, etc. nuevos**: usa los existentes y sus props.
- Lista de componentes y variantes: `src/components/*/*.stories.tsx` (cada historia es un ejemplo de uso correcto).
- Correspondencia de nombres Figma → código: Toggler→Toggle, Rate→Rating, Sidebar→Drawer, Bullet→Bullets,
  Input/Dropdown (Type=Dropdown)→Select, Drag and drop→FileDrop, Document→FileItem, Reply→Comment, Reply field→ReplyField.
- Formularios: siempre `label` en Input/Select/Textarea; errores con la prop `error` (no con texto suelto).
- Una sola acción principal por pantalla: `<Button variant="main">`; el resto `secondary` o `text`.
- Iconos: `<Icon name="…" />` con los nombres de la historia Foundations/Iconos. No importes librerías de iconos externas.
- Desajustes conocidos entre Figma y código: `docs/informe-figma-vs-codigo.md`.

## Reglas de uso de los tokens (para quien genere código o pantallas)
- Usa solo tokens semánticos (`--color-text-primary`, `--color-bg-action-default`), nunca primitivos (`--color-gray-900`).
- Espaciados con `--space-*`, radios con `--radius-*`, sombras con `--shadow-*`. No escribas píxeles sueltos.
- Texto de apoyo (placeholders, fechas, metadatos): `--color-text-tertiary`. Nunca uses un token de borde como color de texto.
- Titulares con `--typography-heading-*`; el tamaño se adapta solo a Tablet y Mobile.
- Todos los estados hover de un mismo elemento oscurecen un paso en la escala (500 → 600).
