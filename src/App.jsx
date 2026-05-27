import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Building2,
  CalendarHeart,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  Image as ImageIcon,
  Megaphone,
  MessageCircleHeart,
  MonitorCog,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import './App.css'

const objectiveData = [
  { name: 'Tráfico', valor: 72 },
  { name: 'Registros', valor: 64 },
  { name: 'Seguimiento', valor: 86 },
  { name: 'Proveedores', valor: 58 },
]

const channelData = [
  { name: 'Google Ads', value: 34 },
  { name: 'Meta Ads', value: 26 },
  { name: 'Redes sociales', value: 22 },
  { name: 'Orgánico', value: 18 },
]

const roadmapData = [
  { name: 'Corto', actual: 88 },
  { name: 'Mediano', actual: 62 },
  { name: 'Largo', actual: 42 },
]

const colors = ['#de8a9c', '#f2c572', '#8f4d5b', '#ba6678']

const operationalAreas = [
  {
    icon: Compass,
    title: 'Dirección General',
    copy: 'Define objetivos, coordina áreas, toma decisiones estratégicas y evalúa resultados.',
  },
  {
    icon: MonitorCog,
    title: 'Producto y Tecnología',
    copy: 'Mantiene la web app, optimiza SEO y velocidad, corrige errores y mejora la experiencia.',
  },
  {
    icon: Megaphone,
    title: 'Marketing Digital',
    copy: 'Genera tráfico, campañas, contenido útil y registros de parejas interesadas.',
  },
  {
    icon: MessageCircleHeart,
    title: 'Atención a Usuarios',
    copy: 'Da seguimiento humano por llamada, WhatsApp y orientación cercana.',
  },
  {
    icon: HeartHandshake,
    title: 'Comercial Kelom',
    copy: 'Identifica, contacta y acompaña proveedores hasta integrarlos a la plataforma.',
  },
]

const workflow = [
  'Atracción',
  'Registro',
  'Seguimiento humano',
  'Interacción con proveedores',
  'Crecimiento de contenido',
  'Más valor para usuarios',
  'Validación comercial',
]

