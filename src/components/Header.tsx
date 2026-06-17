import { motion } from 'framer-motion';
import { AirtableMark, ArrowRightIcon, SparklesIcon } from './CaseIcon';

export default function Header() {
  return (
    <header className="relative overflow-hidden pt-16">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute -top-40 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-br from-orange-200/30 via-pink-200/20 to-blue-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 md:pb-32 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="flex items-center gap-2"
        >
          <AirtableMark className="h-6 w-6" />
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-3 py-1 text-xs font-medium text-neutral-600 backdrop-blur">
            <SparklesIcon className="h-3.5 w-3.5" />
            Guía práctica · 4 casos de uso
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-neutral-900 md:text-6xl"
        >
          Diseña bases de datos e interfaces en{' '}
          <span className="relative inline-block">
            <span
              className="absolute inset-0 -z-10 rounded-lg"
              style={{
                background:
                  'linear-gradient(120deg, rgba(252,180,0,0.18), rgba(232,62,140,0.18), rgba(139,61,255,0.18))',
              }}
            />
            Airtable
          </span>{' '}
          con prompts de Omni AI.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg"
        >
          Cuatro sistemas listos para emprendedores, freelancers y equipos pequeños:
          desde la captura de leads hasta el control financiero, con prompts
          estructurados, vistas recomendadas y automatizaciones paso a paso.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#caso-crm"
            className="group inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            Explorar casos
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#recomendaciones"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50"
          >
            Recomendaciones finales
          </a>
        </motion.div>

        {/* Index strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4"
        >
          {[
            { n: '01', label: 'CRM de Leads', color: '#ff8200', href: '#caso-crm' },
            { n: '02', label: 'Proyectos Freelance', color: '#8b3dff', href: '#caso-projects' },
            { n: '03', label: 'Content Planning', color: '#e83e8c', href: '#caso-content' },
            { n: '04', label: 'Gestión Financiera', color: '#18bfff', href: '#caso-finance' },
          ].map((item) => (
            <a
              key={item.n}
              href={item.href}
              className="group rounded-2xl border border-neutral-200 bg-white/70 p-4 backdrop-blur transition-all hover:border-neutral-300 hover:bg-white"
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: item.color }} />
                <span className="font-mono text-xs text-neutral-400">Caso {item.n}</span>
              </div>
              <p className="mt-2 text-sm font-medium text-neutral-900">{item.label}</p>
            </a>
          ))}
        </motion.div>
      </div>
    </header>
  );
}
