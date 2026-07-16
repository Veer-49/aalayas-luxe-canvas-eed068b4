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
        <div className="border-t border-ink/15">
          {serviceCategories.map((category, i) => {
            const isOpen = open === category.title;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="border-b border-ink/15"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : category.title)}
                  className="group grid w-full grid-cols-[1fr_auto] items-center gap-6 py-8 text-left transition hover:pl-4 md:py-10"
                >
                  <span className="font-display text-2xl text-ink md:text-4xl">{category.title}</span>
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/25 text-lg transition ${isOpen ? "rotate-45 bg-ink text-cream" : "group-hover:bg-ink group-hover:text-cream"}`}>+</span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="max-w-2xl pb-10 pl-4 md:pl-16">
                    <ul className="space-y-3">
                      {category.services.map((service) => (
                        <li key={service} className="flex items-center gap-3 text-lg text-muted-foreground">
                          <span className="h-1 w-1 rounded-full bg-accent" />
                          {service}
                        </li>
                      ))}
                    </ul>
                  </div>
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
