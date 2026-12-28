'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { SiWhatsapp } from 'react-icons/si'
import { ArrowUpRight, CodeXml, Menu, X, Sun, Moon } from 'lucide-react'

const navLinks = [
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Blog', href: '/blog' },
  { label: 'Image Converter', href: '/image-converter' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const pathname = usePathname()
  const [active, setActive] = useState('')
  const progress = useRef(null)

  useEffect(() => {
    let frame
    function update() {
      const range = document.documentElement.scrollHeight - window.innerHeight
      const ratio = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0
      progress.current.style.transform = `scaleX(${ratio})`
      if (pathname !== '/') return

      const sections = document.querySelectorAll('main section[id]')
      const current = Array.from(sections).findLast(section =>
        section.getBoundingClientRect().top <= Math.min(180, window.innerHeight * 0.3))
      setActive(current ? `/#${current.id}` : '')
    }
    function scheduleUpdate() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(document.body)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    scheduleUpdate()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      cancelAnimationFrame(frame)
    }
  }, [pathname])

  const SectionLink = pathname === '/' ? 'a' : Link
  const currentLink = pathname === '/' ? active : pathname
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 glass" onKeyDown={event => {
      if (event.key === 'Escape') closeMenu()
    }}>
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <Link href="/" onClick={closeMenu} className="flex items-center gap-2 font-heading text-lg font-bold tracking-tight sm:text-xl">
          <CodeXml className="text-blue-600 dark:text-blue-400" size={28} strokeWidth={2.5} />
          M. Abdullah
        </Link>
        <nav id="navigation" className={`${isMenuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-5 bg-background p-6 shadow-xl max-lg:max-h-[calc(100dvh-74px)] max-lg:overflow-y-auto lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:bg-transparent lg:p-0 lg:shadow-none`}>
          {navLinks.map(link => {
            const NavLink = link.href.startsWith('/#') ? SectionLink : Link
            return (
              <NavLink key={link.href} href={link.href} onClick={closeMenu}
                aria-current={currentLink === link.href ? 'location' : undefined}
                className="nav-item text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400">
                {link.label}
              </NavLink>
            )
          })}
          <SectionLink href="/#contact" aria-current={currentLink === '/#contact' ? 'location' : undefined} onClick={closeMenu} className="text-sm font-semibold text-blue-500 lg:hidden">Contact</SectionLink>
        </nav>
        <div className="flex items-center gap-2 sm:gap-5">
          {pathname === '/' && (
            <a href="https://wa.me/923460779176" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
              className="rounded-full bg-emerald-600 p-2.5 text-white lg:hidden">
              <SiWhatsapp size={18} />
            </a>
          )}
          <button onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            className="cursor-pointer rounded-full border border-slate-400/25 p-2.5 hover:border-blue-400" aria-label="Toggle theme">
            <Sun size={18} className="hidden dark:block" />
            <Moon size={18} className="dark:hidden" />
          </button>
          <SectionLink href="/#contact" aria-current={currentLink === '/#contact' ? 'location' : undefined} onClick={closeMenu} className="primary-action aria-current:ring-2 aria-current:ring-blue-400 aria-current:ring-offset-2 aria-current:ring-offset-background hidden sm:flex sm:px-5 sm:py-2.5 sm:text-sm">
            Let’s talk <ArrowUpRight size={17} />
          </SectionLink>
          <button className="cursor-pointer py-1 lg:hidden" aria-label="Toggle menu"
            aria-expanded={isMenuOpen} aria-controls="navigation" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <div ref={progress} style={{ transform: 'scaleX(0)' }} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-blue-500 to-indigo-400" />
    </header>
  )
}
