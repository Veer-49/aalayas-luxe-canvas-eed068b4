import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Studio" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/why-us", label: "Why Aalayas" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10 transition-all duration-500 ${
          scrolled ? "glass rounded-full py-2 md:mx-6" : ""
        }`}
      >
        <Link to="/" className="group flex items-center gap-3">
          <span className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-ink/20">
            <span className="font-display text-lg text-ink transition-transform duration-500 group-hover:-translate-y-full">A</span>
            <span className="absolute font-display text-lg text-accent translate-y-full transition-transform duration-500 group-hover:translate-y-0">A</span>
          </span>
          <div className="leading-tight">
            <p className="font-display text-lg text-ink">Aalayas</p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Design Studio</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className="group relative px-4 py-2 text-xs uppercase tracking-[0.28em] text-ink/80 transition hover:text-ink"
              >
                <span>{l.label}</span>
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100 ${
                    active ? "scale-x-100" : ""
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <Link
          to="/contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs uppercase tracking-[0.28em] text-cream transition hover:bg-accent hover:text-ink"
        >
          Book a call
          <span aria-hidden>→</span>
        </Link>

        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label="Menu"
        >
          <span className={`h-px w-6 bg-ink transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-ink transition ${open ? "-translate-y-1 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="glass mx-6 mt-2 rounded-3xl p-6">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="block py-3 font-display text-2xl text-ink">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
