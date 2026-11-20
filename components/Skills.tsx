import { skillGroups } from '@/lib/data';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="pb-24 sm:pb-28">
      <div className="section-shell flex flex-col gap-9">
        <Reveal className="flex flex-col gap-3">
          <p className="eyebrow">Toolkit</p>
          <h2 id="skills-title" className="heading-2">
            From widget tree to API.
          </h2>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <Reveal as="li" key={group.title} delay={i * 0.05} className="h-full">
              <div className="card lift flex h-full flex-col gap-4 p-6">
                <h3 className="flex items-center gap-2.5 font-semibold">
                  <span
                    aria-hidden
                    className="h-3 w-3 rounded"
                    style={{ background: group.color, boxShadow: `0 0 14px ${group.color}` }}
                  />
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="chip rounded-[10px] px-3 py-1.5 text-sm">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
