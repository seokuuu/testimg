import { useState, useEffect, useRef, useTransition } from 'react'
import { useApp } from '../context/AppContext.js'
import { drawToCanvas, drawTextOnly, canvasToBlob } from '../../../shared/lib/canvas.js'
import { formatBytes } from '../../../shared/lib/format.js'
import { adjustToTargetSize, FILESIZE_BASE } from '../../../features/generate/adjustSize.js'
import { trackDownload } from '../../../features/analytics/ga.js'
import Modal from '../../../shared/ui/Modal.js'
import { button } from '../../../shared/ui/button.css.js'
import * as s from './GenerateButton.css.js'

function isInAppBrowser() {
  const ua = navigator.userAgent
  return /KAKAOTALK|Instagram|FBAN|FBAV|Line\/|Twitter|Snapchat/i.test(ua)
    || (/iPhone|iPad/.test(ua) && !/Safari/.test(ua))
}

export default function GenerateButton() {
  const { currentMode, currentW, currentH, currentFormat, targetSizeMB, showInfo, memo, rerollPalette, isGenerateDisabled, settingsKey, setLastOutput, t } = useApp()
  const [isPending, startTransition] = useTransition()
  const [progress, setProgress] = useState(0)
  const [statusMsg, setStatusMsg] = useState('')
  const [footerVisible, setFooterVisible] = useState(false)
  const [inAppModal, setInAppModal] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const footer = document.getElementById('site-footer')
    if (!footer) return
    observerRef.current = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0 }
    )
    observerRef.current.observe(footer)
    return () => observerRef.current?.disconnect()
  }, [])

  function updateProgress(pct: number, msg = '') {
    setProgress(pct)
    if (msg) setStatusMsg(msg)
  }

  function handleGenerate() {
    if (currentMode === 'resolution') {
      if (!currentW || !currentH || currentW < 1 || currentH < 1) {
        setStatusMsg(t.errorResolution)
        return
      }
    } else {
      if (!targetSizeMB) { setStatusMsg(t.errorSizeNum); return }
      if (targetSizeMB < 1 || targetSizeMB > 20) { setStatusMsg(t.errorSizeRange); return }
    }

    if (isInAppBrowser()) {
      setInAppModal(true)
      return
    }

    const requestKey = settingsKey
    startTransition(async () => {
      updateProgress(5, t.generating)

      const { bg, text } = rerollPalette()
      const canvas = document.createElement('canvas')

      try {
        let blob: Blob

        if (currentMode === 'resolution') {
          const memoLine = memo.trim()
          const lines = showInfo
            ? [`${currentW} × ${currentH} px`, 'testimg.art', ...(memoLine ? [memoLine] : [])]
            : ['testimg.art', ...(memoLine ? [memoLine] : [])]
          drawToCanvas(canvas, currentW, currentH, bg, text, lines, 0, true)
          updateProgress(50, t.adjusting)
          blob = await canvasToBlob(canvas, currentFormat, 1.0)
          updateProgress(90)
        } else {
          const { w: fsW, h: fsH } = FILESIZE_BASE
          canvas.width = fsW
          canvas.height = fsH
          const targetBytes = targetSizeMB * 1024 * 1024
          blob = await adjustToTargetSize(canvas, targetBytes, currentFormat, bg, text, fsW, fsH, updateProgress, t)

          const memoLine = memo.trim()
          const finalLines = showInfo
            ? [`${canvas.width} × ${canvas.height} px`, formatBytes(targetBytes), 'testimg.art', ...(memoLine ? [memoLine] : [])]
            : ['testimg.art', ...(memoLine ? [memoLine] : [])]
          drawTextOnly(canvas, text, finalLines)
          blob = await canvasToBlob(canvas, currentFormat, 1.0)
        }

        updateProgress(100, t.done)

        const ext = currentFormat.split('/')[1]
        setLastOutput({ key: requestKey, w: canvas.width, h: canvas.height, bytes: blob.size, format: ext.toUpperCase() })

        trackDownload({
          format: ext,
          mode: currentMode,
          sizeMb: currentMode === 'filesize' ? targetSizeMB : null,
          width: canvas.width,
          height: canvas.height,
        })

        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        const sizeSuffix = currentMode === 'filesize' ? `_${targetSizeMB}mb` : ''
        a.download = `testimg.art_${canvas.width}x${canvas.height}${sizeSuffix}.${ext}`
        a.click()
        URL.revokeObjectURL(url)

      } catch (e) {
        setStatusMsg(t.errorGeneric)
        console.error(e)
      } finally {
        setTimeout(() => {
          setProgress(0)
          setStatusMsg('')
        }, 2000)
      }
    })
  }

  const showStatus = isPending || statusMsg !== ''
  const statusBlock = showStatus && (
    <div className={s.status} role="status">
      <div className={s.progressTrack}>
        <div className={s.progressFill} style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
      <p className={s.statusText}>{statusMsg}</p>
    </div>
  )
  const generateButton = (
    <button
      type="button"
      disabled={isGenerateDisabled || isPending}
      onClick={handleGenerate}
      className={button({ tone: 'primary', size: 'lg', block: true })}
    >
      {isPending ? t.generating : t.generate}
    </button>
  )

  return (
    <>
      {inAppModal && (
        <Modal
          title={t.inAppBrowserTitle}
          onClose={() => setInAppModal(false)}
          closeLabel={t.close}
          footer={
            <button type="button" onClick={() => setInAppModal(false)} className={button({ tone: 'secondary', block: true })}>
              {t.close}
            </button>
          }
        >
          <p className={s.noticeText}>{t.inAppBrowserNotice}</p>
        </Modal>
      )}
      {/* 데스크탑: 미리보기 아래, 버튼이 움직이지 않도록 상태는 버튼 아래에 표시 */}
      <div className={s.desktop}>
        {generateButton}
        {statusBlock}
      </div>

      {/* 모바일: 하단 고정 (푸터 보이면 숨김) */}
      <div className={`${s.mobileBar} ${footerVisible ? s.mobileBarHidden : ''}`}>
        {statusBlock}
        {generateButton}
      </div>
    </>
  )
}
