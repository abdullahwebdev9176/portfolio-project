import { CodeXml } from 'lucide-react'

export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center text-blue-500" role="status">
      <CodeXml size={44} className="motion-safe:animate-pulse" />
      <span className="sr-only">Loading page</span>
    </div>
  )
}
