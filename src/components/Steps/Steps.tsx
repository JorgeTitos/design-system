import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import s from './Steps.module.css';

export type StepStatus = 'finish' | 'process' | 'wait' | 'error';
export interface StepItem { title: string; description?: string; status?: StepStatus }

export interface StepsProps {
  items: StepItem[];
  /** Índice del paso actual. Los anteriores se marcan como terminados y los siguientes en espera */
  current?: number;
  direction?: 'horizontal' | 'vertical';
  size?: 'S' | 'M';
}

/** Indicador de pasos de un proceso. Figma: Step Icon + Step with description + Step line. */
export function Steps({ items, current = 0, direction = 'horizontal', size = 'M' }: StepsProps) {
  return (
    <ol className={cx(s.steps, s[direction], s[size])}>
      {items.map((it, i) => {
        const status: StepStatus = it.status ?? (i < current ? 'finish' : i === current ? 'process' : 'wait');
        return (
          <li key={i} className={cx(s.step, s[status])} aria-current={i === current ? 'step' : undefined}>
            <span className={s.icon}><Icon name={status === 'error' ? 'cross' : 'check'} size={size === 'M' ? 20 : 12} /></span>
            <span className={s.text}>
              <span className={s.title}>{it.title}</span>
              {it.description && <span className={s.desc}>{it.description}</span>}
            </span>
            {i < items.length - 1 && <span className={cx(s.line, i < current && s.lineDone)} aria-hidden />}
          </li>
        );
      })}
    </ol>
  );
}
