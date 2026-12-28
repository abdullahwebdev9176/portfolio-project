'use client'

import { useLayoutEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'

export default function PreviewDialog({ title, onDismiss, children, actions, onKeyDown, toolbar, viewportRef }) {
  const dialog = useRef(null)
  const heading = useId()
  const defaultViewport = useRef(null)
  const viewport = viewportRef ?? defaultViewport

  useLayoutEffect(() => {
    viewport.current.scrollTo(0, 0)
  }, [title, viewport])

  useLayoutEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog ref={dialog} onKeyDown={onKeyDown} aria-labelledby={heading} onCancel={onDismiss}
      onClick={event => { if (event.target === event.currentTarget) onDismiss() }}
      className="preview-dialog m-auto w-[min(94vw,760px)] max-w-none overflow-hidden rounded-2xl border border-slate-500/25 bg-background text-foreground shadow-2xl backdrop:bg-slate-950/70 backdrop:backdrop-blur-sm">
      <div className="flex max-h-[90dvh] flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-slate-500/20 px-4 py-3 sm:px-6">
          <h2 aria-live="polite" id={heading} className="text-lg font-semibold sm:text-xl">{title}</h2>
          <button onClick={onDismiss} aria-label="Close preview" className="cursor-pointer rounded-full p-2 hover:bg-slate-500/15">
            <X size={20} />
          </button>
        </div>
        {toolbar}
        <div ref={viewport} className="overflow-auto overscroll-contain" tabIndex={0}>{children}</div>
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-500/20 p-3 sm:gap-4 sm:px-6 sm:py-4">{actions}</div>
      </div>
    </dialog>
  )
}
