import { siteConfig } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="section-shell flex flex-wrap justify-between gap-3 py-8 text-sm text-ink-subtle">
        <p>
          © {new Date().getFullYear()} {siteConfig.name} · Mobile Software Engineer
        </p>
        <p>Dhaka, Bangladesh → Europe</p>
      </div>
    </footer>
  );
}
