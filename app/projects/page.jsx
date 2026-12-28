import Link from 'next/link'
import { projects } from '@/Assets/projects'
import StructuredData from '@/components/StructuredData'
import { pageMetadata, siteUrl } from '../site'

export const metadata = pageMetadata('/projects', 'Web Development Projects | Muhammad Abdullah',
  'Explore my work on marine inventory systems, a local services marketplace, Shopify storefronts and React dashboards. See the challenges, features and technology behind each build.')

export default function Projects() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <StructuredData data={{
        '@type': 'ItemList', name: 'Web development projects',
        itemListElement: projects.map(({ title, slug }, index) => ({
          '@type': 'ListItem', position: index + 1, name: title, url: siteUrl + '/projects/' + slug,
        })),
      }} />
      <p className="eyebrow">Portfolio</p>
      <h1 className="section-title">Web development projects</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {projects.map(project => (
          <Link key={project.slug} href={'/projects/' + project.slug} prefetch={false}
            className="panel group flex flex-col gap-3 p-6 hover:border-blue-500">
            <h2 className="text-xl font-semibold group-hover:text-blue-500">{project.title} →</h2>
            <p className="body-copy">{project.challenge}</p>
            <span className="mt-auto text-sm text-blue-700 dark:text-blue-300">{project.tags.join(' · ')}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
