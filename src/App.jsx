import { useState } from 'react'
import Navbar from './components/Navbar'
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ChevronDown, CirclePlay, Sparkles } from "lucide-react";
import './App.css'

function App() {
  const [activeFaq, setActiveFaq] = useState(0)
  const { scrollYProgress } = useScroll()
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <>
      <motion.div
        style={{ scaleX: progressScale }}
        className="fixed left-0 right-0 top-0 z-[80] h-1 origin-left bg-[linear-gradient(90deg,#0ea5e9,#38bdf8,#93c5fd)]"
      />
      <Navbar />
      <main className="bg-white">
        
        {/* === SECTION 1: HERO / WELCOME PAGE === */}
        <section id="hero" className="min-h-screen w-full relative overflow-hidden font-sans flex items-center justify-center">
          
          {/* === LAYER BACKGROUND (PERBAIKAN DI SINI) === */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            {/* 1. Titik-titik Dot Hitam Kecil (Opasitas dinaikkan agar jelas) */}
            <div 
              className="absolute inset-0 opacity-[0.12]" // <-- Opasitas dinaikkan dari 0.05
              style={{
                backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, // Dot hitam 1px
                backgroundSize: "32px 32px", // Jarak antar titik
              }}
            />
            {/* 2. Radial Gradient Overlay (Tetap, untuk kedalaman) */}
            <div 
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at center, rgba(255,255,255,0) 0%, rgba(0,0,0,0.02) 100%)`,
              }}
            />
          </div>
          {/* =========================================== */}

          {/* Floating Sidebar Info */}
          <div className="absolute left-6 bottom-10 z-20">
            <p className="text-[10px] font-light tracking-[0.4em] text-gray-400 rotate-[-90deg] origin-left whitespace-nowrap uppercase text-sidebar">
              Tegar Studio <span className="text-black/80 font-normal ml-2">— Present</span>
            </p>
          </div>

          <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20">
            <p className="text-[10px] font-light tracking-[0.4em] text-gray-400 rotate-[90deg] origin-right whitespace-nowrap uppercase text-sidebar">
              Est. 2024 <span className="text-black/80 font-normal ml-2">— Kota Depok, ID</span>
            </p>
          </div>

          {/* Main Content Container */}
          <div className="relative z-10 w-full flex flex-col items-center justify-center px-6 mt-38">
            <div className="flex flex-col items-center text-center">
              
              {/* Header Label */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.8 }}
                className="mb-5 inline-flex items-center gap-3 rounded-full bg-white/65 px-4 py-2 text-[10px] uppercase tracking-[0.35em] text-slate-600 backdrop-blur-sm"
              >
                
                Strategic Digital Solutions
              </motion.div>

              {/* Title: TEGAR */}
              <div className="overflow-hidden py-2 px-2"> 
                <motion.h1 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[22vw] md:text-[16vw] font-black leading-none text-black tracking-tighter"
                >
                  TEGAR
                </motion.h1>
              </div>
              
              {/* Title: STUDIO */}
              <div className="-mt-[4vw] md:-mt-[3vw] px-4 pb-12"> 
                <motion.h2 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
                  className="font-handwrite text-[14vw] md:text-[10vw] text-black/90"
                >
                  Studio
                </motion.h2>
              </div>

              {/* Sub-content / Description */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="mt-6 flex flex-col items-center"
              >
                <p className="max-w-[560px] text-gray-400 text-[9px] uppercase tracking-[0.4em] leading-loose md:text-[11px]">
                  Engineering scalable products <br className="md:hidden" /> & high-performance experiences.
                </p>

                <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
                  <a
                    href="#selected-work"
                    className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-white transition-transform duration-300 hover:-translate-y-1"
                  >
                    Explore Work
                    <ArrowRight size={16} />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-6 py-3 text-sm uppercase tracking-[0.24em] text-slate-700 backdrop-blur-sm transition-all duration-300 hover:border-black/20 hover:bg-white"
                  >
                    <CirclePlay size={16} />
                    Start A Project
                  </a>
                </div>

                <div className="mt-8 grid w-full max-w-3xl gap-4 md:grid-cols-3">
                  {[
                    'Clear launch direction',
                    'Motion with restraint',
                    'Frontend ready to scale',
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-[1.6rem] border border-black/10 bg-white/55 px-5 py-4 text-xs uppercase tracking-[0.22em] text-slate-600 backdrop-blur-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>
                
                {/* Scroll Indicator */}
                <div className="mt-10 w-[1px] h-10 bg-gray-100 relative overflow-hidden">
                  <motion.div 
                    animate={{ y: ["-100%", "100%"] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="absolute inset-0 bg-black/40 w-full"
                  />
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        <section
          id="about"
          className="relative overflow-hidden border-t border-slate-900/10 bg-[#eaf3fb] px-6 py-24 md:px-12 md:py-32"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -left-20 top-12 h-56 w-56 rounded-full bg-sky-400/[0.14] blur-3xl" />
            <div className="absolute right-0 top-0 h-full w-[42%] bg-[linear-gradient(135deg,rgba(59,130,246,0.10),transparent_60%)]" />
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-14">
            <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-end">
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="mb-5 text-[10px] uppercase tracking-[0.45em] text-slate-700/60">
                  Built For Brands That Want Traction
                </p>
                <h2 className="max-w-3xl text-4xl font-black uppercase leading-[0.95] text-slate-950 md:text-6xl">
                  We shape sharp digital systems that look calm and perform hard.
                </h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-md justify-self-end text-sm leading-7 text-slate-700/75 md:text-base"
              >
                From landing pages to product experiences, Tegar Studio blends visual restraint,
                fast interfaces, and clear business intent so every release feels premium and useful.
              </motion.p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  number: '01',
                  title: 'Brand Presence',
                  copy: 'Modern web experiences with a point of view, tuned to feel editorial, credible, and conversion-ready.',
                },
                {
                  number: '02',
                  title: 'Product Build',
                  copy: 'Scalable frontends and interaction systems designed to stay fast as the product gets more ambitious.',
                },
                {
                  number: '03',
                  title: 'Launch Support',
                  copy: 'Structured rollouts, iteration cycles, and design refinement that keep momentum after the first release.',
                },
              ].map((item, index) => (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="group rounded-[2rem] border border-slate-900/10 bg-white/70 p-8 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
                >
                  <p className="text-[11px] tracking-[0.35em] text-slate-700/45">{item.number}</p>
                  <h3 className="mt-8 text-2xl font-black uppercase text-slate-950">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-700/75">{item.copy}</p>
                  <div className="mt-8 h-px w-full bg-slate-900/10 transition-colors duration-300 group-hover:bg-sky-700/25" />
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="selected-work"
          className="relative overflow-hidden bg-[#dfeef9] px-6 py-24 md:px-12 md:py-32"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute right-[-8rem] top-[-5rem] h-64 w-64 rounded-full bg-cyan-400/[0.14] blur-3xl" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,transparent,rgba(14,116,144,0.10))]" />
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-14">
            <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="mb-5 text-[10px] uppercase tracking-[0.45em] text-slate-700/60">
                  Selected Work
                </p>
                <h2 className="max-w-xl text-4xl font-black uppercase leading-[0.95] text-slate-950 md:text-6xl">
                  A tighter look at what we build and how it lands.
                </h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl text-sm leading-7 text-slate-700/75 md:justify-self-end md:text-base"
              >
                Each release is designed to feel composed on the surface and deliberate underneath:
                strong hierarchy, clean motion, and technical choices that support long-term growth.
              </motion.p>
            </div>

            <div className="grid gap-6">
              {[
                {
                  title: 'Editorial Landing System',
                  category: 'Brand Launch',
                  year: '2026',
                  summary: 'A conversion-focused landing experience built around restrained typography, layered pacing, and clear calls to action.',
                  accent: 'bg-[#0f2742] text-white',
                },
                {
                  title: 'Product Experience Refresh',
                  category: 'Web Product',
                  year: '2025',
                  summary: 'A UI overhaul that clarified navigation, sped up interaction flows, and gave the platform a sharper premium feel.',
                  accent: 'bg-[#f7fbff] text-slate-950',
                },
                {
                  title: 'Launch Narrative Site',
                  category: 'Campaign Build',
                  year: '2024',
                  summary: 'A story-driven microsite structured to guide attention, frame the offer, and make every section feel intentional.',
                  accent: 'bg-[#bfd9ee] text-slate-950',
                },
              ].map((project, index) => (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`grid gap-6 rounded-[2.25rem] border border-slate-900/10 p-8 md:grid-cols-[1.1fr_0.9fr] md:p-10 ${project.accent}`}
                >
                  <div className="flex flex-col justify-between gap-10">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.4em] opacity-55">
                        {project.category} / {project.year}
                      </p>
                      <h3 className="mt-5 max-w-lg text-3xl font-black uppercase leading-tight md:text-4xl">
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.35em] opacity-55">
                      <span>Visual Direction</span>
                      <span className="h-px flex-1 bg-current opacity-20" />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-8">
                    <p className="max-w-md text-sm leading-7 opacity-75 md:text-base">
                      {project.summary}
                    </p>

                    <div className="grid grid-cols-2 gap-3 text-[11px] uppercase tracking-[0.28em] opacity-60">
                      <span>Responsive</span>
                      <span>Fast Motion</span>
                      <span>Clear Storytelling</span>
                      <span>Scalable Frontend</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="proof"
          className="relative overflow-hidden border-t border-slate-900/10 bg-[#f4faff] px-6 py-24 md:px-12 md:py-32"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage: 'radial-gradient(#0f172a 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-14">
            <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-start">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="mb-5 text-[10px] uppercase tracking-[0.45em] text-slate-700/60">
                  Proof In Motion
                </p>
                <h2 className="max-w-lg text-4xl font-black uppercase leading-[0.95] text-slate-950 md:text-6xl">
                  Clear numbers, steady delivery, strong perception.
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-5 sm:grid-cols-3"
              >
                {[
                  { value: '12+', label: 'launches shaped with a focused visual system' },
                  { value: '2x', label: 'faster handoff rhythm through clearer scope' },
                  { value: '98%', label: 'interface polish retained from concept to ship' },
                ].map((stat, index) => (
                  <motion.div
                    whileHover={{ y: -6 }}
                    key={stat.value}
                    className={`rounded-[2rem] border border-slate-900/10 p-7 ${index === 1 ? 'bg-[#cfe7fb]' : 'bg-[#ddeffd]'}`}
                  >
                    <p className="text-4xl font-black uppercase text-slate-950">{stat.value}</p>
                    <p className="mt-3 text-sm leading-7 text-slate-700/75">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <motion.blockquote
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[2.25rem] bg-[#12304d] px-8 py-10 text-white md:px-12 md:py-14"
            >
              <p className="max-w-4xl text-2xl leading-tight md:text-4xl">
                “They turned a vague product direction into a site that felt premium, fast,
                and surprisingly easy to maintain once we launched.”
              </p>
              <footer className="mt-8 text-[11px] uppercase tracking-[0.35em] text-white/50">
                Founder, Early-Stage Product Team
              </footer>
            </motion.blockquote>
          </div>
        </section>

        <section
          id="faq"
          className="relative overflow-hidden bg-[#e8f2fb] px-6 py-24 md:px-12 md:py-32"
        >
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-12 md:flex-row md:items-start md:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
            >
              <p className="mb-5 text-[10px] uppercase tracking-[0.45em] text-slate-700/60">
                Common Questions
              </p>
              <h2 className="text-4xl font-black uppercase leading-[0.95] text-slate-950 md:text-6xl">
                Enough structure to move fast without confusion.
              </h2>
            </motion.div>

            <div className="grid w-full max-w-3xl gap-4">
              {[
                {
                  question: 'What kind of projects fit Tegar Studio best?',
                  answer: 'Brand-led landing pages, product marketing sites, and frontend experiences that need both polish and performance.',
                },
                {
                  question: 'Do you only handle design, or also development?',
                  answer: 'Both. The goal is a cleaner path from concept to launch, so design direction and frontend execution stay aligned.',
                },
                {
                  question: 'Can the system scale after the first release?',
                  answer: 'Yes. Sections, patterns, and components are shaped to support iteration instead of forcing a rebuild later.',
                },
              ].map((item, index) => {
                const isOpen = activeFaq === index

                return (
                  <motion.button
                    key={item.question}
                    type="button"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => setActiveFaq(isOpen ? -1 : index)}
                    className={`rounded-[1.75rem] border p-7 text-left transition-all duration-300 ${
                      isOpen
                        ? 'border-sky-700/20 bg-white shadow-[0_16px_50px_rgba(56,189,248,0.10)]'
                        : 'border-slate-900/10 bg-white/75 hover:border-slate-900/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-black uppercase text-slate-950 md:text-xl">
                        {item.question}
                      </h3>
                      <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                        <ChevronDown className="text-slate-500" size={20} />
                      </motion.span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden pt-4 max-w-2xl text-sm leading-7 text-slate-700/75 md:text-base"
                        >
                          {item.answer}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.button>
                )
              })}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="relative overflow-hidden bg-[#0b2238] px-6 py-24 text-white md:px-12 md:py-32"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(125,211,252,0.22),transparent_45%)]" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 rounded-[2.5rem] border border-white/10 bg-white/[0.05] px-8 py-12 backdrop-blur-sm md:px-12 md:py-16"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <p className="mb-5 text-[10px] uppercase tracking-[0.45em] text-white/45">
                  Start A Project
                </p>
                <h2 className="text-4xl font-black uppercase leading-[0.95] md:text-6xl">
                  Let&apos;s make the next release feel sharper, faster, and more intentional.
                </h2>
              </div>

              <div className="text-sm leading-7 text-white/65 md:max-w-sm md:text-base">
                Share the product, the ambition, and the timeline. We can shape the direction from there.
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-[auto_auto_1fr] md:items-center">
              <a
                href="mailto:hello@tegarstudio.com"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d7ecfb] px-6 py-3 text-sm font-semibold uppercase tracking-[0.28em] text-slate-950 transition-transform duration-300 hover:-translate-y-1"
              >
                hello@tegarstudio.com
                <ArrowRight size={16} />
              </a>
              <a
                href="#hero"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm uppercase tracking-[0.28em] text-white/70 transition-colors duration-300 hover:border-white/35 hover:text-white"
              >
                Back To Top
              </a>
              <div className="flex flex-wrap gap-2 md:justify-end">
                {['Available 2026', 'Frontend + Design', 'Remote Friendly'].map((chip) => (
                  <span key={chip} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-white/65">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <footer className="border-t border-slate-900/10 bg-[#dfeef9] px-6 py-10 md:px-12">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
            <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
              <div className="max-w-md">
                <p className="text-[10px] uppercase tracking-[0.45em] text-slate-700/60">
                  Tegar Studio
                </p>
                <h3 className="mt-4 text-2xl font-black uppercase text-slate-950 md:text-3xl">
                  Strategic digital presence with a calm blue finish.
                </h3>
              </div>

              <div className="grid gap-8 sm:grid-cols-2 md:gap-12">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-slate-700/55">
                    Navigation
                  </p>
                  <div className="mt-4 flex flex-col gap-3 text-sm uppercase tracking-[0.2em] text-slate-800">
                    <a href="#hero" className="transition-colors duration-300 hover:text-sky-800">Home</a>
                    <a href="#about" className="transition-colors duration-300 hover:text-sky-800">About</a>
                    <a href="#selected-work" className="transition-colors duration-300 hover:text-sky-800">Work</a>
                    <a href="#contact" className="transition-colors duration-300 hover:text-sky-800">Contact</a>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-slate-700/55">
                    Contact
                  </p>
                  <div className="mt-4 flex flex-col gap-3 text-sm text-slate-800">
                    <a href="mailto:hello@tegarstudio.com" className="transition-colors duration-300 hover:text-sky-800">
                      hello@tegarstudio.com
                    </a>
                    <p>Kota Depok, Indonesia</p>
                    <p>Available for selected builds in 2026</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-900/10 pt-6 text-[11px] uppercase tracking-[0.28em] text-slate-700/60 md:flex-row md:items-center md:justify-between">
              <p>(c) 2026 Tegar Studio</p>
              <p>Designed for clarity, built for momentum</p>
            </div>
          </div>
        </footer>

        {/* === SECTION 2: NEXT CONTENT (Contoh) === */}
        {/* <section className="min-h-screen w-full bg-black flex items-center justify-center">
             <h2 className="text-white">Next Section Content Here</h2>
        </section> */}

      </main>
    </>
  )
}

export default App

