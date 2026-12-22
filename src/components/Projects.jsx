import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionReveal from './SectionReveal'
import { projects, thesis } from '../data/projects'


/* ── Preview Modal ─────────────────────────────────────────────────── */
function PreviewModal({ project, onClose }) {
  const [iframeLoaded, setIframeLoaded] = useState(false)
  const [shot, setShot] = useState(0)
  const isLive = project.mode === 'live'
  const count = project.images.length

  /* ESC cierra; las flechas cambian de captura */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (isLive || count < 2) return
      if (e.key === 'ArrowRight') setShot((i) => (i + 1) % count)
      if (e.key === 'ArrowLeft') setShot((i) => (i - 1 + count) % count)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isLive, count, onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(10px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={`Vista previa de ${project.name}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 24 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex flex-col w-full rounded-2xl overflow-hidden border border-white/10"
        style={{
          height: 'calc(100vh - 4rem)',
          maxWidth: '1100px',
          boxShadow: `0 0 80px 0 ${project.accent}20`,
        }}
      >
        {/* Browser chrome */}
        <div
          className="flex items-center gap-3 px-4 py-3 shrink-0"
          style={{ background: '#18181b', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        >
          {/* Traffic lights */}
          <button
            onClick={onClose}
            className="w-3.5 h-3.5 rounded-full bg-red-500 hover:bg-red-400 transition-colors flex items-center justify-center group"
            aria-label="Cerrar"
          >
            <svg
              className="w-2 h-2 text-red-900 opacity-0 group-hover:opacity-100 transition-opacity"
              viewBox="0 0 8 8"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M1 1l6 6M7 1L1 7" />
            </svg>
          </button>
          <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/50" />
          <div className="w-3.5 h-3.5 rounded-full bg-green-500/50" />

          {/* URL pill */}
          <div className="flex-1 mx-3">
            <div className="flex items-center gap-2 bg-black/40 rounded-lg px-3 py-1.5 border border-white/8 max-w-lg mx-auto">
              {isLive && (
              <svg
                className="w-3.5 h-3.5 text-green-400 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              )}
              <span className="font-mono text-xs text-white/45 truncate">{isLive ? project.href : project.images[shot].caption}</span>
            </div>
          </div>

          {/* Badge + open tab */}
          <div className="flex items-center gap-2 shrink-0">
            <span
              className="hidden sm:inline font-mono text-xs px-2.5 py-1 rounded-md font-medium"
              style={{ color: project.accent, background: `${project.accent}18` }}
            >
              {project.name}
            </span>
            {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-md text-white/30 hover:text-white hover:bg-white/8 transition-colors"
              title="Abrir en nueva pestaña"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            )}
          </div>
        </div>

        {/* Sitio en vivo o capturas */}
        {isLive ? (
        <div className="relative flex-1 bg-white overflow-hidden">
          {!iframeLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0d0d0f] z-10 gap-4">
              <div
                className="w-10 h-10 rounded-full border-2 animate-spin"
                style={{
                  borderColor: `${project.accent}30`,
                  borderTopColor: project.accent,
                }}
              />
              <span className="font-mono text-xs text-white/30">
                Cargando {project.name}…
              </span>
            </div>
          )}
          <iframe
            src={project.href}
            title={`Preview interactivo de ${project.name}`}
            className="w-full h-full border-0"
            onLoad={() => setIframeLoaded(true)}
            allow="fullscreen"
          />
        </div>
        ) : (
          <div className="relative flex-1 min-h-0 bg-surface flex items-center justify-center">
            <img
              src={project.images[shot].src}
              alt={project.images[shot].caption}
              className="max-w-full max-h-full object-contain"
            />
            {count > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-black/80 border border-white/10 px-2 py-1">
                <button
                  onClick={() => setShot((shot - 1 + count) % count)}
                  className="w-10 h-10 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Captura anterior"
                >
                  ←
                </button>
                <span className="font-mono text-xs text-white/70 px-1">
                  {shot + 1} / {count}
                </span>
                <button
                  onClick={() => setShot((shot + 1) % count)}
                  className="w-10 h-10 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Captura siguiente"
                >
                  →
                </button>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

/* ── Thumbnail ──────────────────────────────────── */
function ProjectThumbnail({ project, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group/thumb relative w-full overflow-hidden cursor-pointer text-left"
      style={{ height: 180 }}
      aria-label={`Abrir preview de ${project.name}`}
    >
      <img
        src={project.images[0].src}
        alt=""
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      {/* Hover overlay */}
      <div
        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-200"
        style={{ background: `${project.accent}22` }}
      >
        <div
          className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm shadow-lg text-black"
          style={{ background: project.accent }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          {project.mode === 'live' ? 'Interactuar' : 'Ver capturas'}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-surface-1 to-transparent pointer-events-none" />
    </button>
  )
}

/* ── Project Card ──────────────────────────────────────────────────── */
function ProjectCard({ project, index, onPreview }) {
  return (
    <SectionReveal delay={index * 0.1}>
      <div className="group relative flex flex-col h-full rounded-xl border border-white/8 bg-surface-1 hover:border-white/15 transition-all duration-300 overflow-hidden">
        {/* Top accent line */}
        <div
          className="h-px w-full opacity-60 shrink-0"
          style={{ background: `linear-gradient(90deg, ${project.accent}, transparent)` }}
        />

        {/* Thumbnail */}
        <ProjectThumbnail project={project} onClick={() => onPreview(project)} />

        <div className="p-6 flex flex-col flex-1">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <span
                className="font-mono text-xs tracking-widest uppercase mb-1 block"
                style={{ color: project.accent }}
              >
                {project.id}
              </span>
              <h3 className="text-xl font-bold text-white">{project.name}</h3>
              <p className="text-white/40 text-sm mt-0.5">{project.tagline}</p>
            </div>
            <span className="flex items-center gap-1.5 text-xs text-white/30 border border-white/8 rounded-full px-3 py-1 shrink-0 ml-3">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: project.status === 'Producción' ? '#22c55e' : '#f59e0b' }}
              />
              {project.status}
            </span>
          </div>

          {/* Description */}
          <p className="text-white/50 text-sm leading-relaxed flex-1 mb-5">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs px-2.5 py-1 rounded-md bg-surface-3 text-white/40"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onPreview(project)}
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border text-sm font-medium transition-all duration-200"
              style={{
                borderColor: `${project.accent}50`,
                color: project.accent,
                background: `${project.accent}0d`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${project.accent}22`
                e.currentTarget.style.borderColor = project.accent
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = `${project.accent}0d`
                e.currentTarget.style.borderColor = `${project.accent}50`
              }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {project.mode === 'live' ? 'Vista previa' : 'Ver capturas'}
            </button>
            {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-white/8 text-white/30 hover:text-white hover:border-white/20 transition-all duration-200"
              title="Abrir en nueva pestaña"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-lg border border-white/8 text-sm text-white/40 hover:text-white hover:border-white/20 transition-all duration-200"
              >
                Código
              </a>
            )}
          </div>
        </div>
      </div>
    </SectionReveal>
  )
}

