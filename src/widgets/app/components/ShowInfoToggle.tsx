import { useApp } from '../context/AppContext.js'
import * as s from './ShowInfoToggle.css.js'

export default function ShowInfoToggle() {
  const { showInfo, setShowInfo, t } = useApp()

  return (
    <label className={s.row}>
      <span className={s.text}>{t.showInfo}</span>
      <input
        type="checkbox"
        role="switch"
        className={s.checkbox}
        checked={showInfo}
        onChange={e => setShowInfo(e.target.checked)}
      />
      <span className={s.track} aria-hidden="true">
        <span className={s.thumb} />
      </span>
    </label>
  )
}
