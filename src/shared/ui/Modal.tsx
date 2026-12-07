import { useEffect, useId, type ReactNode } from 'react'
import { XIcon } from './icons.js'
import * as s from './modal.css.js'

type ModalProps = {
  title: ReactNode
  onClose: () => void
  closeLabel: string
  children: ReactNode
  footer?: ReactNode
  maxWidth?: number
  /** body 패딩을 직접 관리해야 할 때 true (목록형 모달 등) */
  flush?: boolean
}

export default function Modal({ title, onClose, closeLabel, children, footer, maxWidth = 448, flush = false }: ModalProps) {
  const titleId = useId()

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className={s.overlay} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className={s.dialog} style={{ maxWidth }} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className={s.header}>
          <h2 id={titleId} className={s.title}>{title}</h2>
          <button type="button" onClick={onClose} className={s.closeButton} aria-label={closeLabel}>
            <XIcon />
          </button>
        </div>
        {flush ? children : <div className={s.body}>{children}</div>}
        {footer && <div className={s.footer}>{footer}</div>}
      </div>
    </div>
  )
}
