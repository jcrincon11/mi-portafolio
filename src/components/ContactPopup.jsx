import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const options = [
  {
    label: 'WhatsApp',
    sublabel: '+57 350 455 9066',
    href: 'https://wa.me/573504559066',
    accent: '#25d366',
    bg: 'rgba(37,211,102,0.08)',
    border: 'rgba(37,211,102,0.25)',
    hoverBorder: '#25d366',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    label: 'Correo',
    sublabel: 'jeancarlorincon08@gmail.com',
    href: 'mailto:jeancarlorincon08@gmail.com',
    accent: '#00d4ff',
    bg: 'rgba(0,212,255,0.08)',
    border: 'rgba(0,212,255,0.25)',
    hoverBorder: '#00d4ff',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
]

export default function ContactPopup({ onClose }) {
  /* Cerrar con ESC */
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="fixed inset-0 z-[200]"
        style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)' }}
        onClick={onClose}
      />

      {/* Card */}
      <motion.div
        key="card"
        initial={{ opacity: 0, scale: 0.9, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 16 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="fixed z-[201] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-sm"
      >
        <div
          className="rounded-2xl border border-white/10 overflow-hidden"
          style={{ background: '#141418', boxShadow: '0 24px 80px rgba(0,0,0,0.6)' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-white/6">
            <div>
              <p className="text-white font-semibold text-sm">Contáctame</p>
              <p className="text-white/35 text-xs mt-0.5">Elige cómo prefieres escribir</p>
            </div>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white/30 hover:text-white hover:bg-white/8 transition-colors"
              aria-label="Cerrar"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Options */}
          <div className="p-3 flex flex-col gap-2">
            {options.map((opt) => (
              <a
                key={opt.label}
                href={opt.href}
                target={opt.href.startsWith('http') ? '_blank' : undefined}
                rel={opt.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                onClick={onClose}
                className="group flex items-center gap-4 px-4 py-4 rounded-xl border transition-all duration-200"
                style={{
                  background: opt.bg,
                  borderColor: opt.border,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = opt.hoverBorder
                  e.currentTarget.style.background = opt.bg.replace('0.08', '0.14')
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = opt.border
                  e.currentTarget.style.background = opt.bg
                }}
              >
                {/* Icon */}
                <span style={{ color: opt.accent }}>{opt.icon}</span>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-white">{opt.label}</p>
                  <p className="text-xs text-white/35 truncate mt-0.5">{opt.sublabel}</p>
                </div>

                {/* Arrow */}
                <svg
                  className="w-4 h-4 opacity-30 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200 shrink-0"
                  style={{ color: opt.accent }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            ))}
          </div>

          {/* Footer hint */}
          <p className="text-center text-white/20 text-xs pb-4 font-mono">
            esc para cerrar
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
