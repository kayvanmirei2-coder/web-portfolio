import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ id, eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl', className)}>
      {/* Uppercase + letter-spacing only for English (ltr:) so Persian letters keep joining. */}
      <p className="mb-4 flex items-center gap-3 text-sm font-medium text-gold ltr:uppercase ltr:tracking-[0.2em]">
        <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl font-semibold sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? <p className="mt-5 text-base text-muted sm:text-lg">{description}</p> : null}
    </div>
  );
}
