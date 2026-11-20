import { siteConfig } from '@/lib/data';
import ContactForm from './ContactForm';
import Reveal from './Reveal';

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pb-20">
      <div className="section-shell">
        <Reveal>
          <div className="card relative grid gap-12 overflow-hidden rounded-[2.375rem] p-8 sm:p-12 lg:grid-cols-[1.15fr_1fr] lg:p-[4.5rem]">
            <div aria-hidden className="bg-glow-a pointer-events-none absolute -right-36 -top-44 h-[520px] w-[520px] rounded-full blur-[70px]" />
            <div aria-hidden className="bg-glow-b pointer-events-none absolute -bottom-56 left-[30%] h-[460px] w-[460px] rounded-full blur-[80px]" />

            <div className="relative flex flex-col items-start gap-6">
              <p className="eyebrow">Contact</p>
              <h2
                id="contact-title"
                className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-none tracking-[-0.038em]"
              >
                Building a mobile team in Europe? Let&apos;s talk.
              </h2>
              <p className="max-w-[35rem] text-lg text-ink-muted">
                I reply within a day. Happy to do a video call at a time that works for your
                timezone.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={`mailto:${siteConfig.email}`} className="btn-primary min-h-14 text-[1.0625rem]">
                  {siteConfig.email}
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass min-h-14"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass min-h-14"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <div className="relative">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
