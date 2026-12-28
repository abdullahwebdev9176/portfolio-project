import ReviewSlider from "./ReviewSlider"
import { ArrowUpRight, Quote } from 'lucide-react'
import { recommendations } from '@/Assets/testimonials'

const preview = process.env.NODE_ENV === 'development'
const testimonials = recommendations.filter(item => item.approved || preview)

export default function Testimonials() {
  return (
    <section id="testimonials" className="portfolio-section">
      <p className="eyebrow">Testimonials</p>
      <h2 className="section-title">{testimonials.length ? 'From people I’ve worked with' : 'Have we worked together?'}</h2>
      {testimonials.length > 0 && (
        <ReviewSlider>
          {testimonials.map(({ name, role, quote, approved }) => (
            <figure className="panel flex snap-start flex-col p-6" key={name}>
              {!approved && <p className="mb-3 text-sm font-medium text-amber-700 dark:text-amber-300">Draft for review · Awaiting approval</p>}
              <Quote className="text-blue-500" />
              <blockquote className="my-5 text-lg leading-relaxed">{quote}</blockquote>
              <figcaption className="mt-auto font-semibold">{name}{role && <span className="body-copy block text-sm font-normal">{role}</span>}</figcaption>
            </figure>
          ))}
        </ReviewSlider>
      )}
      <div className="panel mt-6 flex flex-wrap items-center justify-between gap-5 bg-linear-to-r from-blue-500/10 to-transparent p-6">
        <p className="body-copy max-w-xl">I’d love to hear what stood out about our project. Share a recommendation on LinkedIn or send me a few lines by email.</p>
        <div className="flex flex-wrap items-center gap-5">
          <a href="https://www.linkedin.com/in/abdullah-fullstackdev/" className="secondary-action" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
          <a className="font-medium text-blue-700 hover:underline dark:text-blue-400" href="mailto:abdullahverse9176@gmail.com?subject=Project%20feedback">Email feedback</a>
        </div>
      </div>
    </section>
  )
}
