import type { Project } from '@/lib/projects';

const PALETTES = [
  { from: '#2A0F08', via: '#5C1A0D', accent: '#FF6A42' },
  { from: '#131312', via: '#2F2A22', accent: '#E8B45A' },
  { from: '#0E1412', via: '#1E2C25', accent: '#9BB79A' },
  { from: '#1A0C12', via: '#3D1522', accent: '#E8798E' },
  { from: '#101318', via: '#1F2A38', accent: '#8FB4D9' },
  { from: '#1C150C', via: '#3B2A14', accent: '#D9A25B' },
  { from: '#17110B', via: '#33251A', accent: '#C9A36B' },
  { from: '#160F10', via: '#3A1B1C', accent: '#D46A5A' },
];

interface ProjectCoverProps {
  project: Project;
  variant?: 'card' | 'detail' | 'thumb';
  className?: string;
}

/**
 * A designed cover, not a screenshot. The repositories did not include product
 * screenshots, so the portfolio presents each project as an editorial plate
 * instead of inventing application UI.
 */
export default function ProjectCover({
  project,
  variant = 'card',
  className = '',
}: ProjectCoverProps) {
  const palette = PALETTES[(project.id - 1) % PALETTES.length];
  const number = String(project.id).padStart(2, '0');
  const compact = variant === 'thumb';

  return (
    <div
      className={`relative isolate h-full w-full overflow-hidden bg-[#121110] ${className}`}
      style={{
        backgroundImage: `radial-gradient(120% 110% at 8% 0%, ${palette.via} 0%, ${palette.from} 58%, #0D0C0B 100%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F3EEE5 1px, transparent 1px), linear-gradient(to bottom, #F3EEE5 1px, transparent 1px)',
          backgroundSize: compact ? '26px 26px' : '46px 46px',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -right-[18%] -top-[30%] h-[85%] w-[85%] rounded-full blur-[70px]"
        style={{ backgroundColor: palette.accent, opacity: 0.22 }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-black/70 to-transparent"
      />

      <span
        aria-hidden="true"
        className={`absolute right-3 top-1 font-display font-semibold leading-none tracking-[-0.08em] text-transparent ${
          compact ? 'text-[64px]' : 'text-[clamp(84px,15vw,168px)] md:text-[150px]'
        }`}
        style={{ WebkitTextStroke: `1px ${palette.accent}66` }}
      >
        {number}
      </span>

      <div className={`relative z-10 flex h-full flex-col justify-between ${compact ? 'p-3' : 'p-5 md:p-7'}`}>
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: palette.accent }}
          />
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/65">
            Project {number}
          </span>
        </div>

        <div>
          <p
            className="font-mono uppercase text-white/55"
            style={{ fontSize: compact ? 8 : 10, letterSpacing: '0.18em' }}
          >
            {project.type}
          </p>
          <h4
            className={`mt-1.5 font-display font-semibold leading-[0.95] tracking-[-0.045em] text-white ${
              compact ? 'text-lg' : 'text-[clamp(1.35rem,2.6vw,2.4rem)]'
            }`}
          >
            {project.title}
          </h4>
          {!compact && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 bg-black/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-white/70"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
          <div
            aria-hidden="true"
            className="mt-3 h-px w-16"
            style={{ backgroundColor: palette.accent }}
          />
        </div>
      </div>
    </div>
  );
}
