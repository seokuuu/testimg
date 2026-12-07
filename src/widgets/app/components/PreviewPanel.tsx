import { useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext.js'
import { drawToCanvas } from '../../../shared/lib/canvas.js'
import { formatBytes } from '../../../shared/lib/format.js'
import { FILESIZE_BASE } from '../../../features/generate/adjustSize.js'
import { rowTitle } from '../../../shared/ui/panel.css.js'
import * as s from './PreviewPanel.css.js'

export default function PreviewPanel() {
  const { currentMode, inputSize, currentW, currentH, showInfo, memo, palette, settingsKey, lastOutput, t } = useApp()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // 용량 기준 모드는 해상도 선택과 무관하게 기준 해상도에서 생성한다
  const previewW = currentMode === 'filesize' ? FILESIZE_BASE.w : currentW
  const previewH = currentMode === 'filesize' ? FILESIZE_BASE.h : currentH

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const { bg, text } = palette
    const sizeLabel = inputSize ? `${inputSize} MB` : '··· MB'
    const memoLine = memo.trim()
    const infoLines = showInfo
      ? [`${previewW} × ${previewH} px`, currentMode === 'filesize' ? sizeLabel : '', 'testimg.art'].filter(Boolean)
      : ['testimg.art']
    const lines = memoLine ? [...infoLines, memoLine] : infoLines
    drawToCanvas(canvas, previewW, previewH, bg, text, lines, 0, true)
  }, [currentMode, inputSize, previewW, previewH, showInfo, memo, palette])

  const output = lastOutput?.key === settingsKey ? lastOutput : null
  const meta = output
    ? `${output.w} × ${output.h} px · ${formatBytes(output.bytes)} · ${output.format}`
    : `${previewW} × ${previewH} px`

  return (
    <section className={s.card}>
      <div className={s.head}>
        <p className={rowTitle}>{t.preview}</p>
        <p className={s.meta}>{meta}</p>
      </div>
      <div className={s.well}>
        <canvas ref={canvasRef} className={s.canvas} />
      </div>
    </section>
  )
}
