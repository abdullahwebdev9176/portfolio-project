'use client'

import { TypeAnimation } from 'react-type-animation'

export default function HeroTitle() {
  return (
    <h1 className="mt-6 min-h-[2.12em] text-[min(11.5vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.05em] lg:text-[min(5.5vw,4.6rem)]">
      <span className="sr-only motion-reduce:not-sr-only">Muhammad Abdullah</span>
      <span aria-hidden="true" className="motion-reduce:hidden">
        <TypeAnimation
          sequence={[
            'Muhammad\nAbdullah', 2000,
            'Full Stack Web\nDeveloper', 2000,
            'Figma to\nCode Expert', 2000,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
          className="block whitespace-pre bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent first-line:text-foreground after:text-blue-500 dark:from-blue-400 dark:to-indigo-400"
        />
      </span>
    </h1>
  )
}
