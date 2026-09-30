import type { Meta, StoryObj } from '@storybook/react';
import tokens from '../../build/json/tokens.json';
import { Icon, iconNames } from '../icons/Icon';

const meta = { title: 'Foundations', parameters: { layout: 'padded' } } satisfies Meta;
export default meta;
type Story = StoryObj;

const all = tokens as unknown as Record<string, unknown>;
/** Nombre de la variable CSS a partir de la clave del JSON: ColorTextOnBrand -> --color-text-on-brand */
const css = (k: string) => `--${k.replace(/([a-z])([A-Z0-9])/g, '$1-$2').replace(/([0-9])([A-Z])/g, '$1-$2').toLowerCase()}`;
/** Devuelve [variable CSS, valor legible] de los tokens cuyo nombre empieza por el prefijo */
const group = (prefix: string): [string, string][] =>
  Object.entries(all).filter(([k]) => k.toLowerCase().startsWith(prefix.toLowerCase())).map(([k, v]) => [k, typeof v === 'object' ? 'sombra' : String(v)]);
const label = { fontSize: 12, color: 'var(--color-text-secondary)' };

function Swatches({ prefix }: { prefix: string }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
      {group(prefix).map(([k, v]) => (
        <div key={k}>
          <div style={{ height: 56, borderRadius: 4, background: `var(${css(k)})`, border: '1px solid var(--color-divider-default)' }} />
          <div style={{ fontSize: 13, marginTop: 6 }}>{css(k)}</div>
          <div style={label}>{v}</div>
        </div>
      ))}
    </div>
  );
}

/** Colores con intención. Son los únicos que se usan en los componentes. */
export const ColoresSemánticos: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 32 }}>
      {['colorText', 'colorBg', 'colorBorder', 'colorStatus', 'colorIcon', 'colorDivider'].map((p) => (
        <section key={p}><h3 style={{ margin: '0 0 12px' }}>{p.replace('color', '')}</h3><Swatches prefix={p} /></section>
      ))}
    </div>
  ),
};

/** Paleta en bruto. No se usa directamente: alimenta a los semánticos. */
export const ColoresPrimitivos: Story = {
  render: () => <div style={{ display: 'grid', gap: 32 }}>{['colorPurple', 'colorGray', 'colorBlue', 'colorRed', 'colorOrange', 'colorGreen', 'colorYellow'].map((p) => <Swatches key={p} prefix={p} />)}</div>,
};

export const Tipografía: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 20 }}>
      {(['h1', 'h2', 'h3', 'h4'] as const).map((h) => (
        <div key={h} style={{ fontSize: `var(--typography-heading-${h}-size)`, lineHeight: `var(--typography-heading-${h}-line-height)`, fontWeight: `var(--typography-heading-${h}-weight)` as never }}>
          Heading {h.toUpperCase()} · Estrecha la ventana y cambia de tamaño
        </div>
      ))}
      {(['l', 'm', 's', 'xs'] as const).map((b) => (
        <div key={b} style={{ fontSize: `var(--typography-body-${b}-size)`, lineHeight: `var(--typography-body-${b}-line-height)` }}>
          Body {b.toUpperCase()} · El sistema de diseño es la fuente de verdad del producto.
        </div>
      ))}
    </div>
  ),
};

export const EspaciadoYRadios: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 32 }}>
      <div style={{ display: 'grid', gap: 8 }}>
        {group('space').map(([k, v]) => <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 16 }}><code style={{ width: 120 }}>{css(k)}</code><div style={{ width: `var(${css(k)})`, height: 16, background: 'var(--color-bg-action-default)', borderRadius: 2 }} /><span style={label}>{v}</span></div>)}
      </div>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {group('radius').map(([k, v]) => <div key={k} style={{ textAlign: 'center' }}><div style={{ width: 72, height: 72, borderRadius: `var(${css(k)})`, background: 'var(--color-bg-subtle)', border: '2px solid var(--color-border-action-default)' }} /><div style={{ fontSize: 13, marginTop: 6 }}>{css(k)}</div></div>)}
      </div>
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
        {group('shadow').map(([k, v]) => <div key={k} style={{ width: 140, height: 90, borderRadius: 8, background: 'var(--color-bg-page)', boxShadow: `var(${css(k)})`, display: 'grid', placeItems: 'center', fontSize: 13 }}>{css(k)}</div>)}
      </div>
    </div>
  ),
};

export const Iconos: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: 16 }}>
      {iconNames.map((n) => <div key={n} style={{ display: 'grid', justifyItems: 'center', gap: 8, padding: 12, borderRadius: 4, background: 'var(--color-bg-subtle)' }}><Icon name={n} size={24} /><code style={{ fontSize: 11 }}>{n}</code></div>)}
    </div>
  ),
};
