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
              search={{ scrollTo: undefined }}
              className="group mt-10 inline-flex items-center gap-4 border-b border-bone/40 pb-2 text-xs uppercase tracking-[0.35em] text-bone transition hover:border-accent hover:text-accent"
            >
              Start a project
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <div className="grid gap-10 md:col-span-7 md:grid-cols-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-bone/50">Navigate</p>
              <ul className="mt-5 space-y-2 font-display text-xl">
                <li><Link to="/" className="hover:text-accent">Home</Link></li>
                <li><Link to="/about" className="hover:text-accent">Studio</Link></li>
                <li><Link to="/services" className="hover:text-accent">Services</Link></li>
                <li><Link to="/portfolio" search={{ category: undefined }} className="hover:text-accent">Portfolio</Link></li>
                <li><Link to="/why-us" className="hover:text-accent">Why Aalaya</Link></li>
                <li><Link to="/contact" search={{ scrollTo: undefined }} className="hover:text-accent">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-bone/50">Quick Links</p>
              <ul className="mt-5 space-y-2 font-display text-xl">
                <li><Link to="/terms" className="hover:text-accent">Terms & Conditions</Link></li>
                <li><Link to="/privacy" className="hover:text-accent">Privacy Policy</Link></li>
                <li><Link to="/faq" className="hover:text-accent">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-bone/50">Studio</p>
              <ul className="mt-5 space-y-2 text-sm text-bone/80">
                <li>Vishnu Apartment, A 101, LT Rd, Babhai Naka, Borivali West, Mumbai, Maharashtra 400092</li>
                <li>Mon — Sat · 10:00 — 19:00</li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-bone/50">Contact</p>
              <ul className="mt-5 space-y-2 text-sm text-bone/80">
                <li><a className="hover:text-accent" href="mailto:aalayainteriors@gmail.com">aalayainteriors@gmail.com</a></li>
                <li><a className="hover:text-accent" href="tel:+919920057794">+91 99200 57794</a></li>
                <li><a className="hover:text-accent" href="https://wa.me/918108746640">WhatsApp</a></li>
              </ul>
              <div className="mt-5 flex gap-4">
                <a href="https://www.instagram.com/aalayadesigns/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="https://www.facebook.com/people/Aalaya-Designs-Interiors/100063840044418/?rdid=EZRSv8qq0uYEF7sd&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F18u5FQkX1f%2F" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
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
