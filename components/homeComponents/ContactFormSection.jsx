'use client'

import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Mail, Phone, MapPin, Send, User, MessageSquare, MessageCircle, Github, Linkedin, FileText, CircleCheck, Copy, Check } from 'lucide-react'
import Link from 'next/link'

const email = 'abdullahverse9176@gmail.com'

function EmailAddress() {
    const [feedback, setFeedback] = useState('')
    const address = useRef(null)

    useEffect(() => {
        if (!feedback) return
        const timer = setTimeout(() => setFeedback(''), 3000)
        return () => clearTimeout(timer)
    }, [feedback])

    async function copy() {
        try {
            await navigator.clipboard.writeText(email)
            setFeedback('Copied!')
        } catch {
            if (!address.current) return
            const range = document.createRange()
            range.selectNodeContents(address.current)
            const selection = window.getSelection()
            selection.removeAllRanges()
            selection.addRange(range)
            setFeedback('Selected. Copy manually.')
        }
    }

    return (
        <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Email</span>
                <button type="button" onClick={copy} aria-label="Copy email address"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-blue-700 hover:bg-blue-500/10 dark:text-blue-300">
                    {feedback === 'Copied!' ? <Check size={14} /> : <Copy size={14} />}
                    <span role="status">{feedback || 'Copy'}</span>
                </button>
            </div>
            <a ref={address} href={`mailto:${email}`} className="select-all text-sm font-semibold wrap-anywhere hover:text-blue-500 sm:text-base">{email}</a>
        </div>
    )
}

