import Link from 'next/link'
import StructuredData from '@/components/StructuredData'
import { author, pageMetadata, siteUrl } from '../site'

export const metadata = pageMetadata('/image-converter',
  'Free Bulk Image Converter | PNG, JPG & WebP',
  'Convert PNG and JPG to WebP online for free. Choose WebP, JPG or PNG output for multiple images and download individual files or a ZIP archive.')

export default function ConverterLayout({ children }) {
  return (
    <>
      <StructuredData data={{
        '@type': 'WebApplication', name: 'Free Online Image Converter',
        url: siteUrl + '/image-converter', description: metadata.description, author,
        applicationCategory: 'MultimediaApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      }} />
      {children}
      <div className="mx-auto max-w-4xl px-5 pb-12">
        <Link className="font-medium text-blue-700 hover:underline dark:text-blue-400" href="/blog/image-formats">
          When should I use WebP, JPG or PNG? →
        </Link>
      </div>
    </>
  )
}
