import { motion } from 'framer-motion';
import { AirtableMark, SparklesIcon } from './CaseIcon';

const tips = [
  {
    title: 'Define las tablas principales',
    desc: 'Antes de crear la base, identifica las entidades clave: clientes, tareas, transacciones o contenidos.',
  },
  {
    title: 'Separa entidades de operaciones',
    desc: 'Diferencia los registros principales (clientes, proyectos) de los operativos (acciones, tareas).',
  },
  {
    title: 'Usa campos vinculados',
    desc: 'Construye relaciones entre tablas con linked records para habilitar rollups y lookups.',
  },
  {
    title: 'Crea vistas específicas',
    desc: 'Diseña una vista por flujo: Kanban, calendario, cuadrícula o dashboard.',
  },
  {
    title: 'Automatiza lo repetitivo',
    desc: 'Recordatorios, alertas y notificaciones deben vivir en automatizaciones, no en tu cabeza.',
  },
  {
    title: 'Nombres consistentes',
    desc: 'Mantén una convención clara de nombres de campos para que el equipo los reconozca al instante.',
  },
];

const summary = [
  { caso: 'CRM de Emprendedor', objetivo: 'Gestionar leads y acciones', vista: 'Kanban por estado', auto: 'Email de bienvenida', color: '#ff8200' },
  { caso: 'Proyectos Freelance', objetivo: 'Tareas y entregables', vista: 'Cuadrícula por proyecto', auto: 'Recordatorio diario', color: '#8b3dff' },
  { caso: 'Content Planning', objetivo: 'Calendario editorial', vista: 'Calendario por fecha', auto: 'Notificación de programación', color: '#e83e8c' },
  { caso: 'Gestión Financiera', objetivo: 'Ingresos, gastos y presupuesto', vista: 'Dashboard financiero', auto: 'Alerta de sobrecosto', color: '#18bfff' },
];

export default function TipsAndFooter() {
  return (
    <>
      <section id="recomendaciones" className="relative px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-600">
              <SparklesIcon className="h-3.5 w-3.5" />
              Recomendaciones finales
            </div>
            <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-neutral-900 md:text-5xl">
              Buenas prácticas para Omni AI
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600">
              Antes de pedirle a Omni AI una nueva base, revisa estos seis
              principios. Marcan la diferencia entre un primer resultado útil y
              un resultado que se puede usar desde el primer día.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tips.map((tip, i) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="rounded-2xl border border-neutral-200 bg-white p-6"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-neutral-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px flex-1 bg-neutral-200" />
                </div>
                <h3 className="mt-3 text-base font-semibold text-neutral-900">
                  {tip.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {tip.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Summary table */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="mt-16 overflow-hidden rounded-2xl border border-neutral-200 bg-white"
          >
            <div className="border-b border-neutral-200 px-6 py-4">
              <h3 className="text-lg font-semibold tracking-tight text-neutral-900">
                Resumen de casos
              </h3>
              <p className="mt-1 text-sm text-neutral-500">
                Una vista panorámica de los cuatro sistemas y sus elementos clave.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-neutral-200 text-xs uppercase tracking-wider text-neutral-400">
                    <th className="px-6 py-3 font-medium">Caso</th>
                    <th className="px-6 py-3 font-medium">Objetivo</th>
                    <th className="px-6 py-3 font-medium">Vista</th>
                    <th className="px-6 py-3 font-medium">Automatización</th>
                  </tr>
                </thead>
                <tbody>
                  {summary.map((row, i) => (
                    <tr
                      key={row.caso}
                      className={
                        i < summary.length - 1
                          ? 'border-b border-neutral-100'
                          : ''
                      }
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="inline-block h-2 w-2 rounded-full"
                            style={{ background: row.color }}
                          />
                          <span className="font-medium text-neutral-900">
                            {row.caso}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-neutral-600">
                        {row.objetivo}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-neutral-700">
                        {row.vista}
                      </td>
                      <td className="px-6 py-4 text-neutral-600">
                        {row.auto}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <AirtableMark className="h-6 w-6" />
            <div>
              <p className="text-sm font-semibold text-neutral-900">
                Airtable · Omni AI
              </p>
              <p className="text-xs text-neutral-500">
                Guía práctica de casos de uso
              </p>
            </div>
          </div>
          <p className="text-xs text-neutral-400">
            Construido con prompts estructurados · © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </>
  );
}
