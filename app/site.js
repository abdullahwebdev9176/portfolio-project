export const siteUrl = 'https://buildwithabdullah.vercel.app'
export const title = 'Muhammad Abdullah | Full Stack Developer in Islamabad'
export const description = 'Explore Muhammad Abdullah’s React, Next.js and Shopify projects. Based in Islamabad, Pakistan, I build marketplaces, dealership websites and AI search tools.'
export const author = { '@type': 'Person', name: 'Muhammad Abdullah', url: siteUrl, '@id': siteUrl + '/#person' }

export function pageMetadata(path, title, description, type = 'website', image) {
  const images = image
    ? [{ url: siteUrl + image.src, width: image.width, height: image.height, alt: title }]
    : [{ url: siteUrl + '/opengraph-image', width: 1200, height: 630, alt: 'Muhammad Abdullah, Full Stack Developer' }]
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { images, type, title, description, url: siteUrl + path, siteName: 'Muhammad Abdullah' },
    twitter: { images, card: 'summary_large_image', title, description },
  }
}
