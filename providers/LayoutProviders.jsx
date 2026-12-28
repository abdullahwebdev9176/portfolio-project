'use client'

import React, { useEffect } from 'react'
import Header from '@/components/layoutClient/Header'
import Footer from '@/components/layoutClient/Footer'
import ScrollToTop from '@/components/layoutClient/ScrollToTop'
import { ThemeProvider } from 'next-themes'

const LayoutProviders = ({ children }) => {
  const glow = React.useRef(null)
  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    const move = event => {
      if (!media.matches) return
      glow.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <div className="flex flex-col min-h-screen relative overflow-clip">
        {/* Ambient background decoration */}
        <div className="absolute top-0 left-[-10%] w-[50%] h-[650px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none -z-10" />
        <div className="absolute bottom-0 right-[-10%] w-[50%] h-[700px] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none -z-10" />
        
        <div ref={glow} aria-hidden="true" className="pointer-glow pointer-events-none fixed -top-80 -left-80 z-30 size-[40rem] rounded-full motion-reduce:hidden" />

        <Header />
        <main className="flex-grow grid-bg">
          {children}
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </ThemeProvider>
  )
}

export default LayoutProviders