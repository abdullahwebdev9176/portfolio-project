import Link from 'next/link'
import { pageMetadata } from '../site'

export const metadata = pageMetadata('/blog', 'Web Development Blog | Muhammad Abdullah',
  'Practical guides from my web development projects, starting with choosing image formats and testing compression for a faster website.')

export default function Blog() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <p className="eyebrow">Blog</p>
      <h1 className="section-title">Web development notes</h1>
      <Link href="/blog/image-formats" className="panel mt-8 block p-7 hover:border-blue-500">
        <p className="eyebrow">Image optimization</p>
        <h2 className="text-2xl font-semibold">WebP, JPG or PNG? Choosing images for a website</h2>
        <p className="body-copy my-4">A product photo, a transparent logo and a dashboard screenshot need different checks. Here’s how to compare them before a bulk conversion.</p>
        <span className="font-medium text-blue-700 dark:text-blue-300">Read the guide →</span>
      </Link>
    </div>
  )
}
