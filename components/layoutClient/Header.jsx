'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useTheme } from 'next-themes'
import { ArrowUpRight, CodeXml, Menu, X, Sun, Moon } from 'lucide-react'

const navLinks = [
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Image Converter', href: '/image-converter' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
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
        <nav id="navigation" className={`${isMenuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-5 bg-background p-6 shadow-xl lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:bg-transparent lg:p-0 lg:shadow-none`}>
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} onClick={closeMenu}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400">
              {link.label}
            </Link>
          ))}
          <Link href="/#contact" onClick={closeMenu} className="text-sm font-semibold text-blue-500 lg:hidden">Contact</Link>
        </nav>
        <div className="flex items-center gap-3 sm:gap-5">
          <button onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            className="cursor-pointer rounded-full border border-slate-400/25 p-2.5 hover:border-blue-400" aria-label="Toggle theme">
            <Sun size={18} className="hidden dark:block" />
            <Moon size={18} className="dark:hidden" />
          </button>
          <Link href="/#contact" onClick={closeMenu} className="primary-action hidden sm:flex sm:px-5 sm:py-2.5 sm:text-sm">
            Let’s talk <ArrowUpRight size={17} />
          </Link>
          <button className="cursor-pointer p-1 lg:hidden" aria-label="Toggle menu"
            aria-expanded={isMenuOpen} aria-controls="navigation" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
