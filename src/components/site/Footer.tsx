import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden bg-ink text-bone">
      <div className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(60%_50%_at_20%_0%,color-mix(in_oklab,var(--gold)_25%,transparent),transparent_70%)]" />
      <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid gap-16 border-b border-white/10 py-24 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Let&apos;s begin</p>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-bone">
              Design your<br /><em className="text-accent not-italic">forever space.</em>
            </h2>
            <Link
              to="/contact"
              className="group mt-10 inline-flex items-center gap-4 border-b border-bone/40 pb-2 text-xs uppercase tracking-[0.35em] text-bone transition hover:border-accent hover:text-accent"
            >
              Start a project
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <div className="grid gap-10 md:col-span-7 md:grid-cols-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-bone/50">Navigate</p>
              <ul className="mt-5 space-y-2 font-display text-xl">
                <li><Link to="/about" className="hover:text-accent">Studio</Link></li>
                <li><Link to="/services" className="hover:text-accent">Services</Link></li>
                <li><Link to="/portfolio" className="hover:text-accent">Portfolio</Link></li>
                <li><Link to="/why-us" className="hover:text-accent">Why Aalayas</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-bone/50">Studio</p>
              <ul className="mt-5 space-y-2 text-sm text-bone/80">
                <li>27 Marble Row</li>
                <li>Design District</li>
                <li>Mumbai 400001</li>
                <li>Mon — Sat · 10:00 — 19:00</li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-bone/50">Contact</p>
              <ul className="mt-5 space-y-2 text-sm text-bone/80">
                <li><a className="hover:text-accent" href="mailto:studio@aalayas.design">studio@aalayas.design</a></li>
                <li><a className="hover:text-accent" href="tel:+912200000000">+91 22 0000 0000</a></li>
                <li><a className="hover:text-accent" href="#">Instagram</a></li>
                <li><a className="hover:text-accent" href="#">LinkedIn</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden py-10">
          <div className="flex whitespace-nowrap animate-marquee text-[clamp(4rem,14vw,14rem)] font-display leading-none text-bone/90">
            <span className="pr-16">Aalayas — Designing Spaces. Creating Experiences.</span>
            <span className="pr-16">Aalayas — Designing Spaces. Creating Experiences.</span>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-8 text-xs uppercase tracking-[0.3em] text-bone/50 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Aalayas Design Studio</p>
          <p>Crafted with intent, in India</p>
        </div>
      </div>
    </footer>
  );
}
