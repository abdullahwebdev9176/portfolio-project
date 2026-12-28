'use client'

import { useState } from 'react'
import {
  SiReact, SiNextdotjs, SiTailwindcss, SiRedux, SiBootstrap, SiFramer,
  SiTypescript, SiJavascript, SiPython, SiHtml5, SiCss, SiJquery,
  SiNodedotjs, SiExpress, SiJsonwebtokens, SiMongodb, SiPostgresql,
  SiLangchain, SiGooglegemini, SiDocker, SiGithubactions, SiNginx, SiLinux,
  SiGithub, SiGit, SiShopify, SiFigma, SiClaude, SiGithubcopilot
} from 'react-icons/si'
import { Cloud, Database, Network, Route, Workflow, Search, FileCode, Layers } from 'lucide-react'

const groups = [
  {
    name: 'Frontend',
    title: 'Interfaces and storefronts',
    detail: 'I turn Figma designs into responsive pages, build reusable Shopify sections in Liquid and manage state with Redux, Zustand and Context API.',
    tools: [
      [SiReact, 'React.js', 'text-cyan-500'], [SiNextdotjs, 'Next.js'],
      [SiTypescript, 'TypeScript', 'text-blue-500'], [SiJavascript, 'JavaScript', 'text-yellow-500'],
      [SiTailwindcss, 'Tailwind CSS', 'text-cyan-500'], [SiRedux, 'Redux', 'text-purple-500'],
      [SiShopify, 'Shopify', 'text-lime-600'], [SiFramer, 'Framer Motion'],
      [SiBootstrap, 'Bootstrap', 'text-violet-500'], [SiHtml5, 'HTML5', 'text-orange-500'],
      [SiCss, 'CSS3', 'text-indigo-400'], [SiJquery, 'jQuery', 'text-blue-500']
    ]
  },
  {
    name: 'Backend',
    title: 'APIs and authentication',
    detail: 'I design REST endpoints, validate submitted data and protect routes with middleware and JWT authentication.',
    tools: [
      [SiNodedotjs, 'Node.js', 'text-green-500'], [SiExpress, 'Express.js'], [SiPython, 'Python', 'text-blue-500'],
      [Route, 'REST APIs'], [SiJsonwebtokens, 'JWT', 'text-pink-500'], [Network, 'Middleware']
    ]
  },
  {
    name: 'AI & RAG',
    title: 'Document search and Q&A',
    detail: 'I process documents on the server, generate embeddings and retrieve relevant passages from Pinecone to give Gemini context for each answer.',
    tools: [
      [SiLangchain, 'LangChain', 'text-teal-500'], [SiGooglegemini, 'Gemini', 'text-blue-500'],
      [Database, 'Pinecone'], [Layers, 'Embeddings'], [Search, 'Vector search'], [Workflow, 'LLM workflows']
    ]
  },
  {
    name: 'Databases',
    title: 'Data modeling and queries',
    detail: 'I work with relational tables, document collections and vector indexes for features like provider listings, location filters and semantic search.',
    tools: [[SiMongodb, 'MongoDB', 'text-green-500'], [SiPostgresql, 'PostgreSQL', 'text-blue-500'], [Database, 'Pinecone']]
  },
  {
    name: 'DevOps',
    title: 'Deployment and delivery',
    detail: 'I package apps with Docker, automate CI/CD with GitHub Actions and manage AWS EC2 deployments over SSH using Nginx and PM2.',
    tools: [
      [SiDocker, 'Docker', 'text-blue-500'], [Cloud, 'AWS EC2', 'text-orange-500'], [SiNginx, 'Nginx', 'text-green-500'],
      [SiGithubactions, 'GitHub Actions', 'text-blue-500'], [SiLinux, 'Linux'], [Workflow, 'PM2']
    ]
  },
  {
    name: 'Tools',
    title: 'Design and collaboration',
    detail: 'I work with designers in Figma, review changes in GitHub and use AI coding tools for prototyping and debugging.',
    tools: [
      [SiGit, 'Git', 'text-orange-500'], [SiGithub, 'GitHub'], [SiFigma, 'Figma', 'text-violet-500'],
      [SiClaude, 'Claude', 'text-orange-500'], [SiGithubcopilot, 'GitHub Copilot'], [FileCode, 'Antigravity']
    ]
  }
]

export default function SkillsSection() {
  const [active, setActive] = useState(0)
  const group = groups[active]

  function moveTab(event) {
    const next = {
      ArrowRight: (active + 1) % groups.length,
      ArrowLeft: (active + groups.length - 1) % groups.length,
      Home: 0,
      End: groups.length - 1
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    event.currentTarget.children[next].focus()
  }

  return (
    <section id="skills" className="portfolio-section">
      <p className="eyebrow">Skills</p>
      <h2 className="section-title">My tech stack</h2>
      <div role="tablist" aria-label="Skill categories" onKeyDown={moveTab} className="mt-7 flex flex-wrap gap-2">
        {groups.map(({ name }, index) => (
          <button key={name} id={`skill-${index}`} role="tab" tabIndex={active === index ? 0 : -1}
            aria-selected={active === index} aria-controls="skill-panel" onClick={() => setActive(index)}
            className="cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold hover:bg-blue-500/10 aria-selected:bg-blue-600 aria-selected:text-white sm:px-5">
            {name}
          </button>
        ))}
      </div>
      <div id="skill-panel" role="tabpanel" tabIndex={0} aria-labelledby={`skill-${active}`}
        className="panel mt-4 grid gap-7 p-5 sm:p-8 lg:min-h-64 lg:grid-cols-[2fr_3fr] lg:gap-12">
        <div>
          <h3 className="text-xl font-semibold">{group.title}</h3>
          <p className="body-copy mt-3">{group.detail}</p>
        </div>
        <ul key={group.name} className="skill-list grid grid-cols-2 content-start gap-x-3 gap-y-5 sm:grid-cols-3">
          {group.tools.map(([Icon, name, color]) => (
            <li key={name} className="flex items-center gap-2 text-sm font-medium">
              <Icon aria-hidden="true" className={`shrink-0 ${color || 'text-foreground'}`} size={22} />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
