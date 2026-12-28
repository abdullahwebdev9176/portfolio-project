'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Github, GitCommitHorizontal } from 'lucide-react'

const profile = 'https://github.com/abdullahverse9176'
const colors = ['bg-slate-200 dark:bg-slate-800', 'bg-blue-200 dark:bg-blue-950', 'bg-blue-400 dark:bg-blue-800', 'bg-blue-600 dark:bg-blue-500', 'bg-blue-800 dark:bg-blue-300']

function Calendar({ days }) {
  const active = days.filter(([, level]) => level).length
  return (
    <div className="panel mt-6 p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold">{active} active days <span className="body-copy text-sm font-normal">since {days[0][0]}</span></h3>
        <div className="body-copy flex items-center gap-1 text-xs">Less {colors.map(color => <span key={color} className={`size-3 rounded-xs ${color}`} />)} More</div>
      </div>
      <div className="overflow-x-auto" dir="rtl">
        <div dir="ltr" className="grid min-w-[650px] grid-flow-col auto-cols-fr grid-rows-7 gap-1" aria-hidden="true">
          {days.map(([date, level], index) => (
            <span key={date} title={`${date} · Activity level ${level}/4`}
              style={index === 0 ? { gridRowStart: new Date(date).getUTCDay() + 1 } : undefined}
              className={`aspect-square rounded-[3px] hover:ring-2 hover:ring-blue-400 ${colors[level]}`} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function GithubActivity() {
  const [data, setData] = useState(null)
  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/github', { signal: controller.signal })
      .then(response => response.ok ? response.json() : {})
      .then(setData)
      .catch(() => { if (!controller.signal.aborted) setData({}) })
    return () => controller.abort()
  }, [])
  const { days = [], commits = [], languages = [], projects = [] } = data || {}

  return (
    <section className="portfolio-section" id="github">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Public work</p>
          <h2 className="section-title">GitHub activity</h2>
        </div>
        <a className="secondary-action" href={profile} target="_blank" rel="noreferrer"><Github size={18} /> @abdullahverse9176 <ArrowUpRight size={16} /></a>
      </div>
      {!data && <p role="status" className="body-copy mt-6">Loading GitHub activity…</p>}
      {data && !days.length && !commits.length && !projects.length && !languages.length &&
        <p className="body-copy mt-6">Visit my GitHub profile for the latest activity.</p>}
      {days.length > 0 && <Calendar days={days} />}
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {commits.length > 0 && (
          <div className="panel min-w-0 p-5 sm:p-6">
            <h3 className="mb-2 text-lg font-semibold">Recent commits</h3>
            {commits.map(({ url, message, repo, date }) => (
              <a key={url} href={url} target="_blank" rel="noreferrer" className="group block border-b border-slate-500/15 py-3 last:border-0">
                <span className="body-copy flex flex-wrap items-center gap-2 text-xs"><GitCommitHorizontal size={16} /> {repo} · {date}</span>
                <span className="mt-1 block truncate font-medium group-hover:text-blue-500">{message}</span>
              </a>
            ))}
          </div>
        )}
        {(projects.length > 0 || languages.length > 0) && (
          <div className="panel p-5 sm:p-6">
            {projects.length > 0 && <h3 className="mb-2 text-lg font-semibold">Featured repositories</h3>}
            {projects.map(({ name, language }) => (
              <a key={name} href={`${profile}/${name}`} target="_blank" rel="noreferrer" className="flex flex-wrap items-center gap-2 py-2 text-sm font-medium hover:text-blue-500">
                {name}<span className="body-copy ml-auto text-xs">{language}</span><ArrowUpRight size={16} />
              </a>
            ))}
            {languages.length > 0 && (
              <>
                <h3 className="mt-5 mb-3 font-semibold">Top languages by repository count</h3>
                <div className="flex flex-wrap gap-2">
                  {languages.map(([name, count]) => <span key={name} className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-800 dark:text-blue-300">{name} · {count}</span>)}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
