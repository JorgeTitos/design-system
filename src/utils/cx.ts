/** Une clases CSS ignorando valores vacíos: cx('a', cond && 'b') */
export const cx = (...c: Array<string | number | boolean | null | undefined>) => c.filter(Boolean).join(' ');
