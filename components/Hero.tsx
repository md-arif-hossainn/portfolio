import Image from 'next/image';
import { ArrowRight, Download } from 'lucide-react';
import { siteConfig, stats } from '@/lib/data';
import PhoneStack from './PhoneStack';

const socials = [
  { label: 'GitHub ↗', href: siteConfig.github, external: true },
  { label: 'LinkedIn ↗', href: siteConfig.linkedin, external: true },
  { label: siteConfig.email, href: `mailto:${siteConfig.email}`, external: false },
];

export default function Hero() {
  return (
    <>
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="bg-spot relative pb-16 pt-32 sm:pt-36"
      >
        {/* Soft color glows — the only "background" the page has. */}
        <div aria-hidden className="bg-glow-a pointer-events-none absolute -right-20 -top-28 h-[640px] w-[640px] rounded-full blur-[90px]" />
        <div aria-hidden className="bg-glow-b pointer-events-none absolute -bottom-56 -left-40 h-[560px] w-[560px] rounded-full blur-[100px]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-canvas" />

        <div className="section-shell relative flex flex-wrap items-center gap-12">
          <div className="flex min-w-0 flex-1 basis-[500px] flex-col gap-7">
            <div className="glass-panel flex items-center gap-3 self-start rounded-full py-1.5 pl-1.5 pr-4">
              <Image
                src="/profile.jpg"
                alt="Portrait of Md Arif Hossain"
                width={44}
                height={44}
                priority
                className="h-11 w-11 rounded-full border-2 border-accent object-cover object-[50%_25%]"
              />
              <div className="flex flex-col leading-snug">
                <span className="text-[0.9375rem] font-semibold">Hi, I&apos;m Arif</span>
                <span className="flex items-center gap-2 text-[0.8125rem] text-ink-muted">
                  <span aria-hidden className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_0_4px_rgba(34,197,94,0.2)]" />
                  {siteConfig.availability}
                </span>
              </div>
            </div>

            <h1
              id="hero-heading"
              className="text-balance font-display text-[clamp(2.625rem,6.2vw,4.875rem)] font-semibold leading-none tracking-[-0.038em]"
            >
              I build mobile apps <span className="text-accent">people actually use.</span>
            </h1>

            <p className="max-w-[35rem] text-pretty text-lg leading-relaxed text-ink-muted sm:text-[1.1875rem]">
              {siteConfig.tagline}
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#work" className="btn-primary">
                See my apps
                <ArrowRight size={18} aria-hidden />
              </a>
              <a href="#cv" className="btn-glass">
                <Download size={18} aria-hidden />
                Download CV
              </a>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted" aria-label="Links">
              {socials.map(({ label, href, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="transition-colors hover:text-accent"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <PhoneStack />
        </div>
      </section>

      <section aria-label="At a glance" className="relative">
        <div className="section-shell">
          <dl className="card grid grid-cols-2 overflow-hidden lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col gap-1 px-6 py-6 sm:px-8 sm:py-7 ${
                  i % 2 === 1 ? 'border-l border-line' : ''
                } ${i >= 2 ? 'border-t border-line lg:border-t-0' : ''} ${
                  i === 2 ? 'lg:border-l' : ''
                }`}
              >
                <dt className="order-2 text-sm text-ink-muted">{stat.label}</dt>
                <dd className="order-1 font-display text-[2.25rem] font-semibold leading-tight tracking-[-0.025em] sm:text-[2.875rem]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
