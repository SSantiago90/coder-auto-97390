import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { N8nCase } from '../../data/n8nCases';
import { NodeIconByType, ArrowIcon } from './NodeIcon';

type Props = {
  data: N8nCase;
  index: number;
};

const levelEmoji: Record<string, string> = {
  Básico: '🟢',
  Intermedio: '🟡',
  Avanzado: '🔴',
};

export default function N8nCaseCard({ data, index }: Props) {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  return (
    <motion.section
      id={`n8n-${data.id}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-neutral-200 bg-white"
      style={{ boxShadow: '0 1px 0 rgba(0,0,0,0.02), 0 8px 32px -12px rgba(0,0,0,0.06)' }}
    >
      {/* Top accent bar */}
      <div className="h-1 w-full" style={{ background: data.accent }} />

      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-neutral-400">Caso {data.number}</span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                style={{ background: data.levelBg, color: data.levelColor }}
              >
                {levelEmoji[data.level]} {data.level}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
              {data.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-neutral-500">{data.subtitle}</p>
          </div>
        </div>

        {/* Objective */}
        <p className="mt-5 text-[15px] leading-relaxed text-neutral-600">{data.objective}</p>

        {/* Concepts */}
        <div className="mt-5 flex flex-wrap gap-2">
          {data.concepts.map((c) => (
            <span
              key={c}
              className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 font-mono text-xs text-neutral-700"
            >
              {c}
            </span>
          ))}
        </div>

        {/* Architecture flow */}
        <div className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Arquitectura del flujo
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {data.architecture.map((node, i) => (
              <div key={node} className="flex items-center gap-2">
                <span
                  className="rounded-xl border px-3 py-1.5 text-sm font-medium text-neutral-800"
                  style={{ borderColor: `${data.accent}55`, background: data.accentSoft }}
                >
                  {node}
                </span>
                {i < data.architecture.length - 1 && (
                  <ArrowIcon className="h-4 w-4 flex-shrink-0 text-neutral-400" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Recursos necesarios
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-2">
            {data.resources.map((r) => (
              <div
                key={r.label}
                className="flex flex-col gap-0.5 rounded-xl border border-neutral-200 bg-neutral-50 p-3"
              >
                <span className="text-xs text-neutral-400">{r.label}</span>
                {r.isCode ? (
                  <code className="font-mono text-xs text-neutral-900 break-all">{r.value}</code>
                ) : (
                  <span className="text-sm text-neutral-800">{r.value}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Paso a paso
          </p>
          <div className="mt-3 space-y-2">
            {data.steps.map((step, i) => {
              const isOpen = expandedStep === i;
              return (
                <div key={i} className="overflow-hidden rounded-2xl border border-neutral-200">
                  <button
                    onClick={() => setExpandedStep(isOpen ? null : i)}
                    className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-neutral-50"
                  >
                    {/* Step number + icon */}
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl text-white"
                        style={{ background: data.accent }}
                      >
                        <span className="font-mono text-xs font-bold">{i + 1}</span>
                      </div>
                      <div className="flex-shrink-0">
                        <NodeIconByType type={step.nodeType} className="h-5 w-5 text-neutral-500" />
                      </div>
                      <span className="truncate text-sm font-semibold text-neutral-900">
                        {step.node}
                      </span>
                    </div>
                    <svg
                      className={`ml-auto h-4 w-4 flex-shrink-0 text-neutral-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
                    >
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                      >
                        <div className="border-t border-neutral-200 px-4 pb-4 pt-4">
                          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                            {step.details.map((d, di) => (
                              <div key={di} className="rounded-xl bg-neutral-50 p-3">
                                <p className="text-xs text-neutral-400">{d.label}</p>
                                {d.isCode ? (
                                  <code className="mt-0.5 block font-mono text-xs leading-relaxed text-neutral-900 break-all">
                                    {d.value}
                                  </code>
                                ) : (
                                  <p className="mt-0.5 text-sm text-neutral-800">{d.value}</p>
                                )}
                              </div>
                            ))}
                          </div>
                          {step.note && (
                            <div
                              className="mt-3 flex gap-2 rounded-xl p-3 text-sm leading-relaxed"
                              style={{ background: data.accentSoft, border: `1px solid ${data.accent}33` }}
                            >
                              <span className="mt-0.5 flex-shrink-0 text-base">💡</span>
                              <span className="text-neutral-700">{step.note}</span>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
