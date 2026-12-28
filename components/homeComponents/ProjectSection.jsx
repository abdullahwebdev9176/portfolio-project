'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Search, Star, X } from 'lucide-react'
import PreviewDialog from './PreviewDialog'
import { assets } from '@/Assets/data'

const featured = [
  {
    title: 'Service Markaz',
    desc: 'I built a marketplace where people can find verified providers nearby, read reviews and get in touch. I added JWT sign-in and provider analytics, then deployed it on AWS.',
    challenge: "How can someone find a trusted provider close to home?",
    features: [
      "Search by location using database-backed filters",
      "Compare verified profiles, reviews and featured listings",
      "Track leads and activity from a provider dashboard"
    ],
    image: assets.serviceMarkaz,
    link: 'https://www.servicemarkaz.com/',
    tags: ['Next.js', 'React', 'MongoDB', 'Tailwind CSS', 'AWS']
  },
  {
    title: 'Strongs Marine',
    desc: 'I connected the dealership site to live inventory APIs so buyers can filter new and pre-owned boats by brand, check availability and explore pricing and specifications.',
    challenge: "How can shoppers tell which boats are available before visiting a dealer?",
    features: [
      "Pull inventory, prices and availability from REST APIs",
      "Filter new and pre-owned boats and yachts",
      "Connect listings with service, location and financing information"
    ],
    image: assets.strongsMarine,
    link: 'https://www.strongsmarine.com/',
    tags: ['React', 'Next.js', 'REST APIs']
  },
  {
    title: 'Singleton Marine',
    desc: 'I built location-based inventory and a side-by-side boat comparison tool. Customers can compare specifications and contact their local dealership through HubSpot forms.',
    challenge: "How can buyers compare models across dealerships without losing their selected location?",
    features: [
      "Show nearby inventory, services and store information",
      "Compare boat specifications side by side",
      "Route inquiries through dynamically configured HubSpot forms"
    ],
    image: assets.singletonMarine,
    link: 'https://singletonmarine.com/',
    tags: ['React', 'Next.js', 'HubSpot', 'Termly']
  },
  {
    title: 'Wake Works',
    desc: 'I turned the store designs into responsive Shopify layouts, built custom Liquid sections and integrated third-party apps for the storefront.',
    challenge: "How can a custom storefront stay consistent across screen sizes and remain easy to edit?",
    features: [
      "Translate the approved designs into responsive layouts",
      "Build reusable sections with Shopify Liquid",
      "Configure and integrate third-party storefront apps"
    ],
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
    challenge: "How can the marina manage inventory, dealership information and staff listings together?",
    features: [
      "Build the inventory management module",
      "Organize dealership listings and team information"
    ],
    image: assets.tobler,
    link: "https://www.toblermarina.com/",
    tags: ["Node.js", "APIs", "jQuery", "Bootstrap", "CSS"]
  },
  {
    title: "Chelan Bay Marina",
    desc: "Built the frontend and backend, developing multiple modules including inventory management and dealership listings.",
    challenge: "How can boat shoppers browse inventory alongside dealership information?",
    features: [
      "Connect front-end inventory views to back-end data",
      "Build dealership listings for the marina"
    ],
    image: assets.chelanBay,
    link: "https://chelanbaymarina.com/",
    tags: ["Node.js", "APIs", "jQuery", "Bootstrap", "CSS"]
  },
  {
    title: "Bay Marine Boats",
    desc: "Built the complete frontend and backend, developing multiple modules including teams, tournament results, and careers.",
    challenge: "How can visitors find staff, tournament results and open positions in one place?",
    features: [
      "Build team and careers pages",
      "Publish tournament results through a dedicated module"
    ],
    image: assets.bayMarine,
    link: "https://www.baymarineboats.com/",
    tags: ["Node.js", "APIs", "jQuery", "Bootstrap", "CSS"]
  },
  {
    title: "Pocket Yacht Company",
    desc: "Built the complete frontend and backend, developing multiple modules including teams and careers.",
    challenge: "How can customers and job applicants find the right company information?",
    features: [
      "Create team profiles for visitors",
      "Develop the careers module across the frontend and backend"
    ],
    image: assets.pocketYachtCompany,
    link: "https://pocketyachtco.com/",
    tags: ["Node.js", "APIs", "jQuery", "Bootstrap", "CSS"]
  },
  {
    title: "Blog Website",
    desc: "A modern healthcare blogging platform with optimized performance, high readability, and clean typography.",
    challenge: "How can longer health articles stay readable on smaller screens?",
    features: [
      "Use clear typography for articles",
      "Deliver responsive pages with Next.js and Tailwind CSS"
    ],
    image: assets.blogImg,
    link: "https://hafsa-health-blogger.vercel.app/",
    tags: ["Next.js", "React", "Tailwind CSS"]
  },
  {
    title: "AlKhidmet Website",
    desc: "A welfare foundation platform highlighting community campaigns, volunteering, and online donation channels.",
    challenge: "How can visitors move from learning about a campaign to taking part?",
    features: [
      "Showcase community campaigns",
      "Surface volunteer opportunities and online donation channels"
    ],
    image: assets.alkhidmet,
    link: "https://alkhidmat-foundation-chiniot.vercel.app/",
    tags: ["Next.js", "React", "Tailwind CSS", "Vercel"]
  },
  {
    title: "CSTATS Website",
    desc: "A statistics and data analytics dashboard featuring real-time data charts and clean metrics filtering.",
    challenge: "How can users explore real-time statistics without losing sight of the metrics they need?",
    features: [
      "Display API data in charts",
      "Filter metrics in a responsive React dashboard"
    ],
    image: assets.cstats,
    link: "https://cstats.io/",
    tags: ["React", "Tailwind CSS", "APIs"]
  }
]

