import { useId, useRef, useState, type DragEvent, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import { Button } from '../Button/Button';
import { Progress } from '../Progress/Progress';
import s from './Upload.module.css';

export interface FileDropProps {
  /** file: documentos · image: imágenes (cambia icono y textos) */
  type?: 'file' | 'image';
  accept?: string;
  multiple?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  onFiles?: (files: File[]) => void;
}

/** Zona para arrastrar o elegir archivos. Figma: Drag and drop (File/Image · Default/On drug/Error). */
export function FileDrop({ type = 'file', accept, multiple, hint, error, onFiles }: FileDropProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const take = (list: FileList | null) => list && onFiles?.(Array.from(list));
  const onDrop = (e: DragEvent) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); };
  const noun = type === 'image' ? 'la imagen' : 'el archivo';
  return (
    <div>
      <div
        className={cx(s.drop, over && s.over, error && s.error, type === 'image' && s.image)}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={onDrop}
      >
        <Icon name={type === 'image' ? 'image' : 'cloud-download'} size={type === 'image' ? 48 : 32} className={s.icon} />
        <p className={s.title}>Arrastra aquí {noun}</p>
        {!over && (
          <>
            <p className={s.or}>o</p>
            <Button size="S" iconLeft="clip" type="button" onClick={() => input.current?.click()}>Elegir {type === 'image' ? 'imagen' : 'archivo'}</Button>
            {hint && <p className={s.hint}>{hint}</p>}
          </>
        )}
        <input ref={input} id={id} type="file" hidden accept={accept ?? (type === 'image' ? 'image/*' : undefined)} multiple={multiple} onChange={(e) => take(e.target.files)} />
      </div>
      {error && <p className={s.errorText} role="alert">{error}</p>}
    </div>
  );
}

export interface FileItemProps {
  name: string;
  /** 0–100 mientras se sube. Sin valor = subido */
  progress?: number;
  success?: boolean;
  onRemove?: () => void;
}

/** Archivo en la lista de subida. Figma: Document (Loading status · Success). */
export function FileItem({ name, progress, success, onRemove }: FileItemProps) {
  const loading = progress !== undefined && progress < 100;
  return (
    <div className={s.item}>
      <div className={s.itemRow}>
        {!loading && <Icon name="clip" size={16} className={s.itemIcon} />}
        <span className={cx(s.name, loading && s.nameLoading)}>{name}</span>
        {onRemove && <button type="button" className={s.remove} onClick={onRemove} aria-label={`Quitar ${name}`}><Icon name="close" size={16} /></button>}
      </div>
      {loading && <Progress value={progress!} aria-label={`Subiendo ${name}`} />}
      {success && <span className={s.success}>¡Subido!</span>}
    </div>
  );
}
