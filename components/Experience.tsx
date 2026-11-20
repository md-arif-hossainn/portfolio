import { experience } from '@/lib/data';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="pb-24 pt-10 sm:pb-28">
      <div className="section-shell flex flex-col gap-9">
        <Reveal className="flex flex-col gap-3">
          <p className="eyebrow">Experience</p>
          <h2 id="experience-title" className="heading-2">
            4+ years, three teams, one focus: mobile.
          </h2>
        </Reveal>

        <ol className="flex flex-col gap-3.5">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.company} delay={i * 0.06}>
              <article className="card lift flex flex-wrap gap-x-12 gap-y-3 px-6 py-7 sm:px-8">
                <div className="flex flex-none basis-60 flex-col gap-1.5">
                  <p className={`text-sm font-semibold ${job.current ? 'text-accent' : 'text-ink-muted'}`}>
                    {job.period}
                  </p>
                  <p className="text-[0.9375rem] text-ink-muted">
                    {job.company} · {job.location}
                  </p>
                </div>
                <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-3">
                  <h3 className="font-display text-2xl font-semibold leading-tight">{job.role}</h3>
                  <ul className="flex list-disc flex-col gap-1.5 pl-5 text-ink-soft marker:text-ink-subtle">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