function TechnologyTags({ tags }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map(tag => (
        <li key={tag} className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">{tag}</li>
      ))}
    </ul>
  )
}

function ProjectDetails({ results, project, onSelect, onDismiss }) {
  const swipe = useRef(null)
  const position = results.indexOf(project)

  function startSwipe(event) {
    if (event.pointerType !== 'touch') return
    swipe.current = event.isPrimary ? { x: event.clientX, y: event.clientY } : null
  }

  function endSwipe(event) {
    if (!swipe.current) return
    const dx = event.clientX - swipe.current.x
    const dy = event.clientY - swipe.current.y
    swipe.current = null
    if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 2)) move(dx < 0 ? 1 : -1)
  }

  function move(step) {
    onSelect(results[(position + step + results.length) % results.length])
  }

  function handleKey(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return (
    <PreviewDialog title={project.title} onDismiss={onDismiss} onKeyDown={handleKey}
      actions={<>
        {results.length > 1 && (
          <div className="mr-auto flex items-center gap-1 sm:gap-3">
            <button onClick={() => move(-1)} className="preview-control" aria-label="Previous project" title="Previous project (←)">
              <ChevronLeft size={18} />
            </button>
            <span className="text-xs font-medium tabular-nums sm:text-sm">{position + 1} / {results.length}</span>
            <button onClick={() => move(1)} className="preview-control" aria-label="Next project" title="Next project (→)">
              <ChevronRight size={18} />
            </button>
          </div>
        )}
        <a href={project.link} target="_blank" rel="noreferrer" className="primary-action px-3 py-2.5 text-sm">
          Visit website <ArrowUpRight size={16} />
        </a>
      </>}>
      <div className="touch-pan-y touch-pinch-zoom" onPointerDown={startSwipe} onPointerUp={endSwipe}
        onPointerCancel={() => { swipe.current = null }}>
        <Image src={project.image} loading="eager" placeholder="blur" alt={`${project.title} website`} sizes="(min-width: 800px) 760px, 94vw" className="w-full" />
        <div className="space-y-5 p-5 sm:p-7">
          <div>
            <h3 className="eyebrow">The challenge</h3>
            <p className="font-medium sm:text-lg">{project.challenge}</p>
          </div>
          <div>
            <h3 className="eyebrow">What I built</h3>
            <ul className="space-y-2">
              {project.features.map(feature => (
                <li key={feature} className="body-copy flex gap-2 text-sm sm:text-base">
                  <Check className="mt-1 shrink-0 text-blue-500" size={17} />{feature}
                </li>
              ))}
            </ul>
          </div>
          <TechnologyTags tags={project.tags} />
        </div>
      </div>
    </PreviewDialog>
  )
}

// Allow common spellings such as "Next.js", "nextjs" and "Next JS".
function normalizeSearch(text) {
  return text.toLowerCase().replace(/\./g, '').replace(/\b(next|node)\s+js\b/g, '$1js')
}

