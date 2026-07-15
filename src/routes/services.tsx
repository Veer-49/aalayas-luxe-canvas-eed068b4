import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { motion } from "framer-motion";
import { useState } from "react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Aalayas Design Studio" },
      { name: "description", content: "Residential, commercial, hospitality, workplace, turnkey and renovation — the full range of Aalayas services." },
      { property: "og:title", content: "Services — Aalayas" },
      { property: "og:description", content: "From concept to keys — every discipline under one signature." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { n: "01", t: "Residential Interior", d: "Homes composed room by room around how you actually live." },
  { n: "02", t: "Commercial Interior", d: "Retail and workplace shaped for brand, revenue and behaviour." },
  { n: "03", t: "Office Design", d: "Focused, humane workplaces from 2,000 to 100,000 sqft." },
  { n: "04", t: "Villa Design", d: "Grounds-up villas — architecture, interiors, landscape as one." },
  { n: "05", t: "Apartment Design", d: "High-rise living optimised for light, storage and stillness." },
  { n: "06", t: "Luxury Bedroom", d: "Suite planning, joinery, drapery and lighting choreography." },
  { n: "07", t: "Living Room", d: "The room your home orbits — set-piece composition and comfort." },
  { n: "08", t: "Kitchen Design", d: "Ergonomic, quiet-luxury kitchens engineered for daily ritual." },
  { n: "09", t: "False Ceiling", d: "Ceilings as a design surface — coves, reveals, integrated light." },
  { n: "10", t: "Furniture Design", d: "Bespoke pieces built with named workshops across India." },
  { n: "11", t: "Lighting Design", d: "Layered ambient, task and accent light with dimming scenes." },
  { n: "12", t: "Space Planning", d: "Programming, flow and adjacency studies before a wall moves." },
  { n: "13", t: "Turnkey Projects", d: "Single contract, single point of contact — concept to handover." },
  { n: "14", t: "Renovation", d: "Sensitive updates to existing homes without losing their soul." },
  { n: "15", t: "3D Visualisation", d: "Photoreal walkthroughs and material studies before we build." },
];

function ServicesPage() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div>
      <section className="mx-auto max-w-[1600px] px-6 pt-40 md:px-10 md:pt-56">
        <p className="text-xs uppercase tracking-[0.4em] text-accent">Services</p>
        <h1 className="mt-8 max-w-[16ch] font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92] text-ink">
          <SplitWords text="Every discipline," />
          <br />
          <em className="not-italic text-accent"><SplitWords text="one signature." /></em>
        </h1>
        <p className="mt-10 max-w-2xl text-lg text-muted-foreground">
          A single studio for interiors, architecture and turnkey delivery — so
          the intent survives from mood board to move-in day.
        </p>
      </section>

      <section className="mx-auto mt-24 max-w-[1600px] px-6 pb-32 md:px-10 md:pb-48">
        <div className="border-t border-ink/15">
          {services.map((s, i) => {
            const isOpen = open === s.n;
            return (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 8) * 0.03 }}
                className="border-b border-ink/15"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : s.n)}
                  className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-6 py-8 text-left transition hover:pl-4 md:py-10"
                >
                  <span className="w-10 text-xs uppercase tracking-[0.3em] text-accent">{s.n}</span>
                  <span className="font-display text-3xl text-ink md:text-5xl">{s.t}</span>
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/25 text-lg transition ${isOpen ? "rotate-45 bg-ink text-cream" : "group-hover:bg-ink group-hover:text-cream"}`}>+</span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-10 pl-16 text-lg text-muted-foreground">{s.d}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <Reveal className="mt-24 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-lg font-display text-2xl text-ink md:text-3xl">
            Have a brief in mind? Let&apos;s see if we&apos;re the right studio for it.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-xs uppercase tracking-[0.3em] text-cream hover:bg-accent hover:text-ink transition">
            Book a consultation →
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
