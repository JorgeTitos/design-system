import { useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import { Avatar } from '../Avatar/Avatar';
import { Rating } from '../Rating/Rating';
import { Button } from '../Button/Button';
import s from './Comment.module.css';

export interface CommentProps {
  author: string;
  avatar?: string;
  time: string;
  children: ReactNode;
  /** Valoración opcional (Figma: Rate=Yes) */
  rating?: number;
  likes?: number;
  onReply?: () => void;
  onShare?: () => void;
}

/** Comentario o reseña. Figma: Reply (Rate). */
export function Comment({ author, avatar, time, children, rating, likes = 0, onReply, onShare }: CommentProps) {
  const [liked, setLiked] = useState(false);
  return (
    <article className={s.comment}>
      <Avatar name={author} src={avatar} size={36} />
      <div className={s.body}>
        {rating !== undefined && <Rating value={rating} readOnly size={24} />}
        <header className={s.meta}><span className={s.author}>{author}</span><time className={s.time}>{time}</time></header>
        <div className={s.text}>{children}</div>
        <footer className={s.footer}>
          {onReply && <button type="button" className={s.reply} onClick={onReply}>Responder</button>}
          <span className={s.icons}>
            {onShare && <button type="button" className={s.iconBtn} onClick={onShare} aria-label="Compartir"><Icon name="share" size={18} /></button>}
            <button type="button" className={cx(s.iconBtn, liked && s.liked)} aria-pressed={liked} aria-label="Me gusta" onClick={() => setLiked(!liked)}>
              <Icon name="like" size={18} /> {likes + (liked ? 1 : 0)}
            </button>
          </span>
        </footer>
      </div>
    </article>
  );
}

export interface ReplyFieldProps {
  author?: string;
  avatar?: string;
  placeholder?: string;
  onSubmit: (text: string) => void;
  submitLabel?: string;
}

/** Caja para escribir un comentario. Figma: Reply field (Icon · Registration/Login). */
export function ReplyField({ author, avatar, placeholder = 'Escribe un comentario…', onSubmit, submitLabel = 'Publicar' }: ReplyFieldProps) {
  const [text, setText] = useState('');
  return (
    <form className={s.field} onSubmit={(e) => { e.preventDefault(); if (text.trim()) { onSubmit(text.trim()); setText(''); } }}>
      <Avatar name={author} src={avatar} size={36} />
      <div className={s.box}>
        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} aria-label="Comentario" rows={2} />
        <div className={s.boxActions}>
          <span className={s.tools}><Icon name="clip" size={20} /><Icon name="emoji" size={20} /></span>
          <Button size="S" type="submit" disabled={!text.trim()}>{submitLabel}</Button>
        </div>
      </div>
    </form>
  );
}
