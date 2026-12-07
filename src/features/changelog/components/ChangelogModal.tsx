import { CHANGELOG } from '../data.js'
import { MESSAGES, type Lang } from '../../../shared/i18n/messages.js'
import Modal from '../../../shared/ui/Modal.js'
import * as s from './ChangelogModal.css.js'

interface ChangelogModalProps {
  lang: Lang
  onClose: () => void
}

export default function ChangelogModal({ lang, onClose }: ChangelogModalProps) {
  const t = MESSAGES[lang]

  return (
    <Modal title="Changelog" onClose={onClose} closeLabel={t.close}>
      <div className={s.releases}>
        {CHANGELOG.map((release) => (
          <section key={release.version}>
            <h3 className={s.version}>{release.version}</h3>
            <ul className={s.items}>
              {release.items.map((item, i) => (
                <li key={i} className={s.item}>
                  <span className={s.dot} aria-hidden="true" />
                  {item[lang]}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Modal>
  )
}
