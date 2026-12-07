import { useApp } from '../context/AppContext.js'
import { panelRow, rowTitle } from '../../../shared/ui/panel.css.js'
import { segment, segmentedTrack } from '../../../shared/ui/segmented.css.js'

const FORMATS = ['image/jpeg', 'image/webp', 'image/png']

export default function FormatSelector() {
  const { currentFormat, setCurrentFormat, t } = useApp()

  return (
    <section className={panelRow}>
      <p className={rowTitle}>{t.format}</p>
      <div className={segmentedTrack()}>
        {FORMATS.map(mime => (
          <button
            key={mime}
            type="button"
            aria-pressed={currentFormat === mime}
            onClick={() => setCurrentFormat(mime)}
            className={segment({ selected: currentFormat === mime })}
          >
            {mime.split('/')[1].toUpperCase()}
          </button>
        ))}
      </div>
    </section>
  )
}
