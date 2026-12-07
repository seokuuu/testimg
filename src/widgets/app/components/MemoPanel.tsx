import { useId } from 'react'
import { useApp } from '../context/AppContext.js'
import { panelRow, rowHeader, rowMeta, rowTitle } from '../../../shared/ui/panel.css.js'
import { input } from '../../../shared/ui/field.css.js'

const MEMO_MAX = 30

export default function MemoPanel() {
  const { memo, setMemo, t } = useApp()
  const id = useId()

  return (
    <section className={panelRow}>
      <div className={rowHeader}>
        <label htmlFor={id} className={rowTitle}>{t.memoLabel}</label>
        <span className={rowMeta}>{memo.length}/{MEMO_MAX}</span>
      </div>
      <input
        id={id}
        type="text"
        value={memo}
        maxLength={MEMO_MAX}
        placeholder={t.memoPlaceholder}
        onChange={e => setMemo(e.target.value)}
        className={input}
      />
    </section>
  )
}
