import HeroTitle from './HeroTitle'
import Image from 'next/image'
import { ArrowDownRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { SiReact, SiNextdotjs, SiNodedotjs, SiPython } from 'react-icons/si'
import profile from '@/Assets/Images/Abdullah.jpeg'

function Portrait() {
  return (
    <div className="portrait relative isolate mx-auto aspect-square w-[76%] max-w-[390px]">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-400 p-[3px] shadow-2xl shadow-blue-600/25">
        <div className="relative h-full overflow-hidden rounded-full border-[6px] border-background">
          <Image src={profile} alt="Muhammad Abdullah" fill preload
            sizes="(min-width: 1024px) 390px, (min-width: 640px) 270px, 60vw"
            className="object-cover object-top" />
        </div>
      </div>
      <div aria-hidden="true">
        <div className="orbit-icon left-[3%] top-[13%] text-cyan-600 dark:text-cyan-300 animate-float-slow">
          <SiReact />
        </div>
        <div className="orbit-icon right-[-10%] top-[20%] animate-float-medium">
          <svg width="1em" height="1em">
            <linearGradient id="python-colors" x2="0.6" y2="1">
              <stop offset="48%" stopColor="#458acf" />
              <stop offset="52%" stopColor="#ffce42" />
            </linearGradient>
            <SiPython fill="url(#python-colors)" />
          </svg>
        </div>
        <div className="orbit-icon bottom-[7%] left-[-9%] animate-float-medium">
          <SiNextdotjs />
        </div>
        <div className="orbit-icon bottom-[1%] right-[2%] text-green-600 dark:text-green-400 animate-float-fast">
          <SiNodedotjs />
        </div>
      </div>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section className="grid items-center gap-11 py-10 sm:gap-14 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:py-24">
      <div className="text-center lg:text-left">
        <a href="#contact" className="inline-flex items-center gap-2.5 rounded-full border border-blue-500/20 bg-blue-500/5 px-3.5 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-300 hover:border-blue-400">
          <span className="size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
          Available for work
        </a>
        <HeroTitle />
        <p className="mt-4 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
          Full Stack Developer
        </p>
        <p className="mx-auto mt-4 max-w-[32rem] leading-[1.75] text-slate-600 sm:text-lg lg:mx-0 dark:text-slate-300">
          I’ve built 40+ websites and apps in 3 years, from local marketplaces to AI search tools. I work with React, Next.js, Node.js and Python.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
          <a href="#projects" className="primary-action">
            View projects <ArrowDownRight size={18} />
          </a>
          <a href="/Muhammad_Abdullah_CV.pdf" download="CV_Muhammad_Abdullah_FS.pdf"
            className="secondary-action">
            <Download size={17} /> Download CV
          </a>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4 text-slate-600 lg:justify-start dark:text-slate-400">
          <a href="https://github.com/abdullahverse9176" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-blue-500"><Github size={20} /></a>
          <a href="https://www.linkedin.com/in/abdullah-fullstackdev/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-blue-500"><Linkedin size={20} /></a>
          <a href="mailto:abdullahverse9176@gmail.com" aria-label="Email" className="hover:text-blue-500"><Mail size={20} /></a>
          <span className="flex items-center gap-1.5 border-l border-slate-500/40 pl-4 text-sm">
            <MapPin size={16} /> Islamabad, Pakistan
          </span>
        </div>
      </div>
      <div className="row-start-1 mx-auto w-[75%] max-w-[350px] py-5 lg:col-start-2 lg:w-full lg:max-w-none">
        <Portrait />
      </div>
    </section>
  )
}
