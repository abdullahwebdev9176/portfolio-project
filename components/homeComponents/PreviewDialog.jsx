'use client'

import { useLayoutEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'

export default function PreviewDialog({ title, onDismiss, children, actions }) {
  const dialog = useRef(null)
  const heading = useId()

  useLayoutEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog ref={dialog} aria-labelledby={heading} onCancel={onDismiss}
      onClick={event => { if (event.target === event.currentTarget) onDismiss() }}
      className="preview-dialog m-auto w-[min(94vw,760px)] max-w-none overflow-hidden rounded-2xl border border-slate-500/25 bg-background text-foreground shadow-2xl backdrop:bg-slate-950/70 backdrop:backdrop-blur-sm">
      <div className="flex max-h-[90dvh] flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-slate-500/20 px-4 py-3 sm:px-6">
          <h2 id={heading} className="text-lg font-semibold sm:text-xl">{title}</h2>
          <button onClick={onDismiss} aria-label="Close preview" className="cursor-pointer rounded-full p-2 hover:bg-slate-500/15">
            <X size={20} />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain" tabIndex={0}>{children}</div>
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-500/20 p-4 sm:px-6">{actions}</div>
      </div>
    </dialog>
  )
}
