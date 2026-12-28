'use client'

import { useEffect, useRef } from 'react'

export default function HeroStats() {
  const stats = useRef(null)

  useEffect(() => {
    const root = stats.current
    const numbers = [...root.querySelectorAll('[data-target]')]
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) return

    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      function count(now) {
        const t = Math.min(1, Math.max(0, (now - start) / 1100))
        const progress = 1 - (1 - t) ** 3
        for (const el of numbers) {
          el.textContent = Math.round(Number(el.dataset.target) * progress)
        }
        if (t < 1) frame = requestAnimationFrame(count)
      }
      frame = requestAnimationFrame(count)
    })
    observer.observe(root)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <dl ref={stats} className="mt-6 flex justify-center gap-5 text-left sm:gap-8 lg:justify-start">
      {[[3, 'Years of experience'], [40, 'Projects delivered']].map(([value, label]) => (
        <div key={label} className="flex flex-col-reverse gap-1 border-slate-400/30 last:border-l last:pl-5 sm:flex-row-reverse sm:items-center sm:gap-3 sm:last:pl-8">
          <dt className="text-xs font-medium text-slate-600 sm:max-w-20 sm:text-sm dark:text-slate-300">{label}</dt>
          <dd className="font-heading text-3xl font-bold tabular-nums sm:text-4xl">
            <span className="sr-only">{value}+</span>
            <span aria-hidden="true"><span data-target={value}>{value}</span><span className="text-blue-500">+</span></span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
