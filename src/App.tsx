import { useEffect, useMemo, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react'
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Code2,
  Check,
  Command,
  Search,
  ExternalLink,
  Layers3,
  Mail,
  Phone,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { projectCategories, projects, type PortfolioProject } from './data/projects'
import './portfolio-experience.css'

const currentYear = new Date().getFullYear()
const themeStorageKey = 'samyam-portfolio-theme'

function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem(themeStorageKey)
    if (savedTheme === 'light') return true
    if (savedTheme === 'dark') return false
    return window.matchMedia?.('(prefers-color-scheme: light)').matches ?? false
  } catch {
    return false
  }
}

const capabilities = [
  { name: 'Backend systems', detail: 'APIs, auth, data modelling', icon: Code2 },
  { name: 'Product thinking', detail: 'Workflows that make sense', icon: Layers3 },
  { name: 'Applied NLP', detail: 'Turning text into structure', icon: ArrowDownRight },
]

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: PortfolioProject
  index: number
  onOpen: (project: PortfolioProject) => void
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className={`project-card project-${project.accent}`}
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.055 }}
    >
      <div className="project-card-top">
        <span className="project-number">{project.number} / 04</span>
        <span className="project-category">{project.category}</span>
      </div>
      <div className="project-art" aria-hidden="true">
        <span className="art-index">{project.number}</span>
        <div className="art-orbit art-orbit-one" />
        <div className="art-orbit art-orbit-two" />
        <div className="art-core">
          {project.slug === 'req2model' && <><i /><i /><i /><i /><b /></>}
          {project.slug === 'hungrysathi' && <><i /><i /><i /><b /></>}
          {project.slug === 'cee-orbit' && <><i /><i /><i /><i /><b /></>}
          {project.slug === 'myquiz' && <><i /><i /><i /><b /></>}
        </div>
        <span className="art-caption">{project.eyebrow}</span>
      </div>
      <div className="project-card-copy">
        <div>
          <p className="eyebrow">{project.eyebrow}</p>
          <h3>{project.name}</h3>
        </div>
        <p className="project-summary">{project.summary}</p>
        <div className="tag-list">
          {project.stack.slice(0, 4).map((item) => <span key={item}>{item}</span>)}
          {project.stack.length > 4 && <span>+{project.stack.length - 4}</span>}
        </div>
        <button className="text-link project-open" onClick={() => onOpen(project)}>
          Explore project <ArrowUpRight size={17} strokeWidth={1.7} />
        </button>
      </div>
    </motion.article>
  )
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: PortfolioProject
  onClose: () => void
}) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.classList.add('dialog-open')
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('dialog-open')
    }
  }, [onClose])

  return (
    <motion.div
      className="dialog-backdrop"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <motion.section
        className="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.24 }}
      >
        <div className="dialog-topline">
          <span className="eyebrow">PROJECT FILE / {project.number}</span>
          <button className="icon-button" onClick={onClose} aria-label="Close project details"><X size={19} /></button>
        </div>
        <p className="eyebrow">{project.eyebrow}</p>
        <h2 id="dialog-title">{project.name}</h2>
        <p className="dialog-summary">{project.summary}</p>
        <div className="dialog-columns">
          <div>
            <h3>The problem</h3>
            <p>{project.problem}</p>
          </div>
          <div>
            <h3>The approach</h3>
            <p>{project.approach}</p>
          </div>
        </div>
        <div className="dialog-highlights">
          <h3>What went into it</h3>
          <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="dialog-stack">
          <h3>Technology</h3>
          <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        </div>
        <div className="dialog-footer">
          <span className="status-note"><i /> {project.status}</span>
          <div className="dialog-links">
            {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">Live project <ExternalLink size={15} /></a>}
            <a href={project.codeUrl} target="_blank" rel="noreferrer">GitHub <Code2 size={15} /></a>
          </div>
        </div>
      </motion.section>
    </motion.div>
  )
}


