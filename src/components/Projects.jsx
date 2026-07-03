import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionReveal from './SectionReveal'

const projects = [
  {
    id: 'nivora',
    name: 'NIVORA',
    tagline: 'Plataforma de gestión empresarial',
    description:
      'Sistema integral para la gestión de operaciones empresariales. Módulos de inventario, facturación, reportes y panel de control en tiempo real.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    accent: '#00d4ff',
    status: 'En desarrollo',
    href: 'https://nivora-store.netlify.app/',
    previewLines: [
      { w: '60%', c: '#00d4ff33' },
      { w: '40%', c: '#ffffff18' },
      { w: '80%', c: '#ffffff10' },
      { w: '55%', c: '#ffffff10' },
    ],
  },
  {
    id: 'idexud',
    name: 'IDEXUD',
    tagline: 'Sistema de índices universitarios',
    description:
      'Aplicación para el seguimiento y análisis de indicadores académicos universitarios. Visualizaciones interactivas y exportación de reportes.',
    tags: ['React', 'Python', 'FastAPI', 'Chart.js'],
    accent: '#7c3aed',
    status: 'Producción',
    href: 'https://idexud-polizas.netlify.app/',
    previewLines: [
      { w: '70%', c: '#7c3aed33' },
      { w: '50%', c: '#ffffff18' },
      { w: '85%', c: '#ffffff10' },
      { w: '45%', c: '#ffffff10' },
    ],
  },
  {
    id: 'attle',
    name: 'Attle International Group',
    tagline: 'Sitio web corporativo · Sector deportivo',
    description:
      'Landing corporativa para Attle International Group SAS, empresa especializada en insumos y equipamiento deportivo. Incluye cotizador online, catálogo de productos y formulario de contacto.',
    tags: ['React', 'Tailwind CSS', 'Netlify', 'Vite'],
    accent: '#f97316',
    status: 'Producción',
    href: 'https://attle-int-sas.netlify.app/#cotizar',
    previewLines: [
      { w: '65%', c: '#f9731633' },
      { w: '45%', c: '#ffffff18' },
      { w: '75%', c: '#ffffff10' },
      { w: '50%', c: '#ffffff10' },
    ],
  },
]

/* ── Preview Modal ─────────────────────────────────────────────────── */
function PreviewModal({ project, onClose }) {
  const [iframeLoaded, setIframeLoaded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(10px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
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
              <svg
                className="w-3.5 h-3.5 text-green-400 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="font-mono text-xs text-white/45 truncate">{project.href}</span>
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
          </div>
        </div>

        {/* iframe */}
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
      </motion.div>
    </motion.div>
  )
}

/* ── Static Thumbnail placeholder ──────────────────────────────────── */
function ProjectThumbnail({ project, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group/thumb relative w-full overflow-hidden cursor-pointer text-left"
      style={{ height: 180 }}
      aria-label={`Abrir preview de ${project.name}`}
    >
      {/* Faux browser window */}
      <div className="absolute inset-0 flex flex-col" style={{ background: '#18181b' }}>
        {/* Mini chrome bar */}
        <div className="flex items-center gap-1.5 px-3 py-2 shrink-0 border-b border-white/5">
          <div className="w-2 h-2 rounded-full bg-red-500/60" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/40" />
          <div className="w-2 h-2 rounded-full bg-green-500/40" />
          <div
            className="flex-1 mx-2 h-3 rounded-sm"
            style={{ background: 'rgba(255,255,255,0.06)' }}
          />
        </div>

        {/* Fake content skeleton */}
        <div className="flex-1 p-4 flex flex-col gap-3">
          {/* Nav row */}
          <div className="flex gap-2">
            <div className="h-3 w-16 rounded-sm" style={{ background: `${project.accent}30` }} />
            <div className="h-3 w-10 rounded-sm" style={{ background: 'rgba(255,255,255,0.08)' }} />
            <div className="h-3 w-10 rounded-sm" style={{ background: 'rgba(255,255,255,0.08)' }} />
            <div className="h-3 w-10 rounded-sm ml-auto" style={{ background: `${project.accent}25` }} />
          </div>
          {/* Hero block */}
          <div className="flex-1 rounded-md flex flex-col gap-2 pt-1">
            <div className="h-4 rounded-sm" style={{ width: project.previewLines[0].w, background: project.previewLines[0].c }} />
            <div className="h-3 rounded-sm" style={{ width: project.previewLines[1].w, background: project.previewLines[1].c }} />
            <div className="h-3 rounded-sm" style={{ width: project.previewLines[2].w, background: project.previewLines[2].c }} />
            <div className="flex gap-2 mt-1">
              <div className="h-6 w-20 rounded-sm" style={{ background: `${project.accent}40` }} />
              <div className="h-6 w-16 rounded-sm" style={{ background: 'rgba(255,255,255,0.08)' }} />
            </div>
          </div>
        </div>
      </div>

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
          Interactuar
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
              Vista previa
            </button>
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
          </div>
        </div>
      </div>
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
              Aplicaciones en producción. Haz clic en la tarjeta para interactuar directamente.
            </p>
          </SectionReveal>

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
