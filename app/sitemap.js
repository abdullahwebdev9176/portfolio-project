import { siteUrl } from './site'

export default function sitemap() {
  return [{ url: siteUrl }, { url: `${siteUrl}/image-converter` }]
}