function CommandPalette({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const items = [
    { label: 'Explore selected work', detail: 'Projects and case studies', href: '#work', keywords: 'projects portfolio case studies' },
    { label: 'About Samyam', detail: 'Background and engineering approach', href: '#about', keywords: 'about profile journey' },
    { label: 'Technical toolbox', detail: 'Languages, frameworks and tools', href: '#stack', keywords: 'skills stack technologies' },
    { label: 'Get in touch', detail: 'Email and contact details', href: '#contact', keywords: 'contact email hire' },
  ]
  const filtered = items.filter((item) => (item.label + ' ' + item.detail + ' ' + item.keywords).toLowerCase().includes(query.toLowerCase()))
  useEffect(() => { document.getElementById('command-search')?.focus() }, [])
  const navigate = (href: string) => { onClose(); window.location.hash = href }
  return (
    <motion.div className="command-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <motion.section className="command-panel" role="dialog" aria-modal="true" aria-labelledby="command-title" initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }}>
        <div className="command-search-row"><Search size={18} aria-hidden="true" /><input id="command-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Where would you like to go?" aria-label="Search portfolio sections" /><button type="button" className="command-escape" onClick={onClose}>ESC</button></div>
        <div className="command-list"><p id="command-title" className="eyebrow">QUICK NAVIGATION</p>
          {filtered.map((item, index) => <button type="button" className="command-item" key={item.href} onClick={() => navigate(item.href)}><span className="command-item-index">0{index + 1}</span><span className="command-item-copy"><strong>{item.label}</strong><small>{item.detail}</small></span><ArrowUpRight size={16} /></button>)}
          {filtered.length === 0 && <p className="command-empty">No matching section. Try “projects”, “skills” or “contact”.</p>}
          <div className="command-bottom"><span>MOVE THROUGH THE PORTFOLIO</span><span>ENTER TO OPEN · ESC TO CLOSE</span></div>
        </div>
      </motion.section>
    </motion.div>
  )
}

function App() {
  const [activeCategory, setActiveCategory] = useState<(typeof projectCategories)[number]>('All')
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [portraitSrc, setPortraitSrc] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [lightMode, setLightMode] = useState(getInitialTheme)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const theme = lightMode ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', lightMode ? '#f1f0e9' : '#171816')
    try {
      window.localStorage.setItem(themeStorageKey, theme)
    } catch {
      // The theme still works for this session when storage is unavailable.
    }
  }, [lightMode])
  useEffect(() => {
    let active = true
    fetch('/images/samyam-shiva-photo.webp.b64')
      .then((response) => { if (!response.ok) throw new Error('Portrait asset unavailable'); return response.text() })
      .then((encoded) => { if (active) setPortraitSrc('data:image/webp;base64,' + encoded.trim()) })
      .catch(() => { if (active) setPortraitSrc('') })
    return () => { active = false }
  }, [])

  useEffect(() => {
    const handleShortcuts = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
      if (event.key === 'Escape') setPaletteOpen(false)
    }
    window.addEventListener('keydown', handleShortcuts)
    return () => window.removeEventListener('keydown', handleShortcuts)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('samyamkhadka707@gmail.com')
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      window.location.href = 'mailto:samyamkhadka707@gmail.com'
    }
  }

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  const visibleProjects = useMemo(
    () => activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  )

  const closeProject = () => setSelectedProject(null)

  return (
    <div className={`site-shell ${lightMode ? 'light-mode' : ''}`}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Samyam Khadka, home"><span className="wordmark-mark">S<span>.</span></span><span className="wordmark-name">SAMYAM KHADKA</span></a>
        <div className="header-actions">
          <button type="button" className="palette-trigger" onClick={() => setPaletteOpen(true)} aria-label="Open command palette"><Command size={15} /><span>Navigate</span><kbd>⌘ K</kbd></button>
          <button className="icon-button theme-toggle" onClick={() => setLightMode((value) => !value)} aria-label={lightMode ? 'Switch to dark theme' : 'Switch to light theme'} aria-pressed={lightMode} title={lightMode ? 'Switch to dark mode' : 'Switch to light mode'}>
            <AnimatePresence mode="wait" initial={false}><motion.span key={lightMode ? 'moon' : 'sun'} initial={reduceMotion ? false : { opacity: 0, rotate: -35, scale: 0.7 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={reduceMotion ? undefined : { opacity: 0, rotate: 35, scale: 0.7 }} transition={{ duration: 0.18 }} className="theme-icon">{lightMode ? <Moon size={17} /> : <Sun size={17} />}</motion.span></AnimatePresence>
          </button>
          <a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        </div>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-left">
            <motion.div
              className="availability"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="availability-dot" /> OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES
            </motion.div>
            <motion.p className="hero-kicker" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.12 }}>
              SOFTWARE ENGINEER IN THE MAKING <span>·</span> KATHMANDU, NEPAL
            </motion.p>
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              I build things<br />
              for the <span className="serif-word">real</span> world<span className="hero-period">.</span>
            </motion.h1>
            <motion.p className="hero-description" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24, duration: 0.6 }}>
              I'm Samyam — a CSIT student who enjoys turning messy problems into thoughtful software. Mostly backend, a bit of everything, always learning.
            </motion.p>
            <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <a className="button button-primary" href="#work">See what I've built <ArrowDownRight size={17} /></a>
              <a className="button button-quiet" href="https://github.com/samyamkhadka07" target="_blank" rel="noreferrer"><Code2 size={17} /> GitHub profile</a>
            </motion.div>
            <div className="hero-footnote">
              <span>01 / 04</span>
              <span>SELECTED WORK, 2024 — 2026</span>
            </div>
          </div>

          <motion.figure className="hero-photo" initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}>
            <img src={portraitSrc || undefined} alt="Samyam standing beside a large Shiva statue outdoors" fetchPriority="high" />
            <figcaption><span>PERSONAL MOMENT / 2026</span><span>NEPAL <ArrowUpRight size={13} /></span></figcaption>
            <span className="portrait-index">SK — 01</span>
          </motion.figure>
        </section>

        <div className="ticker" aria-label="Areas of interest">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <div className="ticker-group" key={copy} aria-hidden={copy === 1}>
                <span>BACKEND ENGINEERING</span><b>✳</b><span>PRODUCT THINKING</span><b>✳</b><span>DATA & NLP</span><b>✳</b><span>BUILDING IN PUBLIC</span><b>✳</b>
              </div>
            ))}
          </div>
        </div>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div>
              <p className="section-index">01 — SELECTED WORK</p>
              <h2>Projects with a<br /><span className="serif-word">purpose.</span></h2>
            </div>
            <p className="section-aside">A few things I've worked on — from turning requirements into models to making everyday workflows easier.</p>
          </div>
          <div className="filter-row" role="group" aria-label="Filter projects by category">
            <span>FILTER BY</span>
            {projectCategories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? 'filter-chip active' : 'filter-chip'}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >{category}</button>
            ))}
            <span className="filter-count">{String(visibleProjects.length).padStart(2, '0')} PROJECTS</span>
          </div>
          <motion.div className="project-grid" layout>
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index} onOpen={setSelectedProject} />
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-layout">
            <div className="about-heading">
              <p className="section-index">02 — A LITTLE ABOUT ME</p>
              <h2>Curious by nature.<br /><span className="serif-word">Practical</span> by habit.</h2>
            </div>
            <div className="about-copy">
              <p className="about-lead">I like understanding how things work — then making them work better.</p>
              <p>I'm studying BSc CSIT at Deerwalk Institute of Technology. My work so far has moved between Python APIs, databases, frontend interfaces and NLP experiments. I gravitate toward backend engineering because I enjoy the decisions behind a product: its data, boundaries, reliability and the details users shouldn't have to think about.</p>
              <p>I'm still early in my career, so I don't pretend to know everything. I build, test, read the docs, break things, and try to leave the codebase clearer than I found it.</p>
              <a className="text-link" href="https://github.com/samyamkhadka07" target="_blank" rel="noreferrer">More of my work on GitHub <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="stack-section section-wrap" id="stack">
          <div className="section-heading stack-heading">
            <div>
              <p className="section-index">03 — TOOLS I WORK WITH</p>
              <h2>The working <span className="serif-word">toolbox.</span></h2>
            </div>
            <p className="section-aside">Tools are just tools. I choose them based on the problem, and I'm always adding to the list.</p>
          </div>
          <div className="capability-grid">
            {capabilities.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div className="capability-card" key={item.name} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                  <div className="capability-icon"><Icon size={20} strokeWidth={1.6} /></div>
                  <span className="capability-number">0{index + 1}</span>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                </motion.div>
              )
            })}
          </div>
          <div className="stack-list">
            <div><span>LANGUAGES</span><p>Python · TypeScript · JavaScript · C# · Dart · C/C++</p></div>
            <div><span>BACKEND & DATA</span><p>FastAPI · ASP.NET Core · Flask · PostgreSQL · MongoDB · Supabase</p></div>
            <div><span>FRONTEND & TOOLS</span><p>React · Flutter · Git · Docker · Vite · REST APIs</p></div>
            <div><span>INTERESTS</span><p>Backend systems · Application security · NLP · System design</p></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <p className="section-index">04 — HAVE SOMETHING IN MIND?</p>
            <h2>Good work starts<br />with a <span className="serif-word">conversation.</span></h2>
            <p className="contact-copy">I'm interested in backend engineering opportunities, internships and thoughtful projects. If there's something worth building, I'd like to hear about it.</p>
            <div className="contact-methods" aria-label="Direct contact details">
              <a className="contact-method contact-email" href="mailto:samyamkhadka707@gmail.com"><span className="contact-method-icon"><Mail size={17} /></span><span><small>EMAIL</small><strong>samyamkhadka707@gmail.com</strong></span><ArrowUpRight size={16} /></a>
              <a className="contact-method" href="tel:+9779745401848"><span className="contact-method-icon"><Phone size={17} /></span><span><small>PHONE 01</small><strong>+977 9745401848</strong></span><ArrowUpRight size={16} /></a>
              <a className="contact-method" href="tel:+9779823364795"><span className="contact-method-icon"><Phone size={17} /></span><span><small>PHONE 02</small><strong>+977 9823364795</strong></span><ArrowUpRight size={16} /></a>
            </div>
            <a className="button button-primary contact-button" href="https://github.com/samyamkhadka07" target="_blank" rel="noreferrer">Find me on GitHub <ArrowUpRight size={17} /></a>
            <div className="contact-bottom contact-terminal-row">
              <span>KATHMANDU, NEPAL · UTC+5:45</span>
              <button type="button" className="copy-email-button" onClick={copyEmail}>{copiedEmail ? <Check size={13} /> : <Code2 size={13} />}{copiedEmail ? 'EMAIL COPIED' : 'COPY EMAIL'}</button>
              <a href="https://github.com/samyamkhadka07" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={13} /></a>
              <a href="#top">BACK TO TOP <ArrowUp size={13} /></a>
            </div>
          </div>
        </section>
      </main>



      <AnimatePresence>
        {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} />}
        {selectedProject && <ProjectDialog project={selectedProject} onClose={closeProject} />}
      </AnimatePresence>
    </div>
  )
}

export default App
