import { PanelsTopLeft, BrainCircuit, ShoppingBag, Cloud } from 'lucide-react'

const services = [
  [PanelsTopLeft, 'Full stack apps', 'Responsive React and Next.js interfaces, REST APIs, user authentication and database design.'],
  [BrainCircuit, 'AI & document Q&A', 'Search across your documents and get answers grounded in the original text using retrieval-augmented generation (RAG).'],
  [ShoppingBag, 'Shopify stores', 'Custom Liquid themes, reusable storefront sections and third-party apps tailored to your store.'],
  [Cloud, 'Cloud deployment', 'Docker deployments on AWS EC2 with Nginx, PM2 and automated releases through GitHub Actions.']
]

export default function OfferSection() {
  return (
    <section id="services" className="portfolio-section">
      <p className="eyebrow">Services</p>
      <h2 className="section-title">What I build</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(([Icon, title, description]) => (
          <div key={title} className="panel p-6">
            <Icon size={28} className="mb-5 text-blue-600 dark:text-blue-400" />
            <h3 className="mb-2 text-lg font-semibold">{title}</h3>
            <p className="body-copy text-sm">{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
