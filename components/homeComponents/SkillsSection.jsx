import { SiReact, SiTypescript, SiMongodb, SiNodedotjs, SiDocker, SiLangchain, SiShopify } from 'react-icons/si'
import { Wrench } from 'lucide-react'

const skills = [
  [SiTypescript, 'Languages', 'text-blue-500', 'JavaScript (ES6+), TypeScript, Python, HTML5, CSS3'],
  [SiReact, 'Frontend', 'text-cyan-500', 'React.js, Next.js, Tailwind CSS, Bootstrap, Framer Motion, Redux, Zustand, Context API, jQuery'],
  [SiNodedotjs, 'Backend', 'text-green-500', 'Node.js, Express.js, REST APIs, JWT authentication, middleware, validation'],
  [SiMongodb, 'Databases', 'text-emerald-500', 'MongoDB, PostgreSQL, Pinecone'],
  [SiLangchain, 'AI & RAG', 'text-teal-500', 'LangChain, Gemini, embeddings, vector search, LLM workflows'],
  [SiDocker, 'DevOps', 'text-sky-500', 'Docker, AWS EC2, Nginx, PM2, GitHub Actions, CI/CD, Linux, SSH'],
  [SiShopify, 'E-commerce', 'text-lime-600', 'Shopify, Liquid, custom themes, app integration'],
  [Wrench, 'Tools & workflow', 'text-indigo-500', 'Git, GitHub, Figma, Claude, GitHub Copilot, Antigravity']
]

export default function SkillsSection() {
  return (
    <section id="skills" className="portfolio-section">
      <p className="eyebrow">Skills</p>
      <h2 className="section-title">My tech stack</h2>
      <div className="mt-4 grid items-start gap-x-16 md:grid-cols-2">
        {skills.map(([Icon, title, color, tools]) => (
          <div key={title} className="flex gap-5 border-b border-slate-500/20 py-6">
            <Icon className={`mt-1 shrink-0 ${color}`} size={26} />
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="body-copy mt-1 text-sm">{tools}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
