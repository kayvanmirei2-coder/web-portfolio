'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '@/lib/language';
import { PROJECT_IDS, ProjectMockup } from './ProjectMockup';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

export function Projects() {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="projects-title"
            eyebrow={t.projects.eyebrow}
            title={t.projects.title}
            description={t.projects.description}
          />
        </Reveal>

        <ul className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {t.projects.items.map((project, index) => (
            <li key={project.title}>
              <Reveal delay={index * 0.1} className="h-full">
                <article className="group flex h-full flex-col rounded-lg border border-white/10 bg-surface/50 p-4 transition-colors duration-300 hover:border-gold/40">
                  <div className="transition-transform duration-500 group-hover:-translate-y-1">
                    <ProjectMockup id={PROJECT_IDS[index]} label={project.alt} />
                  </div>
                  <div className="flex flex-1 flex-col px-2 pb-2 pt-6">
                    <p className="text-sm text-gold">{project.category}</p>
                    <h3 className="mt-2 font-[family-name:var(--font-inter)] text-2xl font-semibold ltr:tracking-wide">
                      {project.title}
                    </h3>
                    <p className="mt-3 flex-1 text-muted">{project.description}</p>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      aria-haspopup="dialog"
                      aria-label={`${t.projects.viewProject}: ${project.title}`}
                      className="mt-6 inline-flex items-center gap-2 self-start text-sm font-medium text-ink transition-colors hover:text-gold"
                    >
                      {t.projects.viewProject}
                      <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-sm text-muted/80">{t.projects.conceptNote}</p>
      </div>

      <ProjectModal index={selectedIndex} onClose={() => setSelectedIndex(null)} />
    </section>
  );
}
