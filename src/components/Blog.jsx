import SectionReveal from './SectionReveal'

const posts = [
  {
    slug: 'arquitectura-react',
    date: 'Jun 2025',
    readTime: '5 min',
    title: 'Arquitectura escalable en React: del caos al orden',
    excerpt:
      'Cómo estructuro mis proyectos React para que sobrevivan al crecimiento del equipo y los requisitos cambiantes.',
    tags: ['React', 'Arquitectura'],
  },
  {
    slug: 'apis-rest-node',
    date: 'May 2025',
    readTime: '7 min',
    title: 'Construyendo APIs REST robustas con Node.js y Express',
    excerpt:
      'Patrones de diseño, manejo de errores y autenticación JWT para APIs de producción.',
    tags: ['Node.js', 'API'],
  },
  {
    slug: 'docker-dev',
    date: 'Abr 2025',
    readTime: '4 min',
    title: 'Docker para desarrolladores: el flujo que cambió mi trabajo',
    excerpt:
      'Containerización de aplicaciones full stack para entornos de desarrollo consistentes y deploys predecibles.',
    tags: ['Docker', 'DevOps'],
  },
]

function PostCard({ post, index }) {
  return (
    <SectionReveal delay={index * 0.1}>
      <article className="group flex flex-col h-full p-6 rounded-xl border border-white/8 bg-surface-1 hover:border-white/15 transition-all duration-300 cursor-pointer">
        {/* Meta */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-white/25 text-xs font-mono">{post.date}</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span className="text-white/25 text-xs font-mono">{post.readTime} lectura</span>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-white mb-3 leading-snug group-hover:text-electric transition-colors duration-200">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-white/40 text-sm leading-relaxed flex-1 mb-4">
          {post.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-2.5 py-1 rounded-md bg-surface-3 text-electric/60"
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>
    </SectionReveal>
  )
}

export default function Blog() {
  return (
    <section id="blog" className="py-24 px-6 bg-surface-1/30">
      <div className="max-w-6xl mx-auto">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-electric" />
            <span className="font-mono text-electric text-sm tracking-widest uppercase">
              Escritura
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Blog técnico</h2>
          <p className="text-white/40 max-w-xl mb-12">
            Reflexiones y aprendizajes sobre ingeniería de software, herramientas y procesos.
          </p>
        </SectionReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
