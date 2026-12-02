import { cn } from '@/lib/utils';

export const PROJECT_IDS = ['aurora', 'vertex', 'mono'] as const;
export type ProjectId = (typeof PROJECT_IDS)[number];

/** A thin rounded line used to suggest text in the mockups. */
function Bar({ className }: { className?: string }) {
  return <span className={cn('block h-1.5 rounded-full bg-white/15', className)} />;
}

function AuroraScreen() {
  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <Bar className="w-14 bg-gold/70" />
        <div className="flex gap-2">
          <Bar className="w-8" />
          <Bar className="w-8" />
          <Bar className="w-8" />
        </div>
      </div>
      <div className="grid flex-1 grid-cols-5 gap-4">
        <div className="col-span-3 flex flex-col justify-center gap-3">
          <Bar className="h-2.5 w-4/5 bg-ink/80" />
          <Bar className="h-2.5 w-3/5 bg-ink/80" />
          <Bar className="mt-1 w-2/5" />
          <span className="mt-2 block h-6 w-20 rounded-md bg-gold" />
        </div>
        <div className="col-span-2 flex items-center justify-center">
          <div className="relative aspect-square w-full max-w-[120px]">
            <span className="absolute inset-0 rounded-full border border-gold/50" />
            <span className="absolute inset-[18%] rounded-full bg-gold/20" />
            <span className="absolute inset-[38%] rounded-full bg-gold" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="rounded-md border border-white/10 bg-surface p-2">
            <span className="block aspect-[4/3] rounded-sm bg-white/5" />
            <Bar className="mt-2 w-3/4" />
            <Bar className="mt-1.5 w-1/3 bg-gold/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

const VERTEX_BARS = [38, 55, 46, 72, 60, 90];

function VertexScreen() {
  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <Bar className="w-12 bg-gold/70" />
        <div className="flex gap-2">
          <Bar className="w-8" />
          <Bar className="w-8" />
          <Bar className="w-8" />
        </div>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-4">
        <div className="flex flex-col justify-center gap-3">
          <Bar className="h-2.5 w-full bg-ink/80" />
          <Bar className="h-2.5 w-2/3 bg-ink/80" />
          <Bar className="mt-1 w-1/2" />
          <Bar className="w-2/5" />
          <span className="mt-2 block h-6 w-20 rounded-md border border-gold/60" />
        </div>
        <div className="flex items-end gap-2 rounded-md border border-white/10 bg-surface p-3">
          {VERTEX_BARS.map((height, index) => (
            <span
              key={height}
              style={{ height: `${height}%` }}
              className={cn('flex-1 rounded-sm', index === VERTEX_BARS.length - 1 ? 'bg-gold' : 'bg-white/15')}
            />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="rounded-md border border-white/10 bg-surface p-2.5">
            <Bar className="h-2 w-1/2 bg-gold/70" />
            <Bar className="mt-2 w-3/4" />
          </div>
        ))}
      </div>
    </div>
  );
}

function MonoScreen() {
  return (
    <div className="grid h-full grid-cols-5 gap-4 p-4">
      <div className="col-span-3 flex items-center justify-center rounded-md border border-white/10 bg-surface">
        <span className="font-[family-name:var(--font-inter)] text-7xl font-semibold text-gold sm:text-8xl">M</span>
      </div>
      <div className="col-span-2 flex flex-col gap-3">
        <div className="grid flex-1 grid-cols-2 gap-2">
          <span className="rounded-md bg-gold" />
          <span className="rounded-md bg-ink" />
          <span className="rounded-md border border-white/10 bg-surface" />
          <span className="rounded-md bg-muted/60" />
        </div>
        <div className="rounded-md border border-white/10 p-3">
          <span className="font-[family-name:var(--font-inter)] text-2xl font-semibold text-ink">Aa</span>
          <Bar className="mt-2 w-3/4" />
        </div>
      </div>
    </div>
  );
}

type ProjectMockupProps = {
  id: ProjectId;
  /** Accessible description of the mockup (used as alt text). */
  label: string;
  className?: string;
};

/** A browser-window mockup built from plain elements, so there are no image files to break. */
export function ProjectMockup({ id, label, className }: ProjectMockupProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn('overflow-hidden rounded-lg border border-white/10 bg-navy', className)}
    >
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-white/10 bg-surface px-3 py-2.5">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="ms-3 h-4 flex-1 rounded-sm bg-white/5" />
      </div>
      <div aria-hidden="true" className="aspect-[4/3]">
        {id === 'aurora' ? <AuroraScreen /> : id === 'vertex' ? <VertexScreen /> : <MonoScreen />}
      </div>
    </div>
  );
}
