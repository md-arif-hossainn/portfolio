import { featuredProjects, projects, type FeaturedProject, type Project } from '@/lib/data';
import Reveal from './Reveal';

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="pb-10 pt-28 sm:pt-32">
      <div className="section-shell flex flex-col gap-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title" className="heading-2 lg:text-[3.375rem]">
              Apps in real hands, on both stores.
            </h2>
          </div>
          <p className="max-w-sm text-ink-muted">
            Every project below is live on Google Play and the App Store. Tap through and try them.
          </p>
        </Reveal>

        <div className="grid gap-[1.375rem] lg:grid-cols-2">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.name} delay={i * 0.06} className="h-full">
              <FeaturedCard project={project} />
            </Reveal>
          ))}
        </div>

        <ul className="grid gap-[1.375rem] sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.name} delay={i * 0.05} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function StoreLinks({ name, links, compact = false }: { name: string; links: Project['links']; compact?: boolean }) {
  return (
    <div className="mt-auto flex flex-wrap gap-2.5">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name}: ${link.label} (opens in a new tab)`}
          className={`btn-store ${compact ? 'px-3.5 text-[0.8125rem]' : ''}`}
        >
          {link.label} ↗
        </a>
      ))}
    </div>
  );
}

function FeaturedCard({ project }: { project: FeaturedProject }) {
  return (
    <article className="card lift flex h-full flex-col overflow-hidden rounded-[1.875rem]">
      <div
        className="relative flex h-60 items-end justify-between gap-4 overflow-hidden p-7"
        style={{ background: project.banner }}
      >
        <div aria-hidden className="absolute -bottom-36 -left-20 h-[340px] w-[340px] rounded-full bg-white/[0.14] blur-[55px]" />
        <span className="absolute right-[22px] top-[22px] rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
          {project.badge}
        </span>
        <div className="relative flex flex-col gap-1.5">
          <h3 className="font-display text-[2.375rem] font-bold leading-none tracking-[-0.02em] text-white sm:text-[2.625rem]">
            {project.name}
          </h3>
          <p className="text-[0.9375rem]" style={{ color: project.taglineColor }}>
            {project.tagline}
          </p>
        </div>
        <div
          aria-hidden
          className={`relative flex h-[92px] w-[92px] flex-none items-center justify-center rounded-[26px] ${
            project.iconGlyph === 'mic' ? 'rotate-6' : '-rotate-6'
          }`}
          style={{
            background: project.icon,
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.55), inset 0 -12px 22px rgba(0,0,0,0.2), 0 20px 34px rgba(0,0,0,0.35)',
          }}
        >
          {project.iconGlyph === 'mic' ? (
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
          ) : (
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="8" />
              <path d="M12 7v5l3 2" />
            </svg>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-[1.125rem] p-7">
        <p className="text-ink-soft">{project.description}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Tech used">
          {project.tech.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
        <StoreLinks name={project.name} links={project.links} />
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card lift flex h-full flex-col gap-4 p-6">
      <div className="flex items-center justify-between gap-3">
        <span
          aria-hidden
          className="flex h-14 w-14 items-center justify-center rounded-[17px] font-display text-[1.1875rem] font-bold text-white"
          style={{
            background: project.tile,
            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.5), inset 0 -8px 16px rgba(0,0,0,0.18), 0 10px 22px ${project.tileShadow}`,
          }}
        >
          {project.mark}
        </span>
        <span className="whitespace-nowrap rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
          {project.badge}
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="font-display text-[1.3125rem] font-semibold leading-tight">{project.name}</h3>
        <p className="text-[0.9375rem] text-ink-muted">{project.description}</p>
      </div>
      <p className="text-[0.8125rem] text-ink-subtle">{project.tech}</p>
      <StoreLinks name={project.name} links={project.links} compact />
    </article>
  );
}
