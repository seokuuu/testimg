import { useApp } from '../context/AppContext.js'
import { button } from '../../../shared/ui/button.css.js'
import { TestImgMark } from '../../../shared/ui/icons.js'
import * as s from './Header.css.js'

export default function Header() {
  const { lang, t, toggleLang } = useApp()

  return (
    <header className={s.header}>
      <div className={s.brand}>
        <h1 className={s.wordmark}>
          <TestImgMark size={28} />
          <span>Test<span className={s.wordmarkAccent}>Img</span></span>
        </h1>
        <p className={s.subtitle}>{t.subtitle}</p>
      </div>
      <button type="button" onClick={toggleLang} className={button({ tone: 'secondary', size: 'sm' })}>
        {lang === 'en' ? '한국어' : 'English'}
      </button>
    </header>
  )
}
