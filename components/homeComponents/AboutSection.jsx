import { ArrowUpRight } from 'lucide-react'
import ExperienceTimeline from './ExperienceTimeline'

export default function AboutSection() {
  return (
    <section id="about" className="portfolio-section grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <div>
        <p className="eyebrow">About me</p>
        <h2 className="section-title">My background</h2>
        <p className="body-copy mt-5">
          I’m a full stack developer based in Islamabad. My work spans marine dealerships, local service marketplaces and online stores. I take projects from the first Figma layouts through API design, database modeling and deployment on AWS.
        </p>
        <p className="body-copy mt-4">
          I also build tools that answer questions about documents. I use LangChain to process the text, Pinecone to find relevant passages and Gemini to write answers based on those passages.
        </p>
        <a className="mt-6 inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:underline dark:text-blue-400"
          href="/Muhammad_Abdullah_CV.pdf" target="_blank" rel="noreferrer">
          View CV (PDF) <ArrowUpRight size={18} />
        </a>
      </div>
      <ExperienceTimeline />
    </section>
  )
}
