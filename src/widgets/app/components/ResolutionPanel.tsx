import { useId, useState } from 'react'
import { useApp } from '../context/AppContext.js'
import PresetModal from './PresetModal.js'
import { panelRow, rowTitle } from '../../../shared/ui/panel.css.js'
import { segment, segmentedTrack } from '../../../shared/ui/segmented.css.js'
import { errorText, input, label } from '../../../shared/ui/field.css.js'
import { ChevronDownIcon } from '../../../shared/ui/icons.js'
import * as s from './ResolutionPanel.css.js'

export default function ResolutionPanel() {
  const { resSubMode, setResSubMode, inputW, inputH, setWidth, setHeight, selectedPreset, t, currentW, currentH } = useApp()
  const [modalOpen, setModalOpen] = useState(false)
  const widthId = useId()
  const heightId = useId()

  return (
    <>
      <section className={panelRow}>
        <p className={rowTitle}>{t.resolution}</p>

        <div className={segmentedTrack()}>
          {(['preset', 'manual'] as const).map(sub => (
            <button
              key={sub}
              type="button"
              aria-pressed={resSubMode === sub}
              onClick={() => setResSubMode(sub)}
              className={segment({ selected: resSubMode === sub })}
            >
              {sub === 'preset' ? t.recommended : t.manualInput}
            </button>
          ))}
        </div>

        {resSubMode === 'manual' ? (
          <>
            <div className={s.dimensionGrid}>
              <div className={s.dimensionField}>
                <label htmlFor={widthId} className={label}>{t.widthPx}</label>
                <input
                  id={widthId}
                  type="number" inputMode="numeric" value={inputW} min="1" max="8000"
                  onChange={e => setWidth(e.target.value)}
                  className={input}
                />
              </div>
              <span className={s.times} aria-hidden="true">×</span>
              <div className={s.dimensionField}>
                <label htmlFor={heightId} className={label}>{t.heightPx}</label>
                <input
                  id={heightId}
                  type="number" inputMode="numeric" value={inputH} min="1" max="8000"
                  onChange={e => setHeight(e.target.value)}
                  className={input}
                />
              </div>
            </div>
            {(currentW > 8000 || currentH > 8000) && (
              <p className={errorText}>{t.errorMaxResolution}</p>
            )}
          </>
        ) : (
          <button type="button" onClick={() => setModalOpen(true)} className={s.presetTrigger}>
            <span className={s.presetValue}>{selectedPreset ? selectedPreset.label : t.selectPreset}</span>
            {selectedPreset && <span className={s.presetRatio}>{selectedPreset.ratio}</span>}
            <ChevronDownIcon className={s.chevron} />
          </button>
        )}
      </section>

      <PresetModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
