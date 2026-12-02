'use client';

import { ArrowRight, Check, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useLanguage } from '@/lib/language';
import { buttonStyles } from './ui/button-styles';
import { PROJECT_IDS, ProjectMockup } from './ProjectMockup';

type ProjectModalProps = {
  /** Index of the open project, or null when closed. */
  index: number | null;
  onClose: () => void;
};

/**
 * Uses the native <dialog> element: the browser provides the focus trap,
 * Escape-to-close and focus restoration for free.
 */
export function ProjectModal({ index, onClose }: ProjectModalProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const project = index === null ? null : t.projects.items[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();

    if (index === null) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [index]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop targets the <dialog> itself.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto max-h-[90vh] w-[min(94vw,760px)] overflow-y-auto rounded-lg border border-white/10 bg-surface p-0 text-ink backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      {project && index !== null ? (
        <div className="p-5 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-gold">{project.category}</p>
              <h3 id="project-modal-title" className="mt-1 font-[family-name:var(--font-inter)] text-3xl font-semibold ltr:tracking-wide">
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={t.projects.modal.close}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 text-muted transition-colors hover:border-gold/50 hover:text-gold"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <ProjectMockup id={PROJECT_IDS[index]} label={project.alt} />

          <p className="mt-6 text-muted">{project.description}</p>

          <h4 className="mt-8 text-sm font-semibold text-ink">{t.projects.modal.deliverables}</h4>
          <ul className="mt-3 space-y-2">
            {project.deliverables.map((item) => (
              <li key={item} className="flex items-center gap-3 text-muted">
                <Check className="size-4 shrink-0 text-gold" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted/80">{t.projects.modal.fictional}</p>
            <a
              href="#contact"
              onClick={() => dialogRef.current?.close()}
              className={buttonStyles('primary', 'sm')}
            >
              {t.projects.modal.cta}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
