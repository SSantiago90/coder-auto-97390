import { motion } from 'framer-motion';
import type { CaseStudy } from '../data/cases';
import {
  CaseIcon,
  ArrowRightIcon,
  TableIcon,
  LayoutIcon,
  BoltIcon,
} from './CaseIcon';

type Props = {
  data: CaseStudy;
  index: number;
  onOpen: () => void;
};

export default function CaseCard({ data, index, onOpen }: Props) {
  const isReversed = index % 2 === 1;

  return (
    <section
      id={`caso-${data.id}`}
      className="relative scroll-mt-24 px-6 py-16 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className={`grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16 ${
            isReversed ? 'md:[direction:rtl]' : ''
          }`}
        >
          {/* Visual / Header side */}
          <div className="md:col-span-5 md:[direction:ltr]">
            <div className="md:sticky md:top-28">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                onClick={onOpen}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-neutral-200 bg-white p-8 transition-colors hover:border-neutral-300"
                style={{ boxShadow: '0 1px 0 rgba(0,0,0,0.02), 0 8px 24px -12px rgba(0,0,0,0.06)' }}
              >
                {/* Accent blob */}
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: data.accent }}
                />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-3 py-1 text-xs font-medium text-neutral-600 backdrop-blur"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: data.accent }}
                      />
                      Caso {data.number}
                    </span>
                    <span className="font-mono text-xs text-neutral-400">
                      {data.category}
                    </span>
                  </div>

                  <div
                    className="mt-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white"
                    style={{ background: data.accent }}
                  >
                    <CaseIcon name={data.icon} className="h-7 w-7" />
                  </div>

                  <h3 className="mt-8 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
                    {data.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-neutral-500">
                    {data.subtitle}
                  </p>

                  <p className="mt-5 text-[15px] leading-relaxed text-neutral-600">
                    {data.description}
                  </p>

                  <div className="mt-8 flex items-center gap-2 text-sm font-medium text-neutral-900">
                    <span>Ver caso completo</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Content side */}
          <div className="md:col-span-7 md:[direction:ltr]">
            <div className="space-y-6">
              {/* Problem */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-2xl border border-neutral-200 bg-white p-6"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  <span className="inline-block h-1 w-6 rounded-full bg-neutral-300" />
                  El problema
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-700">
                  {data.problem}
                </p>
              </motion.div>

              {/* Solution - Tables */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-2xl border border-neutral-200 bg-white p-6"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  <TableIcon className="h-3.5 w-3.5" />
                  Estructura
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {data.tables.map((t) => (
                    <div
                      key={t.name}
                      className="rounded-xl border border-neutral-200 bg-neutral-50 p-4"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ background: data.accent }}
                        />
                        <span className="font-mono text-sm font-semibold text-neutral-900">
                          {t.name}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
                        {t.role}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-[15px] leading-relaxed text-neutral-700">
                  {data.solution}
                </p>
              </motion.div>

              {/* Interface & Automation grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="rounded-2xl border border-neutral-200 bg-white p-6"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    <LayoutIcon className="h-3.5 w-3.5" />
                    Interfaz
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                    {data.interfacePrompt}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="rounded-2xl border border-neutral-200 bg-white p-6"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    <BoltIcon className="h-3.5 w-3.5" />
                    Automatización
                  </div>
                  <p
                    className="mt-3 text-sm font-semibold"
                    style={{ color: data.accent }}
                  >
                    {data.automation.title}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {data.automation.steps.map((step, i) => (
                      <li
                        key={i}
                        className="flex gap-2 text-xs leading-relaxed text-neutral-600"
                      >
                        <span className="mt-1 inline-block h-1 w-1 flex-shrink-0 rounded-full bg-neutral-400" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Result */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="rounded-2xl p-6"
                style={{ background: data.accentSoft, border: `1px solid ${data.accent}33` }}
              >
                <div
                  className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: data.accent }}
                >
                  <span className="inline-block h-1 w-6 rounded-full" style={{ background: data.accent }} />
                  Resultado
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-800">
                  {data.result}
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
