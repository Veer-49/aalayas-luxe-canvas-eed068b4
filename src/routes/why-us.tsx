import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";

export const Route = createFileRoute("/why-us")({
  head: () => ({
    meta: [
      { title: "Why Aalayas — A Different Standard of Interior" },
      { name: "description", content: "Eight pillars that shape every Aalayas project — from principal-led design and vetted material sourcing to transparent costings, programme discipline and a two-year care programme." },
      { property: "og:title", content: "Why Aalayas" },
      { property: "og:description", content: "The pillars our clients trust with their most personal spaces." },
    ],
  }),
  component: WhyUsPage,
});

type Pillar = {
  kicker: string;
  title: string;
  lede: string;
  body: string;
  proof: string;
};

const pillars: Pillar[] = [
  {
    kicker: "Authorship",
    title: "Principal-led, always.",
    lede: "Every project is drawn by a principal — never delegated to a junior sketch.",
    body: "Our founders sit in every client meeting, sign every drawing set, and walk every site. You are not handed to a rotating team; you are held by the people whose names are on the door.",
    proof: "100% of projects reviewed personally by a principal at each milestone.",
  },
  {
    kicker: "Restraint",
    title: "A design language, not a trend.",
    lede: "We work in a considered, timeless vocabulary — light, proportion, material, silence.",
    body: "Trends age poorly in the rooms you live in. We design interiors that feel inevitable a decade from now: quiet architecture, generous negative space, and a palette drawn from stone, plaster, oak and linen.",
    proof: "Portfolio drawn from residences we still return to service — some over 12 years old.",
  },
  {
    kicker: "Provenance",
    title: "Materials with a paper trail.",
    lede: "Every stone, veneer, textile and fitting is specified from a vetted source.",
    body: "We travel to the quarries in Rajasthan and Carrara, the mills in Kerala, the ateliers in Jaipur and Milan. Nothing is substituted on site. If a slab is promised, that slab is delivered.",
    proof: "Sample dossier and origin certificate issued with every specification.",
  },
  {
    kicker: "Programme",
    title: "On time, on the day promised.",
    lede: "A programme-first practice with weekly reporting and site-critical path tracking.",
    body: "Design is only half the discipline. We run every project against a Gantt built in week one, with cladding, joinery and MEP sequenced to the day. You receive a Friday report — always.",
    proof: "0% missed handovers across residential deliveries in 2024.",
  },
  {
    kicker: "Transparency",
    title: "Costed to the line item.",
    lede: "No lump sums, no hidden margins, no last-minute substitutions.",
    body: "Our BOQs are itemised down to the ironmongery. You see what each element costs, where it is sourced, and what our fee is against it. Variations are approved in writing before they enter the site.",
    proof: "Fixed-fee design engagement with open-book procurement.",
  },
  {
    kicker: "Visualisation",
    title: "See it before it is built.",
    lede: "Photoreal 3D walkthroughs of every room, at every material iteration.",
    body: "Renders are not marketing polish — they are decision tools. We iterate lighting, finish and furniture in the visualisation before a single wall is dry-lined, so the built room matches the promised one.",
    proof: "Unlimited render revisions within the design phase.",
  },
  {
    kicker: "Craft",
    title: "Bespoke, never off-the-shelf.",
    lede: "Every joinery run, light and hardware detail is drawn for the room it lives in.",
    body: "We do not shop catalogues. Wardrobes, vanities, beds, dining tables, wall panelling — all drawn in-house and fabricated by our long-standing workshop partners to a tolerance you can feel.",
    proof: "In-house detailing team; 40+ shop drawings per average residence.",
  },
  {
    kicker: "Aftercare",
    title: "A two-year care programme.",
    lede: "Handover is not the end of the relationship — it is the start of the warranty.",
    body: "Every completed project enters our care programme: scheduled inspections at 90 days, 6 months, one year and two years, with any snag, timber movement or hardware wear addressed at no cost.",
    proof: "Two-year care programme included as standard — not sold as an add-on.",
  },
];

function WhyUsPage() {
  const [active, setActive] = useState(0);
  const current = pillars[active];

  return (
    <div>
      {/* HERO */}
      <section className="mx-auto max-w-[1600px] px-6 pt-40 md:px-10 md:pt-56">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Why Aalayas</p>
            <h1 className="mt-8 font-display text-[clamp(3rem,9vw,9rem)] leading-[0.9] text-ink">
              <SplitWords text="A different" />
              <br />
              <em className="not-italic text-accent"><SplitWords text="standard." /></em>
            </h1>
          </div>
          <div className="md:col-span-5 md:pt-6">
            <Reveal delay={0.2}>
              <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                Eight pillars shape every Aalayas project. They are not marketing promises — they are the operating principles our studio is measured against, on every site, in every week.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PILLARS — editorial split */}
      <section className="mx-auto mt-32 max-w-[1600px] px-6 md:mt-48 md:px-10">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          {/* Sticky detail panel */}
          <div className="md:sticky md:top-32 md:col-span-5 md:h-fit">
            <div className="rounded-3xl border border-ink/10 bg-cream p-10 md:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-xs uppercase tracking-[0.4em] text-accent">
                    {String(active + 1).padStart(2, "0")} — {current.kicker}
                  </p>
                  <h2 className="mt-6 font-display text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.02] text-ink">
                    {current.title}
                  </h2>
                  <p className="mt-6 text-lg leading-relaxed text-ink/80">{current.lede}</p>
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{current.body}</p>
                  <div className="mt-8 border-t border-ink/10 pt-6">
                    <p className="text-[11px] uppercase tracking-[0.35em] text-muted-foreground">In practice</p>
                    <p className="mt-3 font-display text-lg text-ink">{current.proof}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Index list */}
          <ul className="md:col-span-7">
            {pillars.map((p, i) => {
              const isActive = i === active;
              return (
                <li key={p.title}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="group block w-full border-b border-ink/10 py-8 text-left transition-colors md:py-10"
                  >
                    <div className="flex items-baseline gap-6 md:gap-10">
                      <span
                        className={`font-display text-2xl transition-colors ${
                          isActive ? "text-accent" : "text-ink/30"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="flex-1">
                        <p className="text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
                          {p.kicker}
                        </p>
                        <h3
                          className={`mt-2 font-display text-[clamp(1.6rem,3vw,2.75rem)] leading-[1.05] transition-colors ${
                            isActive ? "text-ink" : "text-ink/60 group-hover:text-ink"
                          }`}
                        >
                          {p.title}
                        </h3>
                      </div>
                      <motion.span
                        animate={{ x: isActive ? 0 : -8, opacity: isActive ? 1 : 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="hidden font-display text-2xl text-accent md:block"
                      >
                        →
                      </motion.span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto mt-40 grid max-w-[1600px] gap-16 px-6 pb-40 md:grid-cols-4 md:px-10">
        {[
          { n: 26, s: "+", l: "Design awards" },
          { n: 4, s: ".9/5", l: "Client satisfaction" },
          { n: 12, s: "yr", l: "Median team tenure" },
          { n: 0, s: "%", l: "Missed handovers, 2024" },
        ].map((it, i) => (
          <Reveal key={it.l} delay={i * 0.08}>
            <p className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-none text-ink">
              <Counter to={it.n} suffix={it.s} />
            </p>
            <div className="mt-4 h-px w-12 bg-accent" />
            <p className="mt-4 text-xs uppercase tracking-[0.35em] text-muted-foreground">{it.l}</p>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
