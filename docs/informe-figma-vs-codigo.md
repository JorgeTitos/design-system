# Informe: Figma → código

Qué se encontró al pasar el design system de Figma a React y qué decisión se tomó en cada caso.
**Regla aplicada:** en código solo se usan tokens. Todo valor de Figma que no encajaba se asignó al token más cercano y se apunta aquí para corregirlo en Figma (la fuente de verdad).

## 1. Tokens añadidos en Figma durante la migración

| Token | Valor | Motivo |
|---|---|---|
| `text/link-hover`, `text/link-pressed` | blue/600, blue/800 | Estados de Link sin token |
| `text/tertiary` | gray/500 | Placeholders, fechas, migas, iconos inactivos. Antes se usaba el token de **borde** como color de texto |
| `border/error-subtle` | red/200 | Checkbox/Radio con error y deshabilitados |
| `border/focus` | purple/500 | Figma no tenía estado de foco |
| `bg/overlay` | gray/900 al 80 % | Fondo de Modal y Drawer |
| `icon/rating-active`, `icon/rating-inactive` | yellow/500, gray/200 | Estrellas de Rate |
| `radius/xs` (2), `radius/xl` (20) | | Inputs, tags, tooltips / menús de cabecera |
| Sombras `Shadow/XS…LG`, `Shadow/Inset` | estilos de efecto | Antes "Extra Small Shadow", "Large Shadow (for pop-up windows)"… |

## 2. Valores de Figma que no estaban en la paleta

| En Figma | Dónde | En código se usa | Acción recomendada en Figma |
|---|---|---|---|
| `#00ACE5` (cian) | Collapse, icono info de Notification | `text/action/default` (morado) | Sustituir por el morado del sistema |
| `#14191F`, `#17171F`, `#000000`, `#333333`, `#474747` | Tablas, Toggle, menús | `text/primary` | Unificar en gray/900 |
| `#E5E5EB`, `#F5F5F7` | Collapse, Navigation bar | gray/100, gray/50 | Unificar |
| `#FFE600` y `#FADB14` | Estrellas | `icon/rating-active` (#FADB14) | Quedarse con uno |
| `#C4C4C4` | Estrella vacía, Document | `icon/rating-inactive` | Unificar en gray/200 |
| `#0063AF` | Avatar | `bg/brand` | Usar el color de marca |
| `#C61349`, `#04A386` | Iconos de error/éxito | `status/error`, `status/success` | Unificar |
| `#B868F9`, `#FDE3FF`, `#D094FF` | Ilustración de Cookies | La ilustración es un *slot* opcional | Tratar ilustraciones como assets, no como UI |
| Borde de Input `#E5E0EB` (gray/100) | Input, Dropdown | `border/subtle` (gray/200) | Decidir: es casi invisible (1,2:1) |
| Radios 3 y 5 px | Button Text, marcos | `radius/sm` (4) | Unificar |
| Radios 50, 500, 1000 px | Pastillas | `radius/full` | Unificar |
| Fondo de Tabs gray/100 | Tabs | `divider/default` | Crear `bg/muted` |
| Tamaños de texto 10 y 12 px | Badge, legales, nombre de archivo | valor directo (no hay token) | Añadir `body/xxs` 12 px a la escala |

## 3. Componentes

- **Migrados (≈50):** todos los de las páginas de Figma. Ver Storybook.
- **Resueltos por composición, no como componente propio:** Table Toolbar (Search + Select + Button), Dropdown (es el Select), Date picker (Input + Calendar), Header Mob / Mob Menu (el Header es responsive), Scroll (clase CSS `.ds-scroll`).
- **Renombrados:** `Sidebar` → `Drawer` (en código "sidebar" suele ser la navegación lateral), `Toggler` → `Toggle`, `Rate` → `Rating`, `Bullet` → `Bullets`.
- **No migrados:** Error Pages (son pantallas, no componentes), Icon File / Social Network (ilustraciones), Header Notification pop-up y Mega Menu (patrones de producto concretos), Upload image (miniatura con foto).

## 4. Accesibilidad (auditoría automática axe, WCAG 2.1 AA, 121 historias)

Corregido en código: roles ARIA del calendario, nombre accesible del Select, foco visible en todo el sistema.

Pendiente, **son decisiones de color que se toman en Figma**:

| Problema | Contraste | Dónde | Propuesta |
|---|---|---|---|
| `text/tertiary` (gray/500) sobre blanco | 2,4:1 | Placeholders, migas, fechas, contadores | Oscurecer a ~#767079 (4,8:1) |
| `status/warning` naranja como texto | 2,2:1 | Toast, Snackbar | Crear `status/warning-text` más oscuro |
| `status/success` verde como texto | 2,5:1 | Toast, "¡Subido!" | Crear `status/success-text` más oscuro |
| Blanco sobre naranja/verde | 2,2:1 / 2,5:1 | Badge, Banner | Texto oscuro sobre esos fondos |
| `text/disabled` en pasos en espera | 1,5:1 | Steps | Usar `text/tertiary` corregido |
