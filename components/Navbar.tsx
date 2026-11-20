'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks, siteConfig } from '@/lib/data';
import ThemeToggle from './ThemeToggle';

const sectionIds = navLinks.map((link) => link.href.slice(1));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the nav link for whichever section currently owns the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.25, 0.5, 1] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile sheet is open. Writing the property when
  // it is already correct would invalidate an in-flight smooth scroll, so only
  // touch it on a real change.
  useEffect(() => {
    const next = open ? 'hidden' : '';
    if (document.body.style.overflow !== next) {
      document.body.style.overflow = next;
    }
    return () => {
      if (document.body.style.overflow !== '') {
        document.body.style.overflow = '';
      }
    };
  }, [open]);

  // A native hash jump starts a smooth scroll, and the effect above then unlocks
  // the body mid-animation — which cancels it, so the tap appears to do nothing.
  // Unlock first, then scroll. Default `behavior` follows the CSS, so the
  // reduced-motion override still applies.
  const handleMobileNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();
    document.body.style.overflow = '';
    setOpen(false);
    target.scrollIntoView();
    history.replaceState(null, '', href);
  };

  return (
    <header
      className={`nav-glass fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'border-line' : 'border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="section-shell flex h-[4.5rem] items-center justify-between gap-4"
      >
        <a
          href="#hero"
          className="flex items-center gap-3 font-display text-lg font-bold tracking-[-0.01em] text-ink"
        >
          <span
            aria-hidden
            className="flex h-[2.375rem] w-[2.375rem] items-center justify-center rounded-xl bg-accent-solid text-[0.9375rem] font-bold text-accent-fg"
            style={{
              boxShadow:
                'inset 0 1px 0 rgba(255,255,255,0.45), 0 6px 16px var(--accent-shadow)',
            }}
          >
            MA
          </span>
          {siteConfig.name}
        </a>

        <div className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`block rounded-full px-3.5 py-2.5 text-[0.9375rem] transition-colors ${
                      isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <ThemeToggle className="mx-1.5" />

          <a
            href="#contact"
            className="hidden rounded-full bg-ink px-[1.125rem] py-2.5 text-[0.9375rem] font-semibold text-canvas transition-opacity hover:opacity-90 md:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="icon-btn md:hidden"
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="overflow-hidden border-t border-line md:hidden"
          >
            <ul className="section-shell flex flex-col py-2">
              {[...navLinks, { label: 'Contact', href: '#contact' }].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => handleMobileNavClick(event, link.href)}
                    className="block border-b border-line py-4 font-display text-xl font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="py-5">
                <a
                  href="#cv"
                  onClick={(event) => handleMobileNavClick(event, '#cv')}
                  className="btn-primary w-full"
                >
                  Download CV
                </a>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
