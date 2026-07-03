import SectionReveal from './SectionReveal'

const info = [
  { label: 'Nombre',       value: 'Jean Carlo Rincón Ochoa' },
  { label: 'Rol',          value: 'Ingeniero de Software & Full Stack Developer' },
  { label: 'Universidad',  value: 'Universidad Manuela Beltrán' },
  { label: 'Semestre',     value: '8vo semestre — Ing. de Software' },
  { label: 'Email',        value: 'jeancarlorincon08@gmail.com', href: 'mailto:jeancarlorincon08@gmail.com' },
  { label: 'País',         value: 'Colombia 🇨🇴' },
  { label: 'Estado',       value: 'Disponible para proyectos', highlight: true },
]

const skills = [
  {
    category: 'Frontend',
    icon: '⬡',
    items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'HTML / CSS'],
  },
  {
    category: 'Backend',
    icon: '⬡',
    items: ['Node.js', 'Express', 'Python', 'FastAPI', 'REST APIs', 'JWT Auth'],
  },
  {
    category: 'Bases de datos',
    icon: '⬡',
    items: ['PostgreSQL', 'MySQL', 'Prisma ORM', 'SQL'],
  },
  {
    category: 'Herramientas',
    icon: '⬡',
    items: ['Docker', 'Git', 'GitHub', 'Postman', 'Netlify'],
  },
]

const stats = [
  { value: '3+', label: 'Proyectos en producción' },
  { value: '8vo', label: 'Semestre en curso' },
  { value: '∞',  label: 'Café consumido' },
]

export default function About() {
  return (
    <section id="sobre-mi" className="py-24 px-6 bg-surface-1/20">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <SectionReveal>
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-electric" />
            <span className="font-mono text-electric text-sm tracking-widest uppercase">Sobre mí</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Un poco sobre Jean Carlo</h2>
          <p className="text-white/40 max-w-2xl mb-14 leading-relaxed">
            Ingeniero de software con enfoque en desarrollo web full stack. Me apasiona
            construir productos digitales que sean rápidos, accesibles y fáciles de mantener.
            Siempre buscando aprender, iterar y entregar valor real.
          </p>
        </SectionReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left — Info personal + stats */}
          <div className="space-y-8">
            <SectionReveal>
              {/* Info card */}
              <div className="rounded-xl border border-white/8 bg-surface-1 overflow-hidden">
                <div className="px-5 py-3 border-b border-white/5 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                  <span className="font-mono text-xs text-white/25 ml-2">info.json</span>
                </div>
                <div className="p-5 font-mono text-sm space-y-2">
                  <p className="text-white/20">{'{'}</p>
                  {info.map(({ label, value, href, highlight }) => (
                    <p key={label} className="pl-4">
                      <span className="text-electric/70">"{label}"</span>
                      <span className="text-white/30">: </span>
                      {href ? (
                        <a href={href} className="text-white/60 hover:text-electric transition-colors">
                          "{value}"
                        </a>
                      ) : (
                        <span className={highlight ? 'text-green-400' : 'text-white/60'}>
                          "{value}"
                        </span>
                      )}
                      <span className="text-white/20">,</span>
                    </p>
                  ))}
                  <p className="text-white/20">{'}'}</p>
                </div>
              </div>
            </SectionReveal>

            {/* Stats */}
            <SectionReveal delay={0.1}>
              <div className="grid grid-cols-3 gap-4">
                {stats.map(({ value, label }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/8 bg-surface-1 p-5 text-center hover:border-electric/30 transition-colors duration-300"
                  >
                    <p className="text-3xl font-bold text-gradient mb-1">{value}</p>
                    <p className="text-white/35 text-xs leading-snug">{label}</p>
                  </div>
                ))}
              </div>
            </SectionReveal>

            {/* Social links */}
            <SectionReveal delay={0.15}>
              <div className="flex gap-3">
                <a
                  href="https://github.com/jcrincon11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/8 text-white/40 hover:text-white hover:border-white/20 transition-all text-sm font-medium"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  GitHub
                </a>
                <a
                  href="https://www.instagram.com/jc_rincon31/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/8 text-white/40 hover:text-white hover:border-white/20 transition-all text-sm font-medium"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  Instagram
                </a>
                <a
                  href="https://wa.me/573504559066"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/8 text-white/40 hover:text-white hover:border-white/20 transition-all text-sm font-medium"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp
                </a>
              </div>
            </SectionReveal>
          </div>

          {/* Right — Skills grid */}
          <SectionReveal delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skills.map(({ category, items }) => (
                <div
                  key={category}
                  className="rounded-xl border border-white/8 bg-surface-1 p-5 hover:border-white/15 transition-colors duration-300"
                >
                  <p className="text-electric text-xs font-mono tracking-widest uppercase mb-3">
                    {category}
                  </p>
                  <ul className="space-y-1.5">
                    {items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-white/55">
                        <span className="w-1 h-1 rounded-full bg-electric/50 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
