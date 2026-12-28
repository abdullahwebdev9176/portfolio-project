import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/Assets/projects'
import StructuredData from '@/components/StructuredData'
import { author, pageMetadata, siteUrl } from '@/app/site'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

async function getProject(params) {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  if (!project) notFound()
  return project
}

export async function generateMetadata({ params }) {
  const project = await getProject(params)
  return pageMetadata('/projects/' + project.slug,
    project.title + ' Case Study | Muhammad Abdullah', project.desc, 'article', project.image)
}

export default async function CaseStudy({ params }) {
  const project = await getProject(params)
  const url = siteUrl + '/projects/' + project.slug
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <article className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
      <StructuredData data={{
        '@type': 'Article', headline: project.title + ' Case Study', author, url,
        image: siteUrl + project.image.src, description: project.desc,
        about: { '@type': 'WebSite', name: project.title, url: project.link },
      }} />
      <Link href="/projects" className="eyebrow hover:underline">← All projects</Link>
      <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">{project.title}</h1>
      <p className="body-copy mt-5 max-w-3xl text-lg">{project.desc}</p>
      <ul className="my-6 flex flex-wrap gap-2">
        {project.tags.map(tag => <li key={tag} className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-800 dark:text-blue-300">{tag}</li>)}
      </ul>
      <Image src={project.image} alt={project.title + ' website screenshot'} preload
        sizes="(min-width: 1024px) 960px, 95vw" className="panel h-auto w-full" />
      <div className="my-10 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="eyebrow">The challenge</h2>
          <p className="text-xl font-semibold">{project.challenge}</p>
          <a className="primary-action mt-6" href={project.link} target="_blank" rel="noreferrer">Visit live site ↗</a>
        </div>
        <div>
          <h2 className="eyebrow">What I built</h2>
          <ul className="body-copy list-disc space-y-3 pl-5 marker:text-blue-500">
            {project.features.map(feature => <li key={feature}>{feature}</li>)}
          </ul>
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-4 border-t border-slate-500/25 pt-6">
        <Link href="/#contact" className="hover:underline">Discuss a project</Link>
        <Link href={'/projects/' + next.slug} className="font-semibold hover:underline">Next project · {next.title} →</Link>
      </div>
    </article>
  )
}
