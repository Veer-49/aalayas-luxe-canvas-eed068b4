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

const serviceCategories = [
  {
    title: "Residential Interiors",
    services: ["Apartments", "Villas", "Bedrooms", "Living Rooms", "Modular Kitchens"]
  },
  {
    title: "Commercial Interiors",
    services: ["Offices", "Corporate Spaces", "Co-working Spaces"]
  },
  {
    title: "Retail Interiors",
    services: ["Shops", "Showrooms", "Brand Experience Stores"]
  },
  {
    title: "Healthcare Interiors",
    services: ["Clinics", "Diagnostic Centres", "Hospitals", "MRI Facilities"]
  },
  {
    title: "Turnkey Execution",
    services: ["Civil Work", "Carpentry", "Electrical", "Plumbing", "False Ceiling", "Painting", "Custom Furniture"]
  }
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
        <Reveal className="mb-16 flex items-end justify-between gap-8 border-b border-ink/15 pb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Expertise</p>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] text-ink">
              Our design <em className="not-italic text-accent">spheres</em>
            </h2>
          </div>
          <p className="hidden max-w-sm text-sm text-muted-foreground md:block">
            Hover a slab to open it — each category expands with its full scope of work.
          </p>
        </Reveal>

        <div
          className="grid grid-cols-1 gap-4 md:h-[620px] md:grid-cols-5"
          style={{ perspective: "2000px" }}
        >
          {serviceCategories.map((category, i) => {
            const dark = i % 2 === 1;
            const num = String(i + 1).padStart(2, "0");
            const isHover = open === category.title;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onHoverStart={() => setOpen(category.title)}
                onHoverEnd={() => setOpen(null)}
                onClick={() => setOpen(isHover ? null : category.title)}
                animate={{ flex: isHover ? 1.8 : 1 }}
                className="group relative min-h-[280px] cursor-default md:min-h-0"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  className={`absolute inset-0 flex flex-col overflow-hidden border p-8 shadow-xl transition-all duration-700 ease-out md:p-10 ${
                    dark
                      ? "bg-ink border-accent/30 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]"
                      : "bg-white border-accent/20 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.25)]"
                  } group-hover:[transform:rotateY(-8deg)_translateZ(30px)]`}
                  style={{ transformOrigin: "left center" }}
                >
                  {/* subtle grain / gold wash on hover */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

                  <div className="relative mb-auto">
                    <span
                      className={`mb-2 block font-display text-lg italic ${
                        dark ? "text-accent" : "text-accent"
                      }`}
                    >
                      {num}
                    </span>
                    <h3
                      className={`font-display text-3xl leading-tight md:text-4xl ${
                        dark ? "text-bone" : "text-ink"
                      }`}
                    >
                      {category.title}
                    </h3>
                  </div>

                  <div className="relative mt-6 opacity-0 transition-opacity duration-500 delay-100 group-hover:opacity-100">
                    <ul className="space-y-2.5">
                      {category.services.map((service) => (
                        <li
                          key={service}
                          className={`flex items-center gap-3 text-sm font-light tracking-wide ${
                            dark ? "text-bone/70" : "text-ink/70"
                          }`}
                        >
                          <span className="h-1 w-1 rounded-full bg-accent" />
                          {service}
                        </li>
                      ))}
                    </ul>
                    <div
                      className={`mt-8 h-px w-full origin-left scale-x-0 bg-accent/40 transition-transform duration-700 group-hover:scale-x-100`}
                    />
                  </div>

                  <div className="relative mt-6 flex items-center justify-between">
                    <span
                      className={`text-[10px] uppercase tracking-[0.35em] ${
                        dark ? "text-bone/40" : "text-ink/40"
                      }`}
                    >
                      Discipline
                    </span>
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition group-hover:bg-accent group-hover:text-ink ${
                        dark ? "border-bone/30 text-bone" : "border-ink/25 text-ink"
                      }`}
                    >
                      ↗
                    </span>
                  </div>
                </div>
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
