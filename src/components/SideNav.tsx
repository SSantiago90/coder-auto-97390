import { motion } from 'framer-motion';
import type { CaseStudy } from '../data/cases';

type Props = {
  cases: CaseStudy[];
  activeId: string;
  onJump: (id: string) => void;
};

export default function SideNav({ cases, activeId, onJump }: Props) {
  return (
    <motion.nav
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 lg:block"
      aria-label="Navegación entre casos"
    >
      <ul className="flex flex-col gap-3">
        {cases.map((c) => {
          const isActive = activeId === c.id;
          return (
            <li key={c.id}>
              <button
                onClick={() => onJump(c.id)}
                className="group flex items-center gap-3"
                aria-label={`Ir al caso ${c.title}`}
              >
                <span
                  className={`whitespace-nowrap rounded-full border border-neutral-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-neutral-600 backdrop-blur transition-all duration-300 ${
                    isActive
                      ? 'translate-x-0 opacity-100'
                      : 'translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}
                >
                  {c.title}
                </span>
                <span className="relative inline-flex h-3 w-3 items-center justify-center">
                  <motion.span
                    animate={{
                      scale: isActive ? 1 : 0.5,
                      opacity: isActive ? 1 : 0.4,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inline-block h-3 w-3 rounded-full"
                    style={{
                      background: isActive ? c.accent : '#a3a3a3',
                    }}
                  />
                  {isActive && (
                    <motion.span
                      layoutId="ring"
                      className="absolute inline-block h-5 w-5 rounded-full border-2"
                      style={{ borderColor: c.accent }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}
