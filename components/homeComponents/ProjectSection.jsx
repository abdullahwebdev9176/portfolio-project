'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { assets } from '@/Assets/data'

const featured = [
  {
    title: 'Service Markaz',
    desc: 'I built a marketplace where people can find verified providers nearby, read reviews and get in touch. I added JWT sign-in and provider analytics, then deployed it on AWS.',
    image: assets.serviceMarkaz,
    link: 'https://www.servicemarkaz.com/',
    tags: ['Next.js', 'React', 'MongoDB', 'Tailwind CSS', 'AWS']
  },
  {
    title: 'Strongs Marine',
    desc: 'I connected the dealership site to live inventory APIs so buyers can filter new and pre-owned boats by brand, check availability and explore pricing and specifications.',
    image: assets.strongsMarine,
    link: 'https://www.strongsmarine.com/',
    tags: ['React', 'Next.js', 'REST APIs']
  },
  {
    title: 'Singleton Marine',
    desc: 'I built location-based inventory and a side-by-side boat comparison tool. Customers can compare specifications and contact their local dealership through HubSpot forms.',
    image: assets.singletonMarine,
    link: 'https://singletonmarine.com/',
    tags: ['React', 'Next.js', 'HubSpot', 'Termly']
  },
  {
    title: 'Wake Works',
    desc: 'I turned the store designs into responsive Shopify layouts, built custom Liquid sections and integrated third-party apps for the storefront.',
    image: assets.wakeWorks,
    link: 'https://wakeworks.com/',
    tags: ['Shopify', 'Liquid', 'JavaScript']
  }
]

const projects = [
  ...featured,
  {
    title: "Tobler Marina",
    desc: "Built the frontend and backend, developing multiple modules including inventory management, dealership listings, and team management.",
    image: assets.tobler,
    link: "https://www.toblermarina.com/",
    tags: ["Node.js", "APIs", "jQuery", "Bootstrap", "CSS"]
  },
  {
    title: "Chelan Bay Marina",
    desc: "Built the frontend and backend, developing multiple modules including inventory management and dealership listings.",
    image: assets.chelanBay,
    link: "https://chelanbaymarina.com/",
    tags: ["Node.js", "APIs", "jQuery", "Bootstrap", "CSS"]
  },
  {
    title: "Bay Marine Boats",
    desc: "Built the complete frontend and backend, developing multiple modules including teams, tournament results, and careers.",
    image: assets.bayMarine,
    link: "https://www.baymarineboats.com/",
    tags: ["Node.js", "APIs", "jQuery", "Bootstrap", "CSS"]
  },
  {
    title: "Pocket Yacht Company",
    desc: "Built the complete frontend and backend, developing multiple modules including teams and careers.",
    image: assets.pocketYachtCompany,
    link: "https://pocketyachtco.com/",
    tags: ["Node.js", "APIs", "jQuery", "Bootstrap", "CSS"]
  },
  {
    title: "Blog Website",
    desc: "A modern healthcare blogging platform with optimized performance, high readability, and clean typography.",
    image: assets.blogImg,
    link: "https://hafsa-health-blogger.vercel.app/",
    tags: ["Next.js", "React", "Tailwind CSS"]
  },
  {
    title: "AlKhidmet Website",
    desc: "A welfare foundation platform highlighting community campaigns, volunteering, and online donation channels.",
    image: assets.alkhidmet,
    link: "https://alkhidmat-foundation-chiniot.vercel.app/",
    tags: ["Next.js", "React", "Tailwind CSS", "Vercel"]
  },
  {
    title: "CSTATS Website",
    desc: "A statistics and data analytics dashboard featuring real-time data charts and clean metrics filtering.",
    image: assets.cstats,
    link: "https://cstats.io/",
    tags: ["React", "Tailwind CSS", "APIs"]
  }
]

export default function ProjectSection() {
  const [filter, setFilter] = useState('Featured')
  const visibleProjects = filter === 'Featured' ? featured
    : projects.filter(project => filter === 'All' || project.tags.includes(filter))

  return (
    <section id="projects" className="portfolio-section">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2 className="section-title">Selected projects</h2>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {['Featured', 'All', 'Next.js', 'React', 'Node.js', 'Shopify'].map(category => (
            <button key={category} onClick={() => setFilter(category)} aria-pressed={filter === category}
              className="cursor-pointer rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-500 aria-pressed:border-blue-600 aria-pressed:bg-blue-600 aria-pressed:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-400 dark:aria-pressed:border-blue-600 dark:aria-pressed:bg-blue-600 dark:aria-pressed:text-white">
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2" aria-live="polite">
        {visibleProjects.map(project => (
          <a key={project.title} href={project.link} target="_blank" rel="noreferrer"
            className="panel group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-600/10">
            <div className="relative aspect-[2.16] overflow-hidden border-b border-slate-500/15">
              <Image src={project.image} alt="" fill sizes="(min-width: 1240px) 560px, (min-width: 768px) 46vw, 95vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <h3 className="flex items-center justify-between gap-3 text-xl font-semibold tracking-tight group-hover:text-blue-500 sm:text-2xl">
                {project.title}
                <ArrowUpRight className="text-blue-500 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </h3>
              <p className="body-copy mt-3 mb-5 text-sm sm:text-base">{project.desc}</p>
              <ul className="mt-auto flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <li key={tag} className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">{tag}</li>
                ))}
              </ul>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
