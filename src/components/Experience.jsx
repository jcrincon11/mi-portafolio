import SectionReveal from './SectionReveal'

const experiences = [
  {
    role: 'Desarrollo del sistema de Gestión de Parqueaderos',
    company: 'MinTIC',
    period: 'Nov 2026 — Actualidad',
    description:
      'Sistema web que reemplaza el Excel de asignación mensual y controla los ingresos por QR, con permisos por rol y auditoría de cambios.',
    tags: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    accent: '#00d4ff',
    link: '#proyectos',
  },
  {
    role: 'Full Stack Developer — Prácticas I y II',
    company: 'IDEXUD · Universidad Distrital',
    period: '2026',
    description:
      'Desarrollo completo del sistema de pólizas y cartera. En la segunda práctica agregué alertas de vencimiento, cobertura y riesgo por proyecto, siniestros, auditoría, cruce con SECOP II y un asistente de IA.',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Keycloak', 'Docker'],
    accent: '#a78bfa',
    link: '#proyectos',
  },
  {
    role: 'Contratista — Área administrativa',
    company: 'IDEXUD · Universidad Distrital',
    period: 'Ene 2026 — May 2026',
    accent: '#a78bfa',
  },
  {
    role: 'Contratista — Componente 2 asistencial',
    company: 'IDEXUD · Universidad Distrital',
    period: 'Mar 2025 — Nov 2025',
    accent: '#a78bfa',
  },
  {
    role: 'Asistente en el área de base de datos',
    company: 'Fundación Manos Amigas por Colombia',
    period: 'Ene 2023 — Ene 2024',
    accent: '#22c55e',
  },
  {
    role: 'Auxiliar administrativo en virtualidad',
    company: 'El Maletín del Ejecutivo',
    period: 'Oct 2021 — Dic 2022',
    accent: '#f59e0b',
  },
  {
    role: 'Aprendiz SENA — Contabilización y operaciones financieras',
    company: 'Carnes Frías Italia S.A.S.',
    period: '2021',
    accent: '#f97316',
  },
]

const education = [
  {
    degree: 'Ingeniería de Software',
    institution: 'Universidad Manuela Beltrán',
    period: 'En curso · 7mo semestre',
    accent: '#00d4ff',
  },
  {
    degree: 'Técnico en Contabilización de Operaciones Comerciales y Financieras',
    institution: 'SENA',
    period: '2021',
    accent: '#22c55e',
  },
  {
    degree: 'Bachiller académico',
    institution: 'Institución Educativa Antonio Nariño, Mosquera',
    period: '2019',
    accent: '#f59e0b',
  },
]

const competencies = [
  {
    title: 'Full Stack Development',
    desc: 'Construcción de aplicaciones web completas, desde la UI hasta la API y la base de datos.',
    icon: '🖥',
  },
  {
    title: 'Frontend Development',
    desc: 'Interfaces modernas, responsivas y accesibles con React, Tailwind y animaciones con Framer Motion.',
    icon: '⚡',
  },
  {
    title: 'Backend & APIs',
    desc: 'APIs REST con Python/FastAPI y Node.js, con autenticación, permisos por rol y pruebas.',
    icon: '⚙️',
  },
  {
    title: 'Agentes de IA',
    desc: 'Flujos de varios agentes con aprobación humana, modelos locales o en la nube y límites puestos por código.',
    icon: '🤖',
  },
  {
    title: 'Base de datos',
    desc: 'Modelado relacional, consultas optimizadas y migraciones con PostgreSQL y Prisma.',
    icon: '🗄',
  },
]

/* ── Timeline item ─────────────────────────────────────────────────── */
function TimelineItem({ item, isLast }) {
  return (
    <div className="relative flex gap-6">
      {/* Line + dot */}
      <div className="flex flex-col items-center">
        <div
          className="w-3 h-3 rounded-full border-2 mt-1 shrink-0"
          style={{ borderColor: item.accent, background: `${item.accent}30` }}
        />
        {!isLast && <div className="w-px flex-1 mt-2" style={{ background: `${item.accent}25` }} />}
      </div>

      {/* Content */}
      <div className={`pb-10 flex-1 ${isLast ? '' : ''}`}>
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span className="font-mono text-xs text-white/30">{item.period}</span>
        </div>
        <h4 className="text-white font-semibold text-base">{item.role || item.degree}</h4>
        <p className="text-sm mb-2" style={{ color: item.accent }}>
          {item.company || item.institution}
          {item.link && (
            <a
              href={item.link}
              className="inline-flex items-center gap-1 ml-2 text-white/30 hover:text-white transition-colors text-xs"
            >
              ver proyecto
            </a>
          )}
        </p>
        {item.description && (
          <p className="text-white/45 text-sm leading-relaxed mb-3">{item.description}</p>
        )}
        {item.tags && (
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs px-2.5 py-1 rounded-md bg-surface-3 text-white/40"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experiencia" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <SectionReveal>
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-electric" />
            <span className="font-mono text-electric text-sm tracking-widest uppercase">Trayectoria</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-14">Experiencia & Formación</h2>
        </SectionReveal>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left — Timeline */}
          <div>
            {/* Work */}
            <SectionReveal>
              <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-6">
                Experiencia profesional
              </p>
              {experiences.map((exp, i) => (
                <TimelineItem key={i} item={exp} isLast={i === experiences.length - 1} />
              ))}
            </SectionReveal>

            {/* Education */}
            <SectionReveal delay={0.1}>
              <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-6 mt-2">
                Formación académica
              </p>
              {education.map((edu, i) => (
                <TimelineItem key={i} item={edu} isLast={i === education.length - 1} />
              ))}
            </SectionReveal>
          </div>

          {/* Right — Competencias */}
          <SectionReveal delay={0.15}>
            <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-6">
              Competencias técnicas
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {competencies.map(({ title, desc, icon }) => (
                <div
                  key={title}
                  className="rounded-xl border border-white/8 bg-surface-1 p-5 hover:border-electric/25 transition-colors duration-300 group"
                >
                  <span className="text-2xl mb-3 block">{icon}</span>
                  <h4 className="text-white font-semibold text-sm mb-2 group-hover:text-electric transition-colors">
                    {title}
                  </h4>
                  <p className="text-white/40 text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
