import { useId, useState } from 'react'
import { MESSAGES, type Lang } from '../../../shared/i18n/messages.js'
import Modal from '../../../shared/ui/Modal.js'
import { button } from '../../../shared/ui/button.css.js'
import { errorText, input, label, labelHint, select, textarea } from '../../../shared/ui/field.css.js'
import * as s from './FeedbackModal.css.js'

const FORMSPREE_URL = 'https://formspree.io/f/xyknkrpz'

type FeedbackType = 'bug' | 'suggestion' | 'other'

interface FeedbackModalProps {
  lang: Lang
  onClose: () => void
}

export default function FeedbackModal({ lang, onClose }: FeedbackModalProps) {
  const t = MESSAGES[lang]
  const [type, setType] = useState<FeedbackType>('bug')
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const typeId = useId()
  const messageId = useId()
  const emailId = useId()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ type, message, email }),
      })
      if (res.ok) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <Modal title={t.feedbackTitle} onClose={onClose} closeLabel={t.feedbackClose}>
      {status === 'success' ? (
        <div className={s.success}>
          <p className={s.successTitle}>{t.feedbackThankYou}</p>
          <p className={s.successText}>{t.feedbackSentSuccess}</p>
          <button type="button" onClick={onClose} className={button({ tone: 'secondary' })}>
            {t.feedbackClose}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={s.form}>
          <div>
            <label htmlFor={typeId} className={label}>{t.feedbackTypeLabel}</label>
            <select
              id={typeId}
              value={type}
              onChange={(e) => setType(e.target.value as FeedbackType)}
              className={select}
            >
              <option value="bug">{t.feedbackTypeBug}</option>
              <option value="suggestion">{t.feedbackTypeFeature}</option>
              <option value="other">{t.feedbackTypeOther}</option>
            </select>
          </div>

          <div>
            <label htmlFor={messageId} className={label}>
              {t.feedbackMessageLabel}
              <span className={labelHint}>{t.feedbackMessageRequired}</span>
            </label>
            <textarea
              id={messageId}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={4}
              placeholder={t.feedbackMessagePlaceholder}
              className={textarea}
            />
          </div>

          <div>
            <label htmlFor={emailId} className={label}>
              {t.feedbackEmailLabel}
              <span className={labelHint}>{t.feedbackEmailOptional}</span>
            </label>
            <input
              id={emailId}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className={input}
            />
          </div>

          {status === 'error' && <p className={errorText}>{t.feedbackErrorSend}</p>}

          <div className={s.actions}>
            <button type="button" onClick={onClose} className={button({ tone: 'secondary' })}>
              {t.feedbackCancel}
            </button>
            <button
              type="submit"
              disabled={status === 'submitting' || !message.trim()}
              className={button({ tone: 'primary' })}
            >
              {status === 'submitting' ? t.feedbackSending : t.feedbackSubmit}
            </button>
          </div>
        </form>
      )}
    </Modal>
  )
}
