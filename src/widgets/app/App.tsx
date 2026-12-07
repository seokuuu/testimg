import { useEffect } from 'react'
import { useApp } from './context/AppContext.js'
import { SHOW_ADS } from '../../shared/config/ads.js'
import { panel } from '../../shared/ui/panel.css.js'
import Header from './components/Header.js'
import ModeSelector from './components/ModeSelector.js'
import ResolutionPanel from './components/ResolutionPanel.js'
import FileSizePanel from './components/FileSizePanel.js'
import FormatSelector from './components/FormatSelector.js'
import ShowInfoToggle from './components/ShowInfoToggle.js'
import MemoPanel from './components/MemoPanel.js'
import PreviewPanel from './components/PreviewPanel.js'
import GenerateButton from './components/GenerateButton.js'
import Footer from './components/Footer.js'
import * as s from './App.css.js'

export default function App() {
  const { currentMode, lang, t } = useApp()

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `${t.title} — Create Test Images by Size or Resolution`
  }, [lang, t.title])

  return (
    <div className={s.shell}>
      {SHOW_ADS && (
        <div className={s.adTopWrap}>
          <div className={s.adTop}>광고 영역 (728×90)</div>
        </div>
      )}

      <main className={s.main}>
        <Header />
        <div className={s.columns}>
          <div className={s.settingsColumn}>
            <ModeSelector />
            <div className={panel}>
              {currentMode === 'resolution' && <ResolutionPanel />}
              {currentMode === 'filesize' && <FileSizePanel />}
              <FormatSelector />
              <MemoPanel />
              <ShowInfoToggle />
            </div>
            {SHOW_ADS && <div className={s.adSide}>광고 영역 (300×250)</div>}
          </div>
          <div className={s.outputColumn}>
            <PreviewPanel />
            <GenerateButton />
            {SHOW_ADS && <div className={s.adSide}>광고 영역 (300×250)</div>}
          </div>
        </div>
        {SHOW_ADS && <div className={s.adMobile}>광고 영역 (320×100)</div>}
      </main>
      <Footer />
    </div>
  )
}
