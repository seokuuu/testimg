import { useState } from 'react'
import { FeedbackModal } from '../../../features/feedback/index.js'
import { ChangelogModal } from '../../../features/changelog/index.js'
import PrivacyModal from '../../../features/privacy/components/PrivacyModal.js'
import { useApp } from '../context/AppContext.js'
import Modal from '../../../shared/ui/Modal.js'
import { GithubIcon } from '../../../shared/ui/icons.js'
import type { Messages } from '../../../shared/i18n/messages.js'
import * as s from './Footer.css.js'

function GitHubModal({ t, onClose }: { t: Messages; onClose: () => void }) {
  const links = [
    { href: 'https://github.com/seokuuu/testimg', name: 'seokuuu / testimg', desc: t.githubRepoDesc },
    { href: 'https://github.com/seokuuu', name: 'seokuuu', desc: t.githubProfileDesc },
  ]

  return (
    <Modal title="GitHub" onClose={onClose} closeLabel={t.close} maxWidth={360}>
      <div className={s.repoList}>
        {links.map(l => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener" onClick={onClose} className={s.repoLink}>
            <GithubIcon size={18} className={s.repoIcon} />
            <div>
              <p className={s.repoName}>{l.name}</p>
              <p className={s.repoDesc}>{l.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </Modal>
  )
}

export default function Footer() {
  const { t, lang } = useApp()
  const [showFeedback, setShowFeedback] = useState(false)
  const [showGitHub, setShowGitHub] = useState(false)
  const [showChangelog, setShowChangelog] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)

  return (
    <>
      <footer id="site-footer" className={s.footer}>
        <div className={s.inner}>
          <p className={s.copyright}>
            © {new Date().getFullYear()}{' '}
            <a href="https://github.com/seokuuu" target="_blank" rel="noopener" className={s.link}>
              {t.footerAuthor}
            </a>
            . All rights reserved.
          </p>
          <div className={s.links}>
            <button type="button" onClick={() => setShowPrivacy(true)} className={s.link}>
              {t.privacyPolicy}
            </button>
            <button type="button" onClick={() => setShowFeedback(true)} className={s.link}>
              {t.feedbackButton}
            </button>
            <button type="button" onClick={() => setShowGitHub(true)} className={s.link}>
              <GithubIcon />
              GitHub
            </button>
            <button type="button" onClick={() => setShowChangelog(true)} className={s.link}>
              TestImg v1.12
            </button>
          </div>
        </div>
      </footer>

      {showFeedback && <FeedbackModal lang={lang} onClose={() => setShowFeedback(false)} />}
      {showGitHub && <GitHubModal t={t} onClose={() => setShowGitHub(false)} />}
      {showChangelog && <ChangelogModal lang={lang} onClose={() => setShowChangelog(false)} />}
      {showPrivacy && <PrivacyModal lang={lang} onClose={() => setShowPrivacy(false)} />}
    </>
  )
}
