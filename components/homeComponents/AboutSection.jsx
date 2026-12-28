import CvPreview from './CvPreview'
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
        <CvPreview />
      </div>
      <ExperienceTimeline />
    </section>
  )
}