const slides = [
  {
    eyebrow: 'Manual operativo inicial',
    title: 'Kelom como operación en consolidación',
    subtitle:
      'Estructura de trabajo para conectar parejas que organizan su boda con proveedores, construyendo usuarios reales, contenido útil y confianza de mercado.',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80',
    stats: [
      ['Enfoque', 'Validación'],
      ['Modelo', 'Marketplace'],
      ['Prioridad', 'Confianza'],
    ],
    type: 'hero',
  },
  {
    eyebrow: 'Introducción',
    title: 'La meta no es escalar de golpe, sino construir una base sólida',
    subtitle:
      'Kelom se encuentra en crecimiento y validación. La operación actual prioriza parejas reales, proveedores registrados, contenido útil y credibilidad.',
    bullets: ['Usuarios reales: novias y novios', 'Proveedores registrados', 'Contenido útil y confianza'],
    image:
      'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=80',
    type: 'split',
  },
  {
    eyebrow: 'Objetivo operativo',
    title: 'Cuatro pilares sostienen la operación actual',
    subtitle:
      'Todo el funcionamiento de Kelom gira alrededor de generar tráfico, convertir registros, acompañar parejas y aumentar proveedores.',
    type: 'objectives',
  },
  {
    eyebrow: 'Estructura general',
    title: 'Aunque hoy muchas tareas recaen en una persona, Kelom ya se puede operar por áreas',
    subtitle:
      'La estructura permite visualizar el proyecto como una operación empresarial completa, con responsabilidades claras y crecimiento gradual.',
    type: 'areas',
  },
  {
    eyebrow: 'Marketing digital',
    title: 'La captación combina intención, alcance y presencia constante',
    subtitle:
      'Google Ads captura búsquedas con intención; Meta Ads amplía alcance; redes sociales sostienen confianza y alimentan el ecosistema.',
    type: 'channels',
  },
  {
    eyebrow: 'Atención a usuarios',
    title: 'El registro no termina en un formulario: inicia el acompañamiento',
    subtitle:
      'Kelom busca orientar, acompañar, facilitar conexiones y generar confianza sin organizar eventos directamente.',
    bullets: ['Captación del lead', 'Registro en plataforma', 'WhatsApp o llamada', 'Orientación personalizada'],
    image:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
    type: 'split',
  },
  {
    eyebrow: 'Captación de proveedores',
    title: 'El crecimiento comercial depende de confianza presencial y seguimiento',
    subtitle:
      'Se identifican proveedores, se realiza primer contacto, se presenta Kelom, se agenda reunión y se acompaña el registro.',
    type: 'providerProcess',
  },
  {
    eyebrow: 'Reto comercial',
    title: 'La principal barrera actual es la credibilidad inicial',
    subtitle:
      'Muchos proveedores todavía no conocen la plataforma o no perciben resultados visibles. La respuesta operativa es insistencia profesional, reuniones y construcción de confianza.',
    bullets: ['Explicar funcionamiento', 'Resolver dudas', 'Mostrar seriedad', 'Generar credibilidad'],
    type: 'challenge',
  },
  {
    eyebrow: 'Flujo completo',
    title: 'La operación funciona como un ciclo de valor acumulativo',
    subtitle:
      'Más proveedores hacen la plataforma más útil; más utilidad genera más registros; más registros aumentan el valor para proveedores.',
    type: 'workflow',
  },
  {
    eyebrow: 'Procesos complementarios',
    title: 'Para sostener el crecimiento se requiere disciplina operativa',
    subtitle:
      'SEO, analítica, moderación y actualización de contenido mantienen la plataforma confiable, visible y útil.',
    type: 'support',
  },
  {
    eyebrow: 'Próxima etapa',
    title: 'Crecimiento gradual, comunidad real y validación constante',
    subtitle:
      'La visión operativa avanza por etapas: fortalecer la base, automatizar y monetizar, después escalar geográficamente.',
    type: 'roadmap',
  },
  {
    eyebrow: 'Conclusión',
    title: 'Kelom ya tiene forma de operación empresarial',
    subtitle:
      'La coordinación entre captación digital, atención humana, crecimiento comercial y contenido progresivo permite avanzar hacia un crecimiento sostenible.',
    bullets: ['Captación digital', 'Atención humana', 'Crecimiento comercial', 'Contenido progresivo'],
    type: 'closing',
  },
]

function App() {
  const [current, setCurrent] = useState(0)
  const slide = slides[current]
  const progress = useMemo(() => ((current + 1) / slides.length) * 100, [current])

  const goTo = (index) => {
    setCurrent(Math.min(Math.max(index, 0), slides.length - 1))
  }

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'ArrowRight' || event.key === ' ') goTo(current + 1)
      if (event.key === 'ArrowLeft') goTo(current - 1)
      if (event.key === 'Home') goTo(0)
      if (event.key === 'End') goTo(slides.length - 1)
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [current])

  return (
    <main className="deck-shell px-4 py-4 text-[var(--color-text-main)] sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-[var(--container-width)] flex-col gap-4">
        <Header current={current} total={slides.length} />

        <section className="glass-panel slide-stage relative overflow-hidden rounded-[var(--radius-lg)]">
          <div className="absolute inset-0 soft-grid opacity-40" />
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 18, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.99 }}
              transition={{ duration: 0.42, ease: 'easeOut' }}
              className="slide-scroll relative z-10 h-full overflow-y-auto"
            >
              <SlideContent slide={slide} />
            </motion.div>
          </AnimatePresence>
        </section>

        <div className="grid gap-3 lg:grid-cols-[1fr_auto] lg:items-center">
          <Thumbnails current={current} onSelect={goTo} />
          <Controls current={current} total={slides.length} onSelect={goTo} />
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-white/70 shadow-[var(--shadow-xs)]">
          <div className="progress-bar h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </main>
  )
}

