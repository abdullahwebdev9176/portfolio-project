import Link from 'next/link'
import StructuredData from '@/components/StructuredData'
import { author, pageMetadata, siteUrl } from '@/app/site'

const headline = 'WebP, JPG or PNG? Choosing images for a website'
export const metadata = pageMetadata('/blog/image-formats', headline,
  'Choose a format for photos, logos and screenshots. Learn how to test JPG or PNG to WebP conversion before processing a whole folder.', 'article')

export default function ImageFormats() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <StructuredData data={{
        '@type': 'BlogPosting', headline, author, description: metadata.description,
        url: siteUrl + '/blog/image-formats',
      }} />
      <Link className="eyebrow hover:underline" href="/blog">← Blog</Link>
      <h1 className="mt-5 text-4xl font-bold tracking-tight">{headline}</h1>
      <p className="body-copy mt-4">By Muhammad Abdullah</p>
      <div className="body-copy mt-8 space-y-5 text-lg">
        <p>Imagine a dealership page with a boat photo, a logo over a dark header and a screenshot of an inventory table. A setting that makes the photo smaller can leave the table hard to read. Before converting a folder, pick one example of each kind of image.</p>
        <h2 className="text-2xl font-semibold text-foreground">Product photos · Compare JPG and WebP</h2>
        <p>Start from the highest quality original. Export both formats at the same dimensions and inspect fine details like railings and reflections. If both look sharp at the size visitors will see, use the smaller file. Keep the original for future edits.</p>
        <h2 className="text-2xl font-semibold text-foreground">Transparent logos · Check the edges</h2>
        <p>JPG cannot preserve transparency. Try PNG or WebP, then place the result on both white and dark backgrounds. Look for a pale outline around the lettering. If you see one, check the source artwork before changing compression settings.</p>
        <h2 className="text-2xl font-semibold text-foreground">Screenshots · Read the smallest label</h2>
        <p>Keep a PNG as your reference. Convert a copy to WebP and compare the smallest text, thin chart lines and areas of solid color. A blurry decimal point in a price table is a good reason to keep the PNG.</p>
        <h2 className="text-2xl font-semibold text-foreground">Test a batch before publishing</h2>
        <p>My converter uses a quality setting of 85 for JPG and WebP. Select files that need the same output format, convert them together and download the ZIP. Compare each extracted file with its original. Converting an already compressed JPG to PNG won’t recover lost detail.</p>
      </div>
      <Link className="primary-action mt-8" href="/image-converter">Try the image converter →</Link>
    </article>
  )
}
