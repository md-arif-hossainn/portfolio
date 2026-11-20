import Image from 'next/image';
import { Download } from 'lucide-react';
import { about, relocation, siteConfig } from '@/lib/data';
import Reveal from './Reveal';

export default function Relocation() {
  return (
    <section id="europe" aria-labelledby="europe-title" className="py-24 sm:py-28">
      <div className="section-shell flex flex-wrap items-center gap-14">
        <Reveal className="relative min-w-0 max-w-[27.5rem] flex-1 basis-[340px]">
          <div aria-hidden className="absolute inset-[28px_-20px_-20px_28px] rounded-[2.125rem] border border-accent/35" />
          <div aria-hidden className="bg-glow-a absolute inset-x-[10%] -bottom-8 h-20 blur-[40px]" />
          <Image
            src="/profile.jpg"
            alt="Md Arif Hossain"
            width={880}
            height={1100}
            sizes="(max-width: 768px) 90vw, 440px"
            className="shadow-phone relative aspect-[4/5] w-full rounded-[2.125rem] object-cover object-[50%_25%]"
          />
          <div className="glass-panel absolute -left-4 bottom-9 flex items-center gap-2.5 rounded-[1.125rem] px-4 py-3 shadow-[var(--card-shadow)]">
            <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#22C55E] shadow-[0_0_0_5px_rgba(34,197,94,0.2)]" />
            <span className="text-sm font-semibold">Available · Europe</span>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="flex min-w-0 flex-1 basis-[520px] flex-col gap-[1.375rem]">
          <p className="eyebrow">About · Relocation</p>
          <h2 id="europe-title" className="heading-2">
            Based in Dhaka. Ready to move to Germany and across Europe.
          </h2>
          <p className="text-[1.0625rem] text-ink-soft">{about}</p>

          <ul className="flex flex-wrap gap-2.5" aria-label="Relocation details">
            {relocation.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm"
                style={{ boxShadow: 'var(--card-hi)' }}
              >
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>

          <div id="cv" className="mt-1.5 grid gap-3.5 sm:grid-cols-2">
            <a
              href={siteConfig.cvEuropePath}
              download
              className="lift flex flex-col gap-1.5 rounded-[1.375rem] bg-accent-solid px-[1.375rem] py-5 text-accent-fg"
              style={{
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.4), 0 14px 30px var(--accent-shadow)',
              }}
            >
              <span className="flex items-center justify-between text-[1.0625rem] font-bold">
                CV · Europe
                <Download size={20} aria-hidden />
              </span>
              <span className="text-sm opacity-80">Europe-ready, with relocation details · PDF</span>
            </a>
            <a
              href={siteConfig.cvPath}
              download
              className="card lift flex flex-col gap-1.5 rounded-[1.375rem] border-line-strong px-[1.375rem] py-5"
            >
              <span className="flex items-center justify-between text-[1.0625rem] font-bold">
                CV · Standard
                <Download size={20} aria-hidden />
              </span>
              <span className="text-sm text-ink-muted">General format for any role · PDF</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
