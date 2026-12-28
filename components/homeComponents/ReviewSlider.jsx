'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function ReviewSlider({ children }) {
  const track = useRef(null)
  const [{ index, pages }, setPosition] = useState({ index: 0, pages: 1 })

  useEffect(() => {
    const row = track.current
    function sync() {
      const step = row.children[1]?.offsetLeft || row.clientWidth
      setPosition({
        index: Math.round(row.scrollLeft / step),
        pages: Math.round((row.scrollWidth - row.clientWidth) / step) + 1,
      })
    }
    const observer = new ResizeObserver(sync)
    observer.observe(row)
    observer.observe(row.firstElementChild)
    row.addEventListener('scroll', sync)
    return () => {
      observer.disconnect()
      row.removeEventListener('scroll', sync)
    }
  }, [])

  function goTo(page) {
    const row = track.current
    const target = row.children[(page + pages) % pages]
    row.scrollTo({ left: target.offsetLeft })
  }

  return (
    <div className="mt-7" role="region" aria-label="Reviews" aria-roledescription="carousel">
      <div ref={track} tabIndex={0}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            goTo(index + (event.key === 'ArrowRight' ? 1 : -1))
          }
        }}
        className="relative grid auto-cols-[100%] grid-flow-col snap-x snap-mandatory gap-[20px] overflow-x-auto pb-1 motion-safe:scroll-smooth [scrollbar-width:none] md:auto-cols-[calc(50%-10px)] has-[>figure:only-child]:auto-cols-[100%] [&::-webkit-scrollbar]:hidden">
        {children}
      </div>
      {pages > 1 && (
        <div className="mt-4 flex items-center justify-center sm:gap-2">
          <button type="button" aria-label="Previous review" onClick={() => goTo(index - 1)}
            className="panel grid size-11 cursor-pointer place-items-center hover:text-blue-500"><ChevronLeft /></button>
          {Array.from({ length: pages }, (_, page) => (
            <button key={page} type="button" aria-label={`Show review ${page + 1}`}
              aria-current={page === index ? 'true' : undefined} onClick={() => goTo(page)}
              className="grid h-11 w-6 cursor-pointer place-items-center">
              <span className={`h-2 rounded-full motion-safe:transition-all ${page === index ? 'w-5 bg-blue-500' : 'w-2 bg-slate-400/60'}`} />
            </button>
          ))}
          <button type="button" aria-label="Next review" onClick={() => goTo(index + 1)}
            className="panel grid size-11 cursor-pointer place-items-center hover:text-blue-500"><ChevronRight /></button>
        </div>
      )}
    </div>
  )
}
