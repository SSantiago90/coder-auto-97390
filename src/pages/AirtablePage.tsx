import { useEffect, useState } from 'react';
import { cases } from '../data/cases';
import Header from '../components/Header';
import CaseCard from '../components/CaseCard';
import CaseModal from '../components/CaseModal';
import SideNav from '../components/SideNav';
import TipsAndFooter from '../components/TipsAndFooter';
import type { CaseStudy } from '../data/cases';

export default function AirtablePage() {
  const [activeId, setActiveId] = useState<string>(cases[0].id);
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const sections = cases
      .map((c) => document.getElementById(`caso-${c.id}`))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.id.replace('caso-', '');
          setActiveId(id);
        }
      },
      {
        rootMargin: '-40% 0px -50% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (selected) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selected]);

  const handleJump = (id: string) => {
    const el = document.getElementById(`caso-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <Header />
      <SideNav cases={cases} activeId={activeId} onJump={handleJump} />
      <main>
        {cases.map((c, i) => (
          <CaseCard key={c.id} data={c} index={i} onOpen={() => setSelected(c)} />
        ))}
      </main>
      <TipsAndFooter />
      <CaseModal data={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
