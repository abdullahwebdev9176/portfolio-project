'use client'

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import {
  SiReact, SiNextdotjs, SiTypescript, SiPython, SiNodedotjs, SiPostgresql,
  SiDocker, SiMongodb, SiTailwindcss, SiShopify, SiLangchain, SiGithubactions
} from 'react-icons/si'

const technologies = [
  [SiReact, 'React', 'text-cyan-600 dark:text-cyan-300'],
  [SiNextdotjs, 'Next.js', 'text-foreground'],
  [SiTypescript, 'TypeScript', 'text-blue-500'],
  [SiPython, 'Python', 'text-yellow-500'],
  [SiNodedotjs, 'Node.js', 'text-green-600 dark:text-green-400'],
  [SiPostgresql, 'PostgreSQL', 'text-blue-500'],
  [SiMongodb, 'MongoDB', 'text-green-600'],
  [SiTailwindcss, 'Tailwind CSS', 'text-cyan-500'],
  [SiDocker, 'Docker', 'text-blue-500'],
  [SiLangchain, 'LangChain', 'text-teal-600 dark:text-teal-400'],
  [SiShopify, 'Shopify', 'text-lime-600'],
  [SiGithubactions, 'GitHub Actions', 'text-blue-500']
]

export default function TechnologyStrip() {
  const [paused, setPaused] = useState(false)
  return (
    <div className="flex items-center gap-3 border-t border-slate-500/20 py-6">
      <div className="logo-window min-w-0 overflow-hidden motion-reduce:overflow-x-auto">
        <div className="logo-track flex w-max" data-paused={paused}>
          {[0, 1].map(copy => (
            <ul key={copy} aria-label="Core technologies" aria-hidden={copy === 1}
              className="flex items-center motion-reduce:last:hidden">
              {technologies.map(([Icon, name, color]) => (
                <li key={name} className="flex items-center gap-2.5 px-5 font-semibold tracking-tight text-slate-600 sm:px-7 dark:text-slate-300">
                  <Icon aria-hidden="true" size={26} className={color} /> {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button onClick={() => setPaused(!paused)} aria-label={paused ? 'Play technology slider' : 'Pause technology slider'}
        className="shrink-0 cursor-pointer rounded-full border border-slate-400/35 p-2.5 text-slate-600 hover:border-blue-500 motion-reduce:hidden dark:text-slate-300">
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  )
}