function Header({ current, total }) {
  return (
    <header className="flex flex-col justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/70 px-4 py-3 shadow-[var(--shadow-sm)] backdrop-blur sm:flex-row sm:items-center">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-deep)] text-white shadow-[var(--shadow-sm)]">
          <CalendarHeart size={19} />
        </span>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--color-primary-deep)]">Manual operativo inicial</p>
          <h1 className="heading text-lg font-bold text-[var(--color-text-strong)]">Kelom</h1>
        </div>
      </div>
      <div className="flex items-center gap-2 text-sm font-bold text-[var(--color-text-soft)]">
        <Sparkles size={16} />
        <span>
          {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </header>
  )
}

function SlideContent({ slide }) {
  if (slide.type === 'hero') return <HeroSlide slide={slide} />
  if (slide.type === 'split') return <SplitSlide slide={slide} />
  if (slide.type === 'objectives') return <ObjectivesSlide slide={slide} />
  if (slide.type === 'areas') return <AreasSlide slide={slide} />
  if (slide.type === 'channels') return <ChannelsSlide slide={slide} />
  if (slide.type === 'providerProcess') return <ProviderProcessSlide slide={slide} />
  if (slide.type === 'challenge') return <ChallengeSlide slide={slide} />
  if (slide.type === 'workflow') return <WorkflowSlide slide={slide} />
  if (slide.type === 'support') return <SupportSlide slide={slide} />
  if (slide.type === 'roadmap') return <RoadmapSlide slide={slide} />
  return <ClosingSlide slide={slide} />
}

function SlideIntro({ eyebrow, title, subtitle, light = false }) {
  return (
    <div className="max-w-3xl">
      <p className={`mb-4 text-xs font-extrabold uppercase tracking-[0.2em] ${light ? 'text-[var(--color-accent)]' : 'text-[var(--color-primary-deep)]'}`}>
        {eyebrow}
      </p>
      <h2 className={`heading text-3xl font-extrabold leading-tight md:text-5xl ${light ? 'text-white' : 'text-[var(--color-text-strong)]'}`}>
        {title}
      </h2>
      <p className={`mt-5 max-w-2xl text-base font-semibold leading-7 md:text-lg ${light ? 'text-white/88' : 'text-[var(--color-text-soft)]'}`}>
        {subtitle}
      </p>
    </div>
  )
}

