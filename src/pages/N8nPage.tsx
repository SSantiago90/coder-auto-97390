import { motion } from 'framer-motion';
import { n8nCases } from '../data/n8nCases';
import N8nCaseCard from '../components/n8n/N8nCaseCard';
import { N8nLogo } from '../components/n8n/NodeIcon';

const levelMeta = [
  { emoji: '🟢', level: 'Básico', id: 'divisas', desc: 'Monitor de Divisas' },
  { emoji: '🟡', level: 'Intermedio', id: 'newsletter', desc: 'Newsletter Diario' },
  { emoji: '🟡', level: 'Intermedio', id: 'tareas', desc: 'Registro en Sheets' },
  { emoji: '🔴', level: 'Avanzado', id: 'webhook', desc: 'Enriquecimiento Webhook' },
];

export default function N8nPage() {
  return (
    <div className="min-h-screen bg-neutral-50 pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div
          className="absolute -top-32 left-1/2 h-80 w-[700px] -translate-x-1/2 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(ellipse, rgba(234,75,113,0.15) 0%, rgba(234,75,113,0.04) 70%)' }}
        />
        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <N8nLogo className="h-10 w-10" />
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-3 py-1 text-xs font-medium text-neutral-600 backdrop-blur">
              Fundamentos de automatización · 4 ejercicios
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-neutral-900 md:text-6xl"
          >
            Aprende{' '}
            <span className="relative inline-block">
              <span
                className="absolute inset-0 -z-10 rounded-lg"
                style={{ background: 'rgba(234, 75, 113, 0.1)' }}
              />
              n8n
            </span>{' '}
            desde cero con casos reales.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg"
          >
            Cuatro ejercicios progresivos para dominar triggers, peticiones HTTP, manejo de JSON y
            arrays, Airtable, iteración con Loop y conexión con Google Sheets y Gmail.
          </motion.p>

          {/* Level index */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {levelMeta.map((item) => (
              <a
                key={item.id}
                href={`#n8n-${item.id}`}
                className="group flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white/70 p-4 backdrop-blur transition-all hover:border-neutral-300 hover:bg-white hover:shadow-sm"
              >
                <span className="text-xl">{item.emoji}</span>
                <div>
                  <p className="text-xs text-neutral-400">{item.level}</p>
                  <p className="text-sm font-medium text-neutral-900">{item.desc}</p>
                </div>
                <svg
                  className="ml-auto h-4 w-4 text-neutral-300 transition-colors group-hover:text-neutral-500"
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6"/>
                </svg>
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-t border-neutral-200" />
      </div>

      {/* Cases */}
      <main className="mx-auto max-w-6xl space-y-6 px-6 py-12 md:py-16">
        {n8nCases.map((c, i) => (
          <N8nCaseCard key={c.id} data={c} index={i} />
        ))}
      </main>

      {/* Concepts recap */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-3xl border border-neutral-200 bg-white"
        >
          <div className="border-b border-neutral-200 px-6 py-5 md:px-8">
            <h2 className="text-lg font-semibold text-neutral-900">Progresión de conceptos</h2>
            <p className="mt-1 text-sm text-neutral-500">
              Cada ejercicio agrega una capa de complejidad sobre el anterior.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-200 text-xs uppercase tracking-wider text-neutral-400">
                  <th className="px-6 py-3 font-medium">Caso</th>
                  <th className="px-6 py-3 font-medium">Nivel</th>
                  <th className="px-6 py-3 font-medium">Conceptos clave</th>
                  <th className="px-6 py-3 font-medium">API utilizada</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    n: '01', title: 'Monitor Divisas', level: '🟢 Básico',
                    concepts: 'Schedule, HTTP GET, If, Gmail',
                    api: 'dolarapi.com', color: '#16a34a',
                  },
                  {
                    n: '02', title: 'Newsletter Diario', level: '🟡 Intermedio',
                    concepts: 'Schedule, HTTP GET, Arrays JSON, Airtable List, Loop, Gmail',
                    api: 'zenquotes.io', color: '#0891b2',
                  },
                  {
                    n: '03', title: 'Registro de Tareas', level: '🟡 Intermedio',
                    concepts: 'Manual Trigger, HTTP GET, Sheets Append',
                    api: 'jsonplaceholder.typicode.com', color: '#d97706',
                  },
                  {
                    n: '04', title: 'Webhook Enriquecido', level: '🔴 Avanzado',
                    concepts: 'Webhook POST, URL dinámica, Gmail',
                    api: 'api.genderize.io', color: '#dc2626',
                  },
                ].map((row, i, arr) => (
                  <tr
                    key={row.n}
                    className={i < arr.length - 1 ? 'border-b border-neutral-100' : ''}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="inline-block h-2 w-2 rounded-full flex-shrink-0"
                          style={{ background: row.color }}
                        />
                        <span className="font-medium text-neutral-900">{row.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-neutral-600">{row.level}</td>
                    <td className="px-6 py-4 font-mono text-xs text-neutral-700">{row.concepts}</td>
                    <td className="px-6 py-4 font-mono text-xs text-neutral-500">{row.api}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <N8nLogo className="h-6 w-6" />
            <div>
              <p className="text-sm font-semibold text-neutral-900">n8n · Fundamentos</p>
              <p className="text-xs text-neutral-500">Casos prácticos de automatización</p>
            </div>
          </div>
          <p className="text-xs text-neutral-400">
            Construido con n8n workflows · © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
