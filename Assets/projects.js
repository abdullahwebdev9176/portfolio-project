import { assets } from '@/Assets/data'

export const featured = [
  {
    slug: 'service-markaz',
    title: 'Service Markaz',
    desc: 'I built a marketplace where people can find verified providers nearby, read reviews and get in touch. I added JWT sign-in and provider analytics, then deployed it on AWS.',
    challenge: "How can someone find a trusted provider close to home?",
    features: [
      "Search by location using database-backed filters",
      "Compare verified profiles, reviews and featured listings",
      "Track leads and activity from a provider dashboard"
    ],
    image: assets.serviceMarkaz,
    link: 'https://www.servicemarkaz.com/',
    tags: ['Next.js', 'React', 'MongoDB', 'Tailwind CSS', 'AWS']
  },
  {
    slug: 'strongs-marine',
    title: 'Strongs Marine',
    desc: 'I connected the dealership site to live inventory APIs so buyers can filter new and pre-owned boats by brand, check availability and explore pricing and specifications.',
    challenge: "How can shoppers tell which boats are available before visiting a dealer?",
    features: [
      "Pull inventory, prices and availability from REST APIs",
      "Filter new and pre-owned boats and yachts",
      "Connect listings with service, location and financing information"
    ],
    image: assets.strongsMarine,
    link: 'https://www.strongsmarine.com/',
    tags: ['React', 'Next.js', 'REST APIs']
  },
  {
    slug: 'singleton-marine',
    title: 'Singleton Marine',
    desc: 'I built location-based inventory and a side-by-side boat comparison tool. Customers can compare specifications and contact their local dealership through HubSpot forms.',
    challenge: "How can buyers compare models across dealerships without losing their selected location?",
    features: [
      "Show nearby inventory, services and store information",
      "Compare boat specifications side by side",
      "Route inquiries through dynamically configured HubSpot forms"
    ],
    image: assets.singletonMarine,
    link: 'https://singletonmarine.com/',
    tags: ['React', 'Next.js', 'HubSpot', 'Termly']
  },
  {
    slug: 'wake-works',
    title: 'Wake Works',
    desc: 'I turned the store designs into responsive Shopify layouts, built custom Liquid sections and integrated third-party apps for the storefront.',
    challenge: "How can a custom storefront stay consistent across screen sizes and remain easy to edit?",
    features: [
      "Translate the approved designs into responsive layouts",
      "Build reusable sections with Shopify Liquid",
      "Configure and integrate third-party storefront apps"
    ],
    image: assets.wakeWorks,
    link: 'https://wakeworks.com/',
    tags: ['Shopify', 'Liquid', 'JavaScript']
  }
]

export const projects = [
  ...featured,
  {
    slug: 'tobler-marina',
    title: "Tobler Marina",
    desc: "Built the frontend and backend, developing multiple modules including inventory management, dealership listings, and team management.",
    challenge: "How can the marina manage inventory, dealership information and staff listings together?",
    features: [
      "Build the inventory management module",
      "Organize dealership listings and team information"
    ],
    image: assets.tobler,
    link: "https://www.toblermarina.com/",
    tags: ["Node.js", "APIs", "jQuery", "Bootstrap", "CSS"]
  },
  {
    slug: 'chelan-bay-marina',
    title: "Chelan Bay Marina",
    desc: "Built the frontend and backend, developing multiple modules including inventory management and dealership listings.",
    challenge: "How can boat shoppers browse inventory alongside dealership information?",
    features: [
      "Connect front-end inventory views to back-end data",
      "Build dealership listings for the marina"
    ],
    image: assets.chelanBay,
    link: "https://chelanbaymarina.com/",
    tags: ["Node.js", "APIs", "jQuery", "Bootstrap", "CSS"]
  },
  {
    slug: 'bay-marine-boats',
    title: "Bay Marine Boats",
    desc: "Built the complete frontend and backend, developing multiple modules including teams, tournament results, and careers.",
    challenge: "How can visitors find staff, tournament results and open positions in one place?",
    features: [
      "Build team and careers pages",
      "Publish tournament results through a dedicated module"
    ],
    image: assets.bayMarine,
    link: "https://www.baymarineboats.com/",
    tags: ["Node.js", "APIs", "jQuery", "Bootstrap", "CSS"]
  },
  {
    slug: 'pocket-yacht-company',
    title: "Pocket Yacht Company",
    desc: "Built the complete frontend and backend, developing multiple modules including teams and careers.",
    challenge: "How can customers and job applicants find the right company information?",
    features: [
      "Create team profiles for visitors",
      "Develop the careers module across the frontend and backend"
    ],
    image: assets.pocketYachtCompany,
    link: "https://pocketyachtco.com/",
    tags: ["Node.js", "APIs", "jQuery", "Bootstrap", "CSS"]
  },
  {
    slug: 'health-blog',
    title: "Blog Website",
    desc: "A modern healthcare blogging platform with optimized performance, high readability, and clean typography.",
    challenge: "How can longer health articles stay readable on smaller screens?",
    features: [
      "Use clear typography for articles",
      "Deliver responsive pages with Next.js and Tailwind CSS"
    ],
    image: assets.blogImg,
    link: "https://hafsa-health-blogger.vercel.app/",
    tags: ["Next.js", "React", "Tailwind CSS"]
  },
  {
    slug: 'alkhidmat-chiniot',
    title: "AlKhidmet Website",
    desc: "A welfare foundation platform highlighting community campaigns, volunteering, and online donation channels.",
    challenge: "How can visitors move from learning about a campaign to taking part?",
    features: [
      "Showcase community campaigns",
      "Surface volunteer opportunities and online donation channels"
    ],
    image: assets.alkhidmet,
    link: "https://alkhidmat-foundation-chiniot.vercel.app/",
    tags: ["Next.js", "React", "Tailwind CSS", "Vercel"]
  },
  {
    slug: 'cstats',
    title: "CSTATS Website",
    desc: "A statistics and data analytics dashboard featuring real-time data charts and clean metrics filtering.",
    challenge: "How can users explore real-time statistics without losing sight of the metrics they need?",
    features: [
      "Display API data in charts",
      "Filter metrics in a responsive React dashboard"
    ],
    image: assets.cstats,
    link: "https://cstats.io/",
    tags: ["React", "Tailwind CSS", "APIs"]
  }
]
