import { useId } from 'react'
import { useApp } from '../context/AppContext.js'
import { panelRow, rowHeader, rowMeta, rowTitle } from '../../../shared/ui/panel.css.js'
import { caption, input } from '../../../shared/ui/field.css.js'
import * as s from './FileSizePanel.css.js'

export default function FileSizePanel() {
  const { inputSize, setSize, t } = useApp()
  const id = useId()

  return (
    <section className={panelRow}>
      <div className={rowHeader}>
        <label htmlFor={id} className={rowTitle}>{t.sizeMB}</label>
        <span className={rowMeta}>{t.sizeRange}</span>
      </div>
      <div className={s.inputWrap}>
        <input
          id={id}
          type="number" inputMode="numeric" value={inputSize} min="1" max="20" step="1"
          onChange={e => setSize(e.target.value)}
          className={`${input} ${s.inputWithSuffix}`}
        />
        <span className={s.suffix} aria-hidden="true">MB</span>
      </div>
      <p className={caption}>{t.decimalNote}</p>
    </section>
  )
}
