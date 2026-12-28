'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowUp } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const [contactVisible, setContactVisible] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 300)
    const observer = new IntersectionObserver(([entry]) => setContactVisible(entry.isIntersecting))
    const contact = document.getElementById('contact')
    if (contact) observer.observe(contact)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [pathname])

  return (
    <div className="fixed right-1 bottom-2 z-40 flex flex-col items-center gap-3 sm:right-6 sm:bottom-6">
      {isVisible && (
        <button onClick={() => window.scrollTo({ top: 0 })}
          className="glass cursor-pointer rounded-full p-2 sm:p-3 shadow-lg transition hover:text-blue-500"
          aria-label="Back to Top">
          <ArrowUp size={19} />
        </button>
      )}
      {pathname === '/' && !contactVisible && (
        <a href="https://wa.me/923460779176" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
          className="hidden lg:block rounded-full bg-emerald-600 p-3 text-white shadow-lg transition hover:scale-105 hover:bg-emerald-700">
          <SiWhatsapp size={22} />
        </a>
      )}
    </div>
  )
}
