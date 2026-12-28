'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Download, ExternalLink, FileText } from 'lucide-react'
import firstPage from '@/Assets/Images/cv-page-1.webp'
import secondPage from '@/Assets/Images/cv-page-2.webp'
import PreviewDialog from './PreviewDialog'

export default function CvPreview() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button onClick={() => setOpen(true)} aria-haspopup="dialog"
        className="secondary-action mt-6 cursor-pointer">
        <FileText size={18} /> Preview CV
      </button>
      {open && (
        <PreviewDialog title="CV preview" onDismiss={() => setOpen(false)}
          actions={<>
            <a href="/Muhammad_Abdullah_CV.pdf" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400">
              Open PDF <ExternalLink size={16} />
            </a>
            <a href="/Muhammad_Abdullah_CV.pdf" download="CV_Muhammad_Abdullah_FS.pdf" className="primary-action">
              <Download size={16} /> Download CV
            </a>
          </>}>
          <div className="space-y-3 bg-slate-500/10 p-2 sm:p-4">
            {[firstPage, secondPage].map((page, index) => (
              <Image key={page.src} src={page} unoptimized alt={`CV page ${index + 1} of 2`} className="w-full shadow-sm" />
            ))}
          </div>
        </PreviewDialog>
      )}
    </>
  )
}
