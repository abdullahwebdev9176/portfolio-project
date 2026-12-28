import { BriefcaseBusiness, GraduationCap } from 'lucide-react'

const milestones = [
  {
    icon: BriefcaseBusiness,
    dates: 'Feb 2023 – Apr 2026',
    title: 'Full Stack Developer',
    organization: 'Vizz Web Solutions',
    detail: 'Delivered 40+ websites and applications, including Shopify stores and AI document search tools. Worked with designers, mentored teammates and improved page speed and SEO.'
  },
  {
    icon: GraduationCap,
    dates: 'Aug 2021 – Sep 2024',
    title: 'BS in Computer Science',
    organization: 'Virtual University of Pakistan'
  }
]

export default function ExperienceTimeline() {
  return (
    <ol id="experience" aria-label="Experience and education" className="scroll-mt-24">
      {milestones.map(({ icon: Icon, dates, title, organization, detail }) => (
        <li key={title} className="relative flex gap-5 pb-9 last:pb-0 before:absolute before:top-12 before:bottom-0 before:left-6 before:border-l before:border-blue-500/30 last:before:hidden">
          <div className="grid size-12 shrink-0 place-items-center rounded-2xl border border-blue-500/15 bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <Icon size={22} />
          </div>
          <div>
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400">{dates}</p>
            <h3 className="mt-1 text-xl font-semibold">{title}</h3>
            <p className="mt-1 text-slate-600 dark:text-slate-300">{organization}</p>
            {detail && <p className="body-copy mt-3 text-sm">{detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}
