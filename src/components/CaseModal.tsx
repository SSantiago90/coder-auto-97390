import { AnimatePresence, motion } from 'framer-motion';
import type { CaseStudy } from '../data/cases';
import { CaseIcon, CloseIcon, TableIcon, LayoutIcon, BoltIcon } from './CaseIcon';

type Props = {
  data: CaseStudy | null;
  onClose: () => void;
};

export default function CaseModal({ data, onClose }: Props) {
  return (
    <AnimatePresence>
      {data && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-neutral-900/40 backdrop-blur-sm md:items-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-t-3xl border border-neutral-200 bg-white shadow-2xl md:rounded-3xl"
            style={{ maxHeight: '90vh' }}
          >
            {/* Accent bar */}
            <div className="h-1 w-full" style={{ background: data.accent }} />

            <button
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute right-5 top-5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
            >
              <CloseIcon className="h-4 w-4" />
            </button>

            <div className="max-h-[calc(90vh-4px)] overflow-y-auto p-8 md:p-10">
              <div className="flex items-center gap-3">
                <div
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl text-white"
                  style={{ background: data.accent }}
                >
                  <CaseIcon name={data.icon} className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-neutral-400">
                    Caso {data.number} · {data.category}
                  </div>
                  <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">
                    {data.title}
                  </h2>
                </div>
              </div>

              <p className="mt-5 text-[15px] leading-relaxed text-neutral-600">
                {data.description}
              </p>

              {/* Tables */}
              <div className="mt-8">
                <SectionHeader icon={<TableIcon className="h-4 w-4" />} label="Estructura relacional" />
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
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
              </div>

              {/* Base prompt */}
              <div className="mt-8">
                <SectionHeader label="Prompt Omni AI — Base" />
                <pre className="mt-3 max-h-72 overflow-auto rounded-2xl border border-neutral-200 bg-neutral-950 p-5 font-mono text-[12.5px] leading-relaxed text-neutral-100">
                  <code>{data.prompt}</code>
                </pre>
              </div>

              {/* Interface prompt */}
              <div className="mt-6">
                <SectionHeader icon={<LayoutIcon className="h-4 w-4" />} label="Prompt Omni AI — Interfaz" />
                <div className="mt-3 rounded-2xl border border-neutral-200 bg-white p-5 text-sm leading-relaxed text-neutral-700">
                  {data.interfacePrompt}
                </div>
              </div>

              {/* Automation */}
              <div className="mt-6">
                <SectionHeader icon={<BoltIcon className="h-4 w-4" />} label="Automatización recomendada" />
                <div
                  className="mt-3 rounded-2xl p-5"
                  style={{ background: data.accentSoft, border: `1px solid ${data.accent}33` }}
                >
                  <p className="text-sm font-semibold" style={{ color: data.accent }}>
                    {data.automation.title}
                  </p>
                  <ol className="mt-3 space-y-2">
                    {data.automation.steps.map((step, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-sm leading-relaxed text-neutral-700"
                      >
                        <span
                          className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                          style={{ background: data.accent }}
                        >
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Result */}
              <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Resultado
                </div>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                  {data.result}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SectionHeader({ icon, label }: { icon?: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
      {icon}
      {label}
    </div>
  );
}
