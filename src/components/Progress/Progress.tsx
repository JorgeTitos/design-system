import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import s from './Progress.module.css';

export interface ProgressProps {
  /** 0–100 */
  value: number;
  type?: 'line' | 'circle';
  size?: 'S' | 'M';
  state?: 'default' | 'completed' | 'error';
  showPercent?: boolean;
  'aria-label'?: string;
}

/** Barra o círculo de progreso. Figma: Progress bar (Line/Circle · S/M · Default/Completed/Error · Persent). */
export function Progress({ value, type = 'line', size = 'S', state = 'default', showPercent, 'aria-label': ariaLabel = 'Progreso' }: ProgressProps) {
  const v = state === 'completed' ? 100 : Math.max(0, Math.min(100, value));
  const status = state !== 'default' && <Icon name={state === 'completed' ? (type === 'circle' ? 'check' : 'success') : (type === 'circle' ? 'cross' : 'error')} size={type === 'circle' ? (size === 'M' ? 40 : 20) : 16} className={s.statusIcon} />;
  const a11y = { role: 'progressbar', 'aria-valuenow': v, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': ariaLabel } as const;
  if (type === 'circle') {
    const d = size === 'M' ? 140 : 80; const stroke = size === 'M' ? 4 : 3; const r = (d - stroke) / 2; const len = 2 * Math.PI * r;
    return (
      <div className={cx(s.circle, s[state])} style={{ width: d, height: d }} {...a11y}>
        <svg width={d} height={d} viewBox={`0 0 ${d} ${d}`}>
          <circle cx={d / 2} cy={d / 2} r={r} className={s.bg} strokeWidth={stroke} />
          <circle cx={d / 2} cy={d / 2} r={r} className={s.bar} strokeWidth={stroke} strokeDasharray={len} strokeDashoffset={len * (1 - v / 100)} transform={`rotate(-90 ${d / 2} ${d / 2})`} strokeLinecap="round" />
        </svg>
        <span className={cx(s.center, size === 'M' && s.big)}>{status || (showPercent && `${v}%`)}</span>
      </div>
    );
  }
  return (
    <div className={cx(s.line, s[size], s[state])} {...a11y}>
      <div className={s.lineTrack}><div className={s.lineBar} style={{ width: `${v}%` }} /></div>
      {status || (showPercent && <span className={s.percent}>{v}%</span>)}
    </div>
  );
}
