import { siteUrl } from './site'
import { projects } from '@/Assets/projects'

export default function sitemap() {
  const paths = ['/', '/image-converter', '/blog', '/blog/image-formats', '/projects',
    ...projects.map(project => '/projects/' + project.slug)]
  return paths.map(path => ({ url: siteUrl + path }))
}
