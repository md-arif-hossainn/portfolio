import { education, volunteering } from '@/lib/data';
import Reveal from './Reveal';

const items = [
  { label: `Education · ${education.period}`, title: education.title, detail: `${education.org} · ${education.detail}` },
  { label: `Volunteering · ${volunteering.period}`, title: volunteering.title, detail: volunteering.detail },
];

export default function Education() {
  return (
    <section id="education" aria-label="Education and volunteering" className="pb-24 sm:pb-28">
      <ul className="section-shell grid gap-4 md:grid-cols-2">
        {items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 0.06} className="h-full">
            <div className="card flex h-full flex-col gap-2 p-7">
              <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                {item.label}
              </p>
              <h3 className="font-display text-[1.375rem] font-semibold leading-snug">{item.title}</h3>
              <p className="text-ink-soft">{item.detail}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
