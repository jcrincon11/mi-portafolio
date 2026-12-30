/*
 * mode: 'live'    -> la vista previa abre el sitio en un iframe
 *       'gallery' -> la vista previa muestra capturas (sistemas internos o locales)
 */
const img = (file) => `/projects/${file}.webp`

/* Trabajo de grado: va destacado encima de la cuadrícula */
export const thesis = {
  id: 'tesis',
  name: 'Voto Virtual e Inmutable',
  tagline: 'Proyecto de investigación de grado · Ingeniería de Software',
  institution: 'Universidad Manuela Beltrán · 2026',
  title:
    'Sistema de información web para voto virtual e inmutable: un modelo orientado a la sostenibilidad ambiental, el escrutinio instantáneo y la ciberseguridad blindada en procesos electorales',
  description:
    'Investiga cómo reducir el papel y la demora del conteo manual en las elecciones colombianas. El prototipo verifica al elector con doble factor, cifra el voto en el navegador, lo registra en una cadena replicada en tres nodos y muestra el escrutinio en vivo.',
  facts: [
    { value: '5', label: 'microservicios' },
    { value: '3', label: 'nodos de registro' },
    { value: '95', label: 'pruebas documentadas' },
  ],
  note: 'Prototipo académico con datos ficticios. No está conectado a la Registraduría ni se usa en elecciones reales.',
  tags: ['Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'WebAuthn / FIDO2', 'libsodium', 'WebSockets', 'Docker'],
  accent: '#00d4ff',
  mode: 'gallery',
  repo: 'https://github.com/jcrincon11/voto-virtual-inmutable',
  images: [
    { src: img('tesis-resultados'), caption: 'Escrutinio en vivo por departamento (simulación, datos ficticios)' },
    { src: img('tesis-centro-mando'), caption: 'Centro de mando del prototipo académico' },
    { src: img('tesis-kiosco-cedula'), caption: 'Kiosco para iPad: identificación con cédula de prueba o escáner' },
    { src: img('tesis-kiosco-tarjeton'), caption: 'Kiosco para iPad: tarjetón con candidatos ficticios' },
    { src: img('tesis-kiosco-registrado'), caption: 'Voto registrado, con comprobante y QR para verificarlo' },
    { src: img('tesis-auditoria-bloques'), caption: 'Auditoría pública: el navegador verifica el hash y la firma de cada bloque' },
    { src: img('tesis-administracion'), caption: 'Panel de administración de la jornada' },
    { src: img('tesis-arquitectura'), caption: 'Arquitectura de microservicios con modelo Zero-Trust' },
  ],
}

export const projects = [
  {
    id: 'parqueaderos',
    name: 'Gestión de Parqueaderos',
    tagline: 'MinTIC · Asignación mensual e ingreso por QR',
    description:
      'Reemplaza la edición manual de un Excel. Cada área diligencia solo sus plazas por un enlace único, la portería confirma ingresos y salidas por QR, y el sistema exporta la plantilla oficial con cada cambio auditado. En piloto con bicicletas.',
    tags: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Supabase', 'Vercel'],
    accent: '#f59e0b',
    status: 'Piloto',
    mode: 'gallery',
    href: 'https://parqueaderos-mintic.vercel.app',
    images: [
      { src: img('parqueaderos-ingreso'), caption: 'Registro de ingreso que se abre al escanear el QR de portería' },
      { src: img('parqueaderos-login'), caption: 'Acceso con correo institucional y permisos por rol' },
    ],
  },
  {
    id: 'idexud',
    name: 'IDEXUD Pólizas',
    tagline: 'Universidad Distrital · Pólizas y cartera',
    description:
      'Avisa antes de que venza una póliza. Reúne cartera, siniestros, cobertura y riesgo por proyecto, cruza los contratos de SECOP II en un mapa y responde preguntas en español con un asistente de IA de solo lectura. 61 pruebas automáticas e integración continua.',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Keycloak', 'Docker', 'IA'],
    accent: '#a78bfa',
    status: 'Prácticas',
    mode: 'gallery',
    images: [
      { src: img('idexud-tablero'), caption: 'Tablero ejecutivo (modo demo, datos ficticios)' },
      { src: img('idexud-polizas'), caption: 'Listado de pólizas (modo demo, datos ficticios)' },
    ],
  },
  {
    id: 'naranja',
    name: 'Naranja',
    tagline: 'Agente de IA que maneja el navegador',
    description:
      'Le pides una tarea repetitiva por chat y la hace en un Chrome real, con tus sesiones ya iniciadas. Lee la página, llena formularios, hace clic y comprueba el resultado mientras lo ves en vivo. No escribe contraseñas, y puede pedir aprobación antes de enviar, pagar o borrar.',
    tags: ['Node.js', 'Claude Agent SDK', 'MCP', 'Playwright', 'WebSockets'],
    accent: '#ef7d32',
    status: 'Local',
    mode: 'gallery',
    repo: 'https://github.com/jcrincon11/agente-naranja',
    images: [
      { src: img('naranja'), caption: 'Dos facturas registradas desde el chat (portal de prueba, datos ficticios)' },
      { src: img('naranja-aprobacion'), caption: 'Modo con aprobación: se detiene antes de enviar' },
    ],
  },
  {
    id: 'webhooks',
    name: 'Webhook Replay Engine',
    tagline: 'Integraciones que no pierden eventos',
    description:
      'Recibe webhooks firmados, frena duplicados, reintenta los fallos y aparta en una Dead Letter Queue lo que no se pudo entregar, para corregirlo y reinyectarlo con auditoría. En la prueba de caída se mató el worker, quedaron 50 eventos en espera y al volver se entregaron los 50.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    accent: '#5b7cfa',
    status: 'Demo en línea',
    mode: 'live',
    href: 'https://webhook-replay-engine.up.railway.app/',
    repo: 'https://github.com/jcrincon11/webhook-replay-engine',
    images: [
      { src: img('replay-consola'), caption: 'Consola en vivo: un destino caído y sus eventos a salvo en la DLQ' },
      { src: img('replay-edicion'), caption: 'Corrección de un payload antes de reinyectarlo, con el original intacto' },
    ],
  },
  {
    id: 'oficina',
    name: 'Virtual Dev Office',
    tagline: 'Oficina de agentes de IA',
    description:
      'Quince agentes con roles de un equipo de software llevan una idea desde el análisis hasta la entrega. Trabajan en seis salas isométricas, usan archivos, Git y pruebas reales en un espacio aislado, y se detienen en dos puntos para que una persona apruebe.',
    tags: ['LangGraph', 'FastAPI', 'LiteLLM', 'Ollama', 'React', 'WebSockets'],
    accent: '#ec4899',
    status: 'Local',
    mode: 'gallery',
    images: [{ src: img('oficina'), caption: 'Las seis salas en modo simulación, a la espera de la aprobación final' }],
  },
  {
    id: 'trader',
    name: 'Claude Trader',
    tagline: 'Agente de trading con dinero simulado',
    description:
      'El modelo propone y el código decide. Busca oportunidades, simula cada operación y la pasa por límites de riesgo, liquidez y eventos antes de comprar en una billetera de prueba. Incluye panel local, piloto automático y diario en Obsidian. No opera dinero real.',
    tags: ['Python', 'Claude', 'FastAPI', 'Alpaca', 'Obsidian'],
    accent: '#38bdf8',
    status: 'Simulación',
    mode: 'gallery',
    images: [{ src: img('trader'), caption: 'Panel local: billetera de prueba, crecimiento y límites del día' }],
  },
  {
    id: '931',
    name: '931 Athletic Studio',
    tagline: 'Tienda oficial · Running y gym',
    description:
      'Tienda de ropa de running y gym hecha en Bogotá. Tiene catálogo por línea y categoría, carrito, cuentas de usuario y pedidos, con la API validada y la base de datos en la nube.',
    tags: ['Next.js', 'React', 'Prisma', 'Turso', 'NextAuth', 'Netlify'],
    accent: '#ff4fa8',
    status: 'En desarrollo',
    mode: 'live',
    href: 'https://931-athletic-studio.netlify.app/',
    repo: 'https://github.com/jcrincon11/nivora-store',
    images: [{ src: img('931'), caption: 'Imagen de marca de 931 Athletic Studio' }],
  },
  {
    id: 'attle',
    name: 'Attle Deportes',
    tagline: 'Sitio web corporativo · Uniformes deportivos',
    description:
      'Sitio de una empresa colombiana de uniformes deportivos, con catálogo de productos, proceso de fabricación y cotizador en línea.',
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Netlify'],
    accent: '#f97316',
    status: 'Producción',
    mode: 'live',
    href: 'https://attle-int-sas.netlify.app/',
    repo: 'https://github.com/jcrincon11/attle-deportes',
    images: [{ src: img('attle'), caption: 'Portada de Attle Deportes' }],
  },
]
