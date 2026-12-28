'use client'

import Image from 'next/image'
import { useLayoutEffect, useRef, useState } from 'react'
import { Download, ExternalLink, FileText, Minus, Plus } from 'lucide-react'
import firstPage from '@/Assets/Images/cv-page-1.webp'
import secondPage from '@/Assets/Images/cv-page-2.webp'
import PreviewDialog from './PreviewDialog'

export default function CvPreview() {
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(100)
  const viewport = useRef(null)
  const focusPoint = useRef(null)

  function changeZoom(next) {
    const el = viewport.current
    focusPoint.current = {
      x: (el.scrollLeft + el.clientWidth / 2) / el.scrollWidth,
      y: el.scrollTop === 0 ? 0 : (el.scrollTop + el.clientHeight / 2) / el.scrollHeight
    }
    setZoom(next)
  }

  // Keep the same part of the document in view while resizing both pages.
  useLayoutEffect(() => {
    const el = viewport.current
    if (!el || !focusPoint.current) return
    el.scrollLeft = el.scrollWidth * focusPoint.current.x - el.clientWidth / 2
    el.scrollTop = el.scrollHeight * focusPoint.current.y - el.clientHeight / 2
    focusPoint.current = null
  }, [zoom])

  return (
    <>
      <button onClick={() => { setZoom(100); setOpen(true) }} aria-haspopup="dialog"
        className="secondary-action mt-6 cursor-pointer">
        <FileText size={18} /> Preview CV
      </button>
      {open && (
        <PreviewDialog title="CV preview" onDismiss={() => setOpen(false)}
          viewportRef={viewport}
          toolbar={
            <div className="flex items-center justify-between gap-2 border-b border-slate-500/20 px-4 py-2 text-sm sm:px-6">
              <span className="text-slate-600 dark:text-slate-300">2 pages</span>
              <div role="group" aria-label="CV zoom" className="flex items-center gap-2">
                <button className="preview-control" aria-label="Zoom out" disabled={zoom === 100} onClick={() => changeZoom(zoom - 25)}>
                  <Minus size={16} />
                </button>
                <output className="w-12 text-center font-medium tabular-nums">{zoom}%</output>
                <button className="preview-control" aria-label="Zoom in" disabled={zoom === 300} onClick={() => changeZoom(zoom + 25)}>
                  <Plus size={16} />
                </button>
              </div>
              <button className="cursor-pointer font-medium text-blue-700 disabled:text-slate-500 dark:text-blue-300 dark:disabled:text-slate-400"
                disabled={zoom === 100} onClick={() => changeZoom(100)}>Fit width</button>
            </div>
          }
          actions={<>
            <a href="/Muhammad_Abdullah_CV.pdf" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400">
              Open PDF <ExternalLink size={16} />
            </a>
            <a href="/Muhammad_Abdullah_CV.pdf" download="CV_Muhammad_Abdullah_FS.pdf" className="primary-action">
              <Download size={16} /> Download CV
            </a>
          </>}>
          <div style={{ width: `${zoom}%` }} className="space-y-3 bg-slate-500/10 p-2 sm:p-4">
            {[firstPage, secondPage].map((page, index) => (
              <Image key={page.src} src={page} unoptimized alt={`Muhammad Abdullah, Full Stack Developer, CV page ${index + 1} of 2`} className="w-full shadow-sm" />
            ))}
          </div>
        </PreviewDialog>
      )}
    </>
  )
}