export default function ProjectSection() {
  const [selected, setSelected] = useState(null)
  const [chosenFilter, setChosenFilter] = useState(null)
  const [query, setQuery] = useState('')
  const search = useRef(null)
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean)
  // Start with highlights, but search the entire collection by default.
  const filter = chosenFilter ?? (terms.length ? 'All' : 'Featured')
  const visibleProjects = (filter === 'Featured' ? featured : projects).filter(project => {
    if (!['All', 'Featured'].includes(filter) && !project.tags.includes(filter)) return false
    const text = normalizeSearch([project.title, ...project.tags, project.desc, ...project.features].join(' '))
    return terms.every(term => text.includes(term))
  })

  function clearSearch() {
    setQuery('')
    search.current.focus()
  }

  return (
    <section id="projects" className="portfolio-section">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2 className="section-title">Selected projects</h2>
        </div>
        <div className="relative w-full sm:w-80">
          <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400" />
          <input ref={search} type="search" value={query} onChange={event => setQuery(event.target.value)}
            aria-label="Search projects" placeholder="Search by name or tech"
            className="panel w-full rounded-xl py-3 pr-10 pl-11 text-base sm:text-sm placeholder:text-slate-500 focus:outline-2 focus:outline-blue-500 dark:placeholder:text-slate-400 [&::-webkit-search-cancel-button]:hidden" />
          {query && (
            <button onClick={clearSearch} aria-label="Clear search" className="absolute top-1/2 right-1 -translate-y-1/2 cursor-pointer rounded-full p-2.5 hover:text-blue-500">
              <X size={16} />
            </button>
          )}
        </div>
      </div>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {['Featured', 'All', 'Next.js', 'React', 'Node.js', 'Shopify'].map(category => (
            <button key={category} onClick={() => setChosenFilter(category)} aria-pressed={filter === category}
              className="cursor-pointer rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-500 aria-pressed:border-blue-600 aria-pressed:bg-blue-600 aria-pressed:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-400 dark:aria-pressed:border-blue-600 dark:aria-pressed:bg-blue-600 dark:aria-pressed:text-white">
              {category}
            </button>
          ))}
        </div>
        <span role="status" className="text-sm text-slate-600 dark:text-slate-400">
          {visibleProjects.length} of {projects.length} projects
        </span>
      </div>
      {visibleProjects.length === 0 && (
        <div className="panel px-5 py-10 text-center">
          <h3 className="font-semibold">No matching projects</h3>
          <p className="body-copy mt-2 text-sm">Try another keyword or remove the current filter.</p>
          <button className="secondary-action mt-5 cursor-pointer" onClick={() => {
            setChosenFilter('All')
            clearSearch()
          }}>Show all projects</button>
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2">
        {visibleProjects.map(project => (
          <article key={project.title} className="panel group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-600/10">
            <div className="flex items-center justify-between gap-2 bg-slate-100 px-4 py-2 text-xs dark:bg-slate-900">
              <span className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <span aria-hidden="true" className="mr-1 hidden gap-1 sm:flex">
                  {[1, 2, 3].map(dot => <span key={dot} className="size-1.5 rounded-full bg-slate-400/50" />)}
                </span>
                {new URL(project.link).hostname.replace(/^www\./, '')}
              </span>
              {featured.includes(project) && (
                <span className="flex items-center gap-1 font-medium text-blue-700 dark:text-blue-300">
                  <Star size={12} fill="currentColor" /> Featured
                </span>
              )}
            </div>
            <button className="project-preview relative aspect-[2.55] cursor-pointer overflow-hidden border-b border-slate-500/15"
              aria-label={`Preview ${project.title}`} aria-haspopup="dialog" onClick={() => setSelected(project)}>
              <Image src={project.image} alt="" fill sizes="(min-width: 1240px) 560px, (min-width: 768px) 46vw, 95vw"
                className="object-cover object-top" />
            </button>
            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{project.title}</h3>
              <p className="body-copy mt-3 mb-5 text-sm sm:text-base">{project.desc}</p>
              <div className="mt-auto">
                <TechnologyTags tags={project.tags} />
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-500/15 pt-4 text-sm font-semibold">
                  <button className="inline-flex cursor-pointer items-center gap-1.5 text-blue-700 hover:underline dark:text-blue-400"
                    aria-haspopup="dialog" onClick={() => setSelected(project)}>
                    View details <ArrowRight size={16} />
                  </button>
                  <a href={project.link} className="inline-flex items-center gap-1 hover:text-blue-500" target="_blank" rel="noreferrer">
                    Live site <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      {selected && <ProjectDetails project={selected} results={visibleProjects} onSelect={setSelected} onDismiss={() => setSelected(null)} />}
    </section>
  )
}