function HeroSlide({ slide }) {
  return (
    <div className="grid min-h-full lg:grid-cols-[1.05fr_0.95fr]">
      <div className="flex flex-col justify-between p-7 md:p-12">
        <SlideIntro {...slide} />
        <div className="grid gap-3 sm:grid-cols-3">
          {slide.stats.map(([label, value]) => (
            <div key={label} className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-white/80 p-4 shadow-[var(--shadow-xs)]">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">{label}</p>
              <p className="heading mt-2 text-2xl font-bold text-[var(--color-primary-deep)]">{value}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative min-h-[300px] overflow-hidden lg:min-h-0">
        <div className="image-frame absolute inset-0" style={{ backgroundImage: `url(${slide.image})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(31,23,26,0.62)] via-transparent to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 rounded-[var(--radius-md)] border border-white/30 bg-white/18 p-4 text-white backdrop-blur-md">
          <p className="flex items-center gap-2 text-sm font-extrabold">
            <Eye size={17} /> Presentación operativa para toma de decisiones
          </p>
        </div>
      </div>
    </div>
  )
}

function SplitSlide({ slide }) {
  return (
    <div className="grid min-h-full gap-6 p-7 md:p-12 lg:grid-cols-[0.94fr_1.06fr]">
      <div className="flex flex-col justify-center">
        <SlideIntro {...slide} />
        <div className="mt-8 grid gap-3">
          {slide.bullets.map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-[var(--radius-sm)] bg-white/72 p-4 shadow-[var(--shadow-xs)]">
              <CheckCircle2 className="shrink-0 text-[var(--color-primary-dark)]" size={20} />
              <span className="font-extrabold text-[var(--color-text-main)]">{item}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="image-frame min-h-[360px] rounded-[var(--radius-md)] shadow-[var(--shadow-lg)]" style={{ backgroundImage: `url(${slide.image})` }} />
    </div>
  )
}

function ObjectivesSlide({ slide }) {
  return (
    <div className="grid min-h-full gap-6 p-7 md:p-12 lg:grid-cols-[0.88fr_1.12fr]">
      <div className="flex flex-col justify-center">
        <SlideIntro {...slide} />
        <div className="mt-8 grid gap-3">
          {['Generar tráfico', 'Convertir visitas en registros', 'Acompañar parejas', 'Incrementar proveedores'].map((item, index) => (
            <MetricRow key={item} icon={[TrendingUp, Users, MessageCircleHeart, Building2][index]} label={item} value={`0${index + 1}`} />
          ))}
        </div>
      </div>
      <ChartPanel>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={objectiveData}>
            <defs>
              <linearGradient id="objectives" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#de8a9c" stopOpacity={0.58} />
                <stop offset="95%" stopColor="#f2c572" stopOpacity={0.08} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#ead6d9" strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="#8c7b82" />
            <YAxis stroke="#8c7b82" />
            <Tooltip />
            <Area type="monotone" dataKey="valor" stroke="#8f4d5b" strokeWidth={4} fill="url(#objectives)" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartPanel>
    </div>
  )
}

function AreasSlide({ slide }) {
  return (
    <div className="flex min-h-full flex-col justify-center p-7 md:p-12">
      <SlideIntro {...slide} />
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {operationalAreas.map(({ icon: Icon, title, copy }) => (
          <div key={title} className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/78 p-5 shadow-[var(--shadow-sm)]">
            <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-primary-ultra-soft)] text-[var(--color-primary-deep)]">
              <Icon size={21} />
            </span>
            <h3 className="heading text-lg font-bold text-[var(--color-text-strong)]">{title}</h3>
            <p className="mt-3 text-sm font-semibold leading-6 text-[var(--color-text-soft)]">{copy}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function ChannelsSlide({ slide }) {
  return (
    <div className="grid min-h-full gap-6 p-7 md:p-12 lg:grid-cols-[1fr_0.9fr]">
      <ChartPanel>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={channelData} innerRadius="58%" outerRadius="82%" paddingAngle={4} dataKey="value">
              {channelData.map((entry, index) => <Cell key={entry.name} fill={colors[index % colors.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </ChartPanel>
      <div className="flex flex-col justify-center">
        <SlideIntro {...slide} />
        <div className="mt-8 grid gap-3">
          {channelData.map((item, index) => (
            <div key={item.name} className="flex items-center justify-between rounded-[var(--radius-sm)] bg-white/76 p-4 shadow-[var(--shadow-xs)]">
              <span className="flex items-center gap-3 font-extrabold">
                <span className="h-3 w-3 rounded-full" style={{ background: colors[index] }} />
                {item.name}
              </span>
              <span className="heading text-xl font-bold text-[var(--color-primary-deep)]">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProviderProcessSlide({ slide }) {
  const steps = ['Identificación', 'Primer contacto', 'Presentación', 'Reunión presencial', 'Registro']

  return (
    <div className="flex min-h-full flex-col justify-center p-7 md:p-12">
      <SlideIntro {...slide} />
      <div className="mt-10 grid gap-4 md:grid-cols-5">
        {steps.map((step, index) => (
          <div key={step} className="relative rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/80 p-5 shadow-[var(--shadow-sm)]">
            <p className="heading text-3xl font-bold text-[var(--color-primary-deep)]">0{index + 1}</p>
            <h3 className="mt-5 text-lg font-extrabold text-[var(--color-text-strong)]">{step}</h3>
            <p className="mt-3 text-sm font-semibold leading-6 text-[var(--color-text-soft)]">
              {index === 0 && 'Salones, fotógrafos, banquetes, planners y negocios afines.'}
              {index === 1 && 'Llamada, WhatsApp, Instagram, correo o visita directa.'}
              {index === 2 && 'PDF, modelo operativo y propuesta de valor.'}
              {index === 3 && 'Confianza, dudas resueltas, seriedad y credibilidad.'}
              {index === 4 && 'Perfil creado e integración a la plataforma.'}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function ChallengeSlide({ slide }) {
  return (
    <div className="grid min-h-full gap-6 p-7 md:p-12 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="flex flex-col justify-center">
        <SlideIntro {...slide} />
        <div className="mt-8 grid gap-3">
          {slide.bullets.map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-[var(--radius-sm)] bg-white/72 p-4 shadow-[var(--shadow-xs)]">
              <ShieldCheck className="shrink-0 text-[var(--color-primary-dark)]" size={20} />
              <span className="font-extrabold text-[var(--color-text-main)]">{item}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-deep)] p-8 text-white shadow-[var(--shadow-lg)]">
        <HeartHandshake className="mb-6 text-[var(--color-accent)]" size={44} />
        <p className="heading text-4xl font-extrabold">Confianza primero.</p>
        <p className="mt-5 text-lg font-bold leading-8 text-white/85">
          La operación comercial actual debe priorizar conversaciones, seguimiento y presencia humana antes que automatización masiva.
        </p>
      </div>
    </div>
  )
}

function WorkflowSlide({ slide }) {
  return (
    <div className="flex min-h-full flex-col justify-center p-7 md:p-12">
      <SlideIntro {...slide} />
      <div className="mt-8 grid gap-3 md:grid-cols-7">
        {workflow.map((step, index) => (
          <div key={step} className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-white/80 p-4 text-center shadow-[var(--shadow-xs)]">
            <span className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-deep)] text-sm font-extrabold text-white">
              {index + 1}
            </span>
            <p className="text-sm font-extrabold leading-5 text-[var(--color-text-main)]">{step}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-accent-soft)] p-5">
        <p className="text-center text-lg font-extrabold text-[var(--color-primary-deep)]">
          Más proveedores {'>'} más utilidad {'>'} más registros {'>'} mayor valor comercial.
        </p>
      </div>
    </div>
  )
}

function SupportSlide({ slide }) {
  const items = [
    ['SEO y posicionamiento', 'Google, velocidad, keywords e indexación.', SearchCheck],
    ['Analítica', 'Tráfico, conversiones, campañas y comportamiento.', BarChart3],
    ['Moderación', 'Proveedores, contenido e información pública.', ShieldCheck],
    ['Contenido', 'Tendencias, información útil y mejoras visuales.', ImageIcon],
  ]

  return (
    <div className="flex min-h-full flex-col justify-center p-7 md:p-12">
      <SlideIntro {...slide} />
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {items.map(([title, copy, Icon]) => (
          <div key={title} className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/80 p-6 shadow-[var(--shadow-sm)]">
            <Icon className="mb-6 text-[var(--color-primary-deep)]" size={34} />
            <h3 className="heading text-xl font-bold text-[var(--color-text-strong)]">{title}</h3>
            <p className="mt-4 text-sm font-semibold leading-6 text-[var(--color-text-soft)]">{copy}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function RoadmapSlide({ slide }) {
  return (
    <div className="grid min-h-full gap-6 p-7 md:p-12 lg:grid-cols-[0.92fr_1.08fr]">
      <div className="flex flex-col justify-center">
        <SlideIntro {...slide} />
        <div className="mt-8 rounded-[var(--radius-md)] bg-white/78 p-5 shadow-[var(--shadow-sm)]">
          <p className="font-extrabold text-[var(--color-primary-deep)]">Visión operativa</p>
          <p className="mt-2 font-semibold leading-7 text-[var(--color-text-soft)]">
            Crecer sin perder cercanía: comunidad real, confianza y validación constante antes del escalamiento nacional.
          </p>
        </div>
      </div>
      <ChartPanel>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={roadmapData} layout="vertical" margin={{ left: 22 }}>
            <CartesianGrid stroke="#ead6d9" strokeDasharray="3 3" />
            <XAxis type="number" stroke="#8c7b82" />
            <YAxis type="category" dataKey="name" stroke="#65565c" width={88} />
            <Tooltip />
            <Bar dataKey="actual" radius={[0, 12, 12, 0]} fill="#de8a9c" />
          </BarChart>
        </ResponsiveContainer>
      </ChartPanel>
    </div>
  )
}

function ClosingSlide({ slide }) {
  return (
    <div className="relative flex min-h-full items-center overflow-hidden bg-[var(--color-primary-deep)] p-7 text-white md:p-12">
      <div className="absolute inset-y-0 right-0 w-1/2 bg-[linear-gradient(135deg,rgba(242,197,114,0.25),rgba(255,255,255,0.08))]" />
      <div className="relative z-10 max-w-4xl">
        <SlideIntro {...slide} light />
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {slide.bullets.map((item, index) => (
            <div key={item} className="rounded-[var(--radius-md)] border border-white/20 bg-white/12 p-5 backdrop-blur">
              <p className="heading text-3xl font-bold text-[var(--color-accent)]">0{index + 1}</p>
              <p className="mt-4 text-lg font-extrabold">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ChartPanel({ children }) {
  return (
    <div className="min-h-[360px] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/80 p-5 shadow-[var(--shadow-md)]">
      {children}
    </div>
  )
}

function MetricRow({ icon: Icon, label, value }) {
  return (
    <div className="mt-4 flex items-center justify-between rounded-[var(--radius-sm)] bg-white/76 p-4 shadow-[var(--shadow-xs)]">
      <span className="flex items-center gap-3 font-extrabold text-[var(--color-text-soft)]">
        <Icon size={19} /> {label}
      </span>
      <span className="heading text-2xl font-bold text-[var(--color-primary-deep)]">{value}</span>
    </div>
  )
}

function Thumbnails({ current, onSelect }) {
  const currentSlide = slides[current]

  return (
    <nav className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/64 px-4 py-3 shadow-[var(--shadow-sm)] backdrop-blur">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </p>
          <p className="heading mt-1 truncate text-base font-bold text-[var(--color-text-strong)]">
            {currentSlide.eyebrow}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 xl:justify-end">
          {slides.map((slide, index) => {
            const active = current === index

            return (
              <button
                key={slide.title}
                type="button"
                aria-label={`Ir a slide ${index + 1}: ${slide.eyebrow}`}
                title={slide.eyebrow}
                onClick={() => onSelect(index)}
                className={`group flex h-9 items-center rounded-full border transition duration-200 ${
                  active
                    ? 'border-[var(--color-primary-dark)] bg-[var(--color-primary-deep)] px-3 text-white shadow-[var(--shadow-sm)]'
                    : 'w-9 justify-center border-[var(--color-border)] bg-white/70 text-[var(--color-primary-deep)] hover:border-[var(--color-border-strong)] hover:bg-white'
                }`}
              >
                <span className="text-xs font-extrabold">{index + 1}</span>
                {active && <span className="ml-2 hidden max-w-28 truncate text-xs font-extrabold sm:inline">{slide.eyebrow}</span>}
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

function Controls({ current, total, onSelect }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/64 p-2 shadow-[var(--shadow-sm)] backdrop-blur">
      <button
        type="button"
        aria-label="Diapositiva anterior"
        onClick={() => onSelect(current - 1)}
        disabled={current === 0}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[var(--color-primary-deep)] shadow-[var(--shadow-xs)] transition hover:bg-[var(--color-primary-ultra-soft)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ArrowLeft size={20} />
      </button>
      <button
        type="button"
        aria-label="Diapositiva siguiente"
        onClick={() => onSelect(current + 1)}
        disabled={current === total - 1}
        className="flex h-12 items-center gap-2 rounded-full bg-[var(--color-primary-deep)] px-5 font-extrabold text-white shadow-[var(--shadow-sm)] transition hover:bg-[var(--color-primary-dark)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span>Siguiente</span>
        <ArrowRight size={20} />
      </button>
    </div>
  )
}

export default App
