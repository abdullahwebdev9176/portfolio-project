'use client'
import React, { useState, useEffect } from 'react'
import { Code, Server, Flame, Layout, Database, Workflow, Box, ShoppingBag, Sparkles, Globe, FileCode } from 'lucide-react'

const ProgressCircles = () => {
    const [isVisible, setIsVisible] = useState(false)
    const [animatedPercentages, setAnimatedPercentages] = useState({})

    const skills = [
        { name: 'React.js', percentage: 90, color: '#06b6d4', icon: <Flame className="w-5 h-5 text-cyan-500" /> },
        { name: 'Next.js', percentage: 85, color: '#10b981', icon: <Layout className="w-5 h-5 text-emerald-500" /> },
        { name: 'JavaScript', percentage: 88, color: '#f59e0b', icon: <FileCode className="w-5 h-5 text-amber-500" /> },
        { name: 'TypeScript', percentage: 82, color: '#3b82f6', icon: <Code className="w-5 h-5 text-blue-500" /> },
        { name: 'Tailwind CSS', percentage: 92, color: '#06b6d4', icon: <Layout className="w-5 h-5 text-sky-500" /> },
        { name: 'Node.js & Express', percentage: 80, color: '#8b5cf6', icon: <Server className="w-5 h-5 text-purple-500" /> },
        { name: 'Redux & Zustand', percentage: 85, color: '#a855f7', icon: <Workflow className="w-5 h-5 text-purple-400" /> },
        { name: 'Docker & CI/CD', percentage: 78, color: '#0284c7', icon: <Box className="w-5 h-5 text-cyan-600" /> },
        { name: 'MongoDB', percentage: 75, color: '#ef4444', icon: <Database className="w-5 h-5 text-rose-500" /> },
        { name: 'REST & React Query', percentage: 88, color: '#ec4899', icon: <Globe className="w-5 h-5 text-pink-500" /> },
        { name: 'Shopify (Liquid)', percentage: 80, color: '#10b981', icon: <ShoppingBag className="w-5 h-5 text-emerald-600" /> },
        { name: 'AI Coding Tools', percentage: 92, color: '#6366f1', icon: <Sparkles className="w-5 h-5 text-indigo-500" /> }
    ]

    useEffect(() => {
        setIsVisible(true)
        
        // Animate percentages
        skills.forEach((skill, index) => {
            setTimeout(() => {
                let current = 0
                const increment = skill.percentage / 50 // 50 steps for smooth animation
                const timer = setInterval(() => {
                    current += increment
                    if (current >= skill.percentage) {
                        current = skill.percentage
                        clearInterval(timer)
                    }
                    setAnimatedPercentages(prev => ({
                        ...prev,
                        [skill.name]: Math.round(current)
                    }))
                }, 20)
            }, index * 100) // Stagger animations
        })
    }, [])

    const CircleProgress = ({ skill, isVisible }) => {
        const radius = 42
        const circumference = 2 * Math.PI * radius
        const percentage = animatedPercentages[skill.name] || 0
        const strokeDashoffset = circumference - (percentage / 100) * circumference

        return (
            <div className={`group flex flex-col items-center bg-white dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-blue-500/30 hover:-translate-y-1.5 transition-all duration-500 transform ${
                isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
            }`}>
                <div className="relative w-32 h-32 mb-4 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90 absolute top-0 left-0" viewBox="0 0 100 100">
                        {/* Background track circle */}
                        <circle
                            cx="50"
                            cy="50"
                            r={radius}
                            stroke="currentColor"
                            strokeWidth="6"
                            fill="transparent"
                            className="text-slate-100 dark:text-slate-800/80"
                        />
                        {/* Progress ring circle */}
                        <circle
                            cx="50"
                            cy="50"
                            r={radius}
                            stroke={skill.color}
                            strokeWidth="7"
                            fill="transparent"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            className="transition-all duration-500 ease-out origin-center group-hover:stroke-[8.5px] group-hover:scale-[1.03] skill-ring-glow"
                            style={{ 
                                '--skill-color-glow': `${skill.color}80`,
                            }}
                        />
                    </svg>
                    {/* Inner Content (Percentage & Icon) */}
                    <div className="absolute flex flex-col items-center justify-center gap-0.5">
                        <span className="text-2xl font-black text-slate-800 dark:text-white transition-transform duration-300 group-hover:scale-105">
                            {percentage}%
                        </span>
                        <div className="p-1.5 rounded-full bg-slate-55 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
                            {skill.icon}
                        </div>
                    </div>
                </div>
                {/* Skill Title info */}
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 text-center transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {skill.name}
                </h3>
            </div>
        )
    }

    return (
        <section id="skills" className="py-24 px-4 md:px-8 border-t border-slate-200/50 dark:border-slate-800/50 scroll-mt-20">
            <div className="container mx-auto">
                <div className='text-center mb-16'>
                    <h2 className='text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white'>My Technical Skills</h2>
                    <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-blue-400 dark:to-indigo-300 rounded-full mx-auto mt-4 mb-5"></div>
                    <p className="text-slate-650 dark:text-slate-400 max-w-2xl mx-auto">
                        A detailed breakdown of my technical capability and skill levels across key modern web frameworks, cloud technologies, and tools.
                    </p>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
                    {skills.map((skill) => (
                        <CircleProgress 
                            key={skill.name} 
                            skill={skill} 
                            isVisible={isVisible}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ProgressCircles