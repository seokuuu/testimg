import { useState } from 'react'
import { PRESETS, type Preset } from '../../../entities/preset/presets.js'
import { useApp } from '../context/AppContext.js'
import Modal from '../../../shared/ui/Modal.js'
import { input } from '../../../shared/ui/field.css.js'
import { CheckIcon, SearchIcon } from '../../../shared/ui/icons.js'
import * as s from './PresetModal.css.js'

type Props = {
  open: boolean
  onClose: () => void
}

export default function PresetModal({ open, onClose }: Props) {
  const { selectPreset, selectedPreset, t } = useApp()
  const [query, setQuery] = useState('')

  if (!open) return null

  const filtered = PRESETS.filter(p =>
    p.label.toLowerCase().includes(query.toLowerCase())
  )

  function handleClose() {
    setQuery('')
    onClose()
  }

  function handleSelect(preset: Preset) {
    selectPreset(preset)
    handleClose()
  }

  return (
    <Modal title={t.selectPreset} onClose={handleClose} closeLabel={t.close} flush>
      <div className={s.searchWrap}>
        <SearchIcon className={s.searchIcon} />
        <input
          autoFocus
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={t.searchPreset}
          aria-label={t.searchPreset}
          className={`${input} ${s.searchInput}`}
        />
      </div>
      <ul className={s.list}>
        {filtered.map(p => {
          const isSelected = selectedPreset?.label === p.label
          return (
            <li key={p.label}>
              <button
                type="button"
                onClick={() => handleSelect(p)}
                className={`${s.item} ${isSelected ? s.itemSelected : ''}`}
                aria-current={isSelected || undefined}
              >
                <span className={s.check}>{isSelected && <CheckIcon />}</span>
                <span className={s.itemLabel}>{p.label}</span>
                <span className={s.itemRatio}>{p.ratio}</span>
              </button>
            </li>
          )
        })}
        {filtered.length === 0 && <li className={s.empty}>{t.noResults}</li>}
      </ul>
    </Modal>
  )
}