/* ── Trabajo de grado ──────────────────────────────────────────────── */
function ThesisFeature({ onPreview }) {
  return (
    <SectionReveal>
      <article
        id="tesis"
        className="scroll-mt-24 grid lg:grid-cols-2 rounded-2xl border border-electric/40 bg-surface-1 overflow-hidden mb-12"
      >
        <button
          onClick={() => onPreview(thesis)}
          className="relative h-64 lg:h-auto lg:min-h-full overflow-hidden bg-[#f4f9fc] cursor-pointer"
          aria-label={`Ver capturas de ${thesis.name}`}
        >
          <img
            src={thesis.images[0].src}
            alt={thesis.images[0].caption}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-top lg:object-contain lg:object-center"
          />
        </button>

        <div className="p-6 md:p-8 flex flex-col">
          <span className="self-start rounded-full bg-electric text-black text-sm font-semibold px-4 py-1.5 mb-5">
            Proyecto de investigación de grado
          </span>
          <h3 className="text-2xl md:text-3xl font-bold text-white">{thesis.name}</h3>
          <p className="text-electric text-sm mt-1 mb-4">Ingeniería de Software · {thesis.institution}</p>
          <p className="text-white/70 text-sm italic leading-relaxed mb-4">{thesis.title}</p>
          <p className="text-white/60 text-sm leading-relaxed mb-6">{thesis.description}</p>

          <dl className="grid grid-cols-3 gap-4 mb-6">
            {thesis.facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end">
                <dt className="text-white/60 text-xs">{f.label}</dt>
                <dd className="text-2xl font-bold text-white">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap gap-2 mb-6">
            {thesis.tags.map((tag) => (
              <span key={tag} className="font-mono text-xs px-2.5 py-1 rounded-md bg-surface-3 text-white/60">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-auto">
            <button
              onClick={() => onPreview(thesis)}
              className="px-5 py-2.5 rounded-lg bg-electric text-black text-sm font-semibold hover:bg-white transition-colors"
            >
              Ver capturas
            </button>
            <a
              href={thesis.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg border border-white/20 text-sm text-white/80 hover:text-white hover:border-white/40 transition-colors"
            >
              Código
            </a>
          </div>
          <p className="text-white/50 text-xs leading-relaxed mt-5">{thesis.note}</p>
        </div>
      </article>
    </SectionReveal>
  )
}

/* ── Section ───────────────────────────────────────────────────────── */
export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <>
      <section id="proyectos" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionReveal>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-electric" />
              <span className="font-mono text-electric text-sm tracking-widest uppercase">
                Trabajo
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Proyectos destacados</h2>
            <p className="text-white/40 max-w-xl mb-12">
              Sistemas para entidades públicas, agentes de IA y tiendas en línea. Abre cada tarjeta para verlos por dentro.
            </p>
          </SectionReveal>

          <ThesisFeature onPreview={setActiveProject} />

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onPreview={setActiveProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modal interactivo */}
      <AnimatePresence>
        {activeProject && (
          <PreviewModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