const ContactFormSection = () => {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [status, setStatus] = useState(null)

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm()

    const onSubmit = async (data) => {
        setIsSubmitting(true)
        setStatus(null)

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })

            const result = await response.json()

            if (response.ok && result.success) {
                setStatus('sent')
                reset()
            } else {
                setStatus('error')
            }
        } catch (error) {
            setStatus('error')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section id="contact" className="portfolio-section">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5 space-y-7">
                    <div>
                        <p className="eyebrow">Contact</p>
                        <h2 className="section-title">Let’s talk</h2>
                        <p className="body-copy mt-4">
                            Have a project in mind or a role on your team? Tell me what you’re building and how I can help.
                        </p>
                    </div>

                    {/* Contact Channels Grid */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 p-3 sm:p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 hover:border-blue-500/25 transition-all duration-300 shadow-xs">
                            <div className="max-[370px]:hidden shrink-0 size-10 sm:size-12 bg-blue-50 dark:bg-blue-950/50 rounded-xl flex items-center justify-center border border-blue-100/10">
                                <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <EmailAddress />
                        </div>

                        <div className="flex items-center gap-3 p-3 sm:p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 hover:border-blue-500/25 transition-all duration-300 shadow-xs">
                            <div className="max-[370px]:hidden shrink-0 size-10 sm:size-12 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl flex items-center justify-center border border-emerald-100/10">
                                <Phone className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <div className="min-w-0 text-left wrap-anywhere">
                                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Phone</p>
                                <Link href="tel:+923460779176" className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                    +92 346 0779176
                                </Link>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 sm:p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 hover:border-blue-500/25 transition-all duration-300 shadow-xs">
                            <div className="max-[370px]:hidden shrink-0 size-10 sm:size-12 bg-purple-50 dark:bg-purple-950/50 rounded-xl flex items-center justify-center border border-purple-100/10">
                                <MapPin className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div className="min-w-0 text-left wrap-anywhere">
                                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Location</p>
                                <p className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200">
                                    Islamabad, Pakistan
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Direct Social Shortcuts */}
                    <div className="pt-6 border-t border-slate-200/50 dark:border-slate-800/50 text-left">
                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-4">Other ways to connect</p>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="https://wa.me/923460779176"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-green-500/20 bg-green-500/5 text-green-600 dark:text-green-400 hover:bg-green-500/10 transition-colors text-xs font-bold cursor-pointer"
                            >
                                <MessageCircle className="w-4 h-4" />
                                WhatsApp
                            </Link>
                            <Link
                                href="https://www.linkedin.com/in/abdullah-fullstackdev/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-blue-500/20 bg-blue-500/5 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 transition-colors text-xs font-bold cursor-pointer"
                            >
                                <Linkedin className="w-4 h-4" />
                                LinkedIn
                            </Link>
                            <Link
                                href="https://github.com/abdullahverse9176"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-500/20 bg-slate-500/5 text-slate-800 dark:text-slate-200 hover:bg-slate-500/10 transition-colors text-xs font-bold cursor-pointer"
                            >
                                <Github className="w-4 h-4" />
                                GitHub
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Right Column: Glassmorphic Feedback Form */}
                <div className="lg:col-span-7 bg-white dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-5 md:p-10 shadow-xl shadow-slate-100/50 dark:shadow-none animate-fade-in">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Name Field */}
                        <div>
                            <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                Full Name *
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                                </div>
                                <input
                                    type="text"
                                    id="contact-name"
                                    {...register('name', {
                                        required: 'Name is required',
                                        minLength: {
                                            value: 2,
                                            message: 'Name must be at least 2 characters'
                                        }
                                    })}
                                    className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 focus:outline-none text-slate-900 dark:text-white ${errors.name
                                            ? 'border-red-500 focus:ring-red-500'
                                            : 'border-slate-200 dark:border-slate-800/80'
                                        }`}
                                    placeholder="Enter your full name"
                                />
                            </div>
                            {errors.name && (
                                <p className="mt-2 text-xs text-red-500">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

                        {/* Email Field */}
                        <div>
                            <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                Email Address *
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                                </div>
                                <input
                                    type="email"
                                    id="contact-email"
                                    {...register('email', {
                                        required: 'Email is required',
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: 'Invalid email address'
                                        }
                                    })}
                                    className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 focus:outline-none text-slate-900 dark:text-white ${errors.email
                                            ? 'border-red-500 focus:ring-red-500'
                                            : 'border-slate-200 dark:border-slate-800/80'
                                        }`}
                                    placeholder="Enter your email address"
                                />
                            </div>
                            {errors.email && (
                                <p className="mt-2 text-xs text-red-500">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Subject Field */}
                        <div>
                            <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                Subject
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <FileText className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                                </div>
                                <input
                                    type="text"
                                    id="contact-subject"
                                    {...register('subject')}
                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 focus:outline-none text-slate-900 dark:text-white"
                                    placeholder="What's this about?"
                                />
                            </div>
                        </div>

                        {/* Message Field */}
                        <div>
                            <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                Message *
                            </label>
                            <div className="relative">
                                <div className="absolute top-3.5 left-4 pointer-events-none">
                                    <MessageSquare className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                                </div>
                                <textarea
                                    id="contact-message"
                                    {...register('message', {
                                        required: 'Message is required',
                                        minLength: {
                                            value: 10,
                                            message: 'Message must be at least 10 characters'
                                        }
                                    })}
                                    rows="5"
                                    className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none focus:outline-none text-slate-900 dark:text-white ${errors.message
                                            ? 'border-red-500 focus:ring-red-500'
                                            : 'border-slate-200 dark:border-slate-800/80'
                                        }`}
                                    placeholder="Tell me about your project or opportunity..."
                                />
                            </div>
                            {errors.message && (
                                <p className="mt-2 text-xs text-red-500">
                                    {errors.message.message}
                                </p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.01] focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-75 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-500/10"
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                    Sending Message...
                                </>
                            ) : (
                                <>
                                    <Send className="w-5 h-5" />
                                    Send Message
                                </>
                            )}
                        </button>

                        <div role="status" aria-live="polite" className="empty:hidden">
                            {status === 'sent' && (
                                <div className="sent-confirmation flex items-center justify-center gap-3 rounded-xl bg-emerald-500/10 p-4 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                                    <CircleCheck className="shrink-0" aria-hidden="true" />
                                    Message sent! I’ll get back to you soon.
                                </div>
                            )}
                            {status === 'error' && (
                                <p className="rounded-xl bg-red-500/10 p-4 text-sm text-red-800 dark:text-red-300">
                                    The message couldn’t be sent. Please try again or{' '}
                                    <a href={`mailto:${email}`} className="font-semibold underline">email me directly</a>.
                                </p>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default ContactFormSection
