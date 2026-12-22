import { motion } from 'framer-motion'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const techStack = ['React', 'Next.js', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'LangGraph', 'Docker']

export default function Hero({ onContact }) {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,212,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-electric/5 blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-36">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Eyebrow */}
          <motion.div variants={item} className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-electric" />
            <span className="font-mono text-electric text-sm tracking-widest uppercase">
              Disponible para proyectos
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p variants={item} className="text-white/40 text-lg mb-2 font-light">
            Hola, soy
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={item}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-4 leading-none"
          >
            Jean Carlo{' '}
            <span className="text-gradient">Rincón</span>
          </motion.h1>

          {/* Title */}
          <motion.h2
            variants={item}
            className="text-xl md:text-2xl text-white/50 font-light mb-6 leading-relaxed"
          >
            Estudiante de Ingeniería de Software &{' '}
            <span className="text-white/80 font-medium">Full Stack Developer</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={item}
            className="text-white/40 text-base md:text-lg max-w-xl leading-relaxed mb-10"
          >
            Convierto procesos manuales en sistemas web y agentes de IA. He construido
            herramientas para el MinTIC y la Universidad Distrital con React, FastAPI y PostgreSQL.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap gap-4 mb-16">
            <a
              href="#proyectos"
              className="px-6 py-3 bg-electric text-black font-semibold rounded-lg hover:bg-electric-dark transition-colors duration-200 text-sm"
            >
              Ver proyectos →
            </a>
            <button
              onClick={onContact}
              className="px-6 py-3 border border-white/15 text-white/70 rounded-lg hover:border-white/30 hover:text-white transition-all duration-200 text-sm"
            >
              Escribirme
            </button>
          </motion.div>

          {/* Tech stack */}
          <motion.div variants={item} className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-3 py-1.5 rounded-md bg-surface-2 border border-white/8 text-white/40 hover:text-electric hover:border-electric/30 transition-colors duration-200"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/20 text-xs font-mono tracking-widest uppercase">scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-px h-10 bg-gradient-to-b from-electric/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
