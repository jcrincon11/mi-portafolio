import SectionReveal from './SectionReveal'
import { courseAreas, totals } from '../data/courses'

export default function Courses() {
  return (
    <section id="cursos" className="py-24 px-6 bg-surface-1/20">
      <div className="max-w-6xl mx-auto">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-electric" />
            <span className="font-mono text-electric text-sm tracking-widest uppercase">Aprendizaje</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Formación complementaria</h2>
          <p className="text-white/50 max-w-xl mb-12">
            {totals.courses} cursos y {totals.hours} horas en Platzi, LinkedIn Learning, Netzun y la
            Universidad Manuela Beltrán. Estos son los más relevantes.
          </p>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courseAreas.map(({ area, courses, hours, items }, i) => (
            <SectionReveal key={area} delay={i * 0.06}>
              <div className="h-full rounded-xl border border-white/8 bg-surface-1 p-6">
                <h3 className="text-white font-semibold text-base mb-1">{area}</h3>
                <p className="font-mono text-xs text-electric/80 mb-4">
                  {courses} cursos · {hours} h
                </p>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-white/55 leading-snug">
                      <span className="w-1 h-1 rounded-full bg-electric/50 shrink-0 mt-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
