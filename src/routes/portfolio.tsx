import { createFileRoute } from "@tanstack/react-router";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { motion } from "framer-motion";
import { useState } from "react";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import p5 from "@/assets/project-5.jpg";
import p6 from "@/assets/project-6.jpg";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Aalayas Selected Works" },
      { name: "description", content: "Selected residential, hospitality, workplace and villa projects from Aalayas Design Studio." },
      { property: "og:title", content: "Portfolio — Aalayas" },
      { property: "og:description", content: "A curated archive of Aalayas interiors, architecture and turnkey deliveries." },
    ],
  }),
  component: PortfolioPage,
});

type Cat = "All" | "Residential" | "Villa" | "Kitchen" | "Bedroom" | "Hotel" | "Restaurant" | "Office";
const categories: Cat[] = ["All", "Residential", "Villa", "Kitchen", "Bedroom", "Hotel", "Restaurant", "Office"];

const works = [
  { img: p1, title: "Villa Auran", cat: "Villa", loc: "Alibaug", year: "2024" },
  { img: p2, title: "Ivory Kitchen", cat: "Kitchen", loc: "Mumbai", year: "2024" },
  { img: p3, title: "Maison Noir", cat: "Hotel", loc: "Udaipur", year: "2023" },
  { img: p4, title: "The Sky Suite", cat: "Bedroom", loc: "Mumbai", year: "2024" },
  { img: p5, title: "Chanterelle", cat: "Restaurant", loc: "New Delhi", year: "2023" },
  { img: p6, title: "Atlas Headquarters", cat: "Office", loc: "Bengaluru", year: "2025" },
  { img: p1, title: "Sea Rose Apartment", cat: "Residential", loc: "Mumbai", year: "2022" },
  { img: p4, title: "Alcove Residence", cat: "Residential", loc: "Pune", year: "2023" },
] as const;

function PortfolioPage() {
  const [active, setActive] = useState<Cat>("All");
  const list = works.filter((w) => active === "All" || w.cat === active);
  return (
    <div>
      <section className="mx-auto max-w-[1600px] px-6 pt-40 md:px-10 md:pt-56">
        <p className="text-xs uppercase tracking-[0.4em] text-accent">Selected Works</p>
        <h1 className="mt-8 max-w-[18ch] font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92] text-ink">
          <SplitWords text="An archive" /> <em className="not-italic text-accent"><SplitWords text="of rooms." /></em>
        </h1>

        <div className="mt-16 flex flex-wrap items-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.28em] transition ${
                active === c
                  ? "border-ink bg-ink text-cream"
                  : "border-ink/20 text-ink hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-[1600px] px-6 pb-40 md:px-10">
        <div className="grid gap-6 md:grid-cols-12">
          {list.map((w, i) => {
            const span = i % 5 === 0 ? "md:col-span-8" : i % 5 === 1 ? "md:col-span-4" : i % 5 === 2 ? "md:col-span-4" : i % 5 === 3 ? "md:col-span-4" : "md:col-span-4";
            return (
              <motion.article
                key={w.title + i}
                layout
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden rounded-3xl bg-muted ${span}`}
              >
                <div className="aspect-[4/5] md:aspect-[4/5]">
                  <img src={w.img} alt={w.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.06]" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-70 transition group-hover:opacity-90" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.35em] text-accent">{w.cat} · {w.year}</p>
                    <h3 className="mt-2 font-display text-3xl text-bone md:text-4xl">{w.title}</h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.3em] text-bone/70">{w.loc}</p>
                  </div>
                  <span className="glass inline-flex h-12 w-12 items-center justify-center rounded-full text-ink transition group-hover:bg-accent">→</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
