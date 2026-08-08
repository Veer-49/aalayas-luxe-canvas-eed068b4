import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "@/assets/aalaya-logo.png";
import { openConsultation } from "@/components/site/consultationStore";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Studio" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/why-us", label: "Why Aalaya" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();     

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10 transition-all duration-500 ${
          scrolled ? "glass rounded-full py-2 md:mx-6" : ""
        }`}
      >
        <Link to="/" className="group flex items-center">
          <img src={logo} alt="Aalaya Designs" className="h-10 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = location.pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`group relative px-4 py-2 text-xs uppercase tracking-[0.28em] transition ${
                  scrolled ? "text-ink hover:text-accent" : "text-bone hover:text-accent"
                }`}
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

        <button
          type="button"
          onClick={openConsultation}
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs uppercase tracking-[0.28em] text-cream transition hover:bg-accent hover:text-ink"
        >
          Get free consultation
          <span aria-hidden>→</span>
        </button>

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
            <button
              type="button"
              onClick={openConsultation}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs uppercase tracking-[0.28em] text-cream transition hover:bg-accent hover:text-ink"
            >
              Get free consultation
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
