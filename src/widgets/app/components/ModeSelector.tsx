import { useApp } from '../context/AppContext.js'
import type { Mode } from '../../../shared/lib/color.js'
import { segment, segmentedTrack } from '../../../shared/ui/segmented.css.js'

export default function ModeSelector() {
  const { currentMode, setMode, t } = useApp()

  return (
    <div className={segmentedTrack({ size: 'lg' })}>
      {(['resolution', 'filesize'] as Mode[]).map(mode => (
        <button
          key={mode}
          type="button"
          aria-pressed={currentMode === mode}
          onClick={() => setMode(mode)}
          className={segment({ size: 'lg', selected: currentMode === mode })}
        >
          {mode === 'resolution' ? t.modeResolution : t.modeFilesize}
        </button>
      ))}
    </div>
  )
}
