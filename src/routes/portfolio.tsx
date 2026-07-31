import { createFileRoute } from "@tanstack/react-router";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import r1 from "@/assets/residential/1.jpeg";
import r2 from "@/assets/residential/2.jpeg";
import r3 from "@/assets/residential/3.jpeg";
import r4 from "@/assets/residential/4.jpeg";
import r5 from "@/assets/residential/5.jpeg";
import r6 from "@/assets/residential/6.jpeg";
import r7 from "@/assets/residential/7.jpeg";
import r8 from "@/assets/residential/8.jpeg";
import r9 from "@/assets/residential/9.jpeg";
import r10 from "@/assets/residential/10.jpeg";
import r11 from "@/assets/residential/11.jpeg";
import r13 from "@/assets/residential/13.jpeg";
import r14 from "@/assets/residential/14.jpeg";
import r15 from "@/assets/residential/15.jpeg";
import r16 from "@/assets/residential/16.jpeg";
import r17 from "@/assets/residential/17.jpeg";
import r18 from "@/assets/residential/18.jpeg";
import r19 from "@/assets/residential/19.jpeg";
import r20 from "@/assets/residential/20.jpeg";
import r21 from "@/assets/residential/21.jpeg";
import r22 from "@/assets/residential/22.jpeg";
import r23 from "@/assets/residential/23.jpeg";
import r24 from "@/assets/residential/24.jpeg";
import r25 from "@/assets/residential/25.jpeg";
import r26 from "@/assets/residential/26.jpeg";
import r27 from "@/assets/residential/27.jpeg";
import r28 from "@/assets/residential/28.jpeg";
import c1 from "@/assets/commercial/1.jpeg";
import c2 from "@/assets/commercial/2.jpeg";
import c3 from "@/assets/commercial/3.jpeg";
import c4 from "@/assets/commercial/4.jpeg";
import c5 from "@/assets/commercial/5.jpeg";
import c6 from "@/assets/commercial/6.jpeg";
import c7 from "@/assets/commercial/7.jpeg";
import c8 from "@/assets/commercial/8.jpeg";
import c9 from "@/assets/commercial/9.jpeg";
import c10 from "@/assets/commercial/10.jpeg";
import c11 from "@/assets/commercial/11.jpeg";
import c12 from "@/assets/commercial/12.jpeg";
import c13 from "@/assets/commercial/13.jpeg";
import c14 from "@/assets/commercial/14.jpeg";
import c15 from "@/assets/commercial/15.jpeg";
import c16 from "@/assets/commercial/16.jpeg";
import c17 from "@/assets/commercial/17.jpeg";
import c18 from "@/assets/commercial/18.jpeg";
import c19 from "@/assets/commercial/19.jpeg";
import c20 from "@/assets/commercial/20.jpeg";
import c21 from "@/assets/commercial/21.jpeg";
import c22 from "@/assets/commercial/22.jpeg";
import c23 from "@/assets/commercial/23.jpeg";
import c24 from "@/assets/commercial/24.jpeg";
import c25 from "@/assets/commercial/25.jpeg";
import c26 from "@/assets/commercial/26.jpeg";
import c27 from "@/assets/commercial/27.jpeg";

export const Route = createFileRoute("/portfolio")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      category: typeof search.category === "string" ? search.category : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Portfolio — Aalaya Interior Design Mumbai | Residential & Commercial Projects" },
      { name: "description", content: "Explore Aalaya portfolio of 189+ completed interior design projects in Mumbai. Browse residential apartments, villas, commercial offices, retail spaces, and healthcare interiors." },
      { name: "keywords", content: "interior design portfolio Mumbai, residential interior projects, commercial interior projects, villa design portfolio, office interior portfolio, retail interior portfolio, Aalaya projects" },
      { name: "author", content: "Aalaya Designs & Interiors" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Portfolio — Aalaya Interior Design Mumbai" },
      { property: "og:description", content: "A curated archive of 189+ Aalaya interior design projects including residential, commercial, retail, and healthcare spaces." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aalayas.com/portfolio" },
      { property: "og:site_name", content: "Aalaya Design Studio" },
      { property: "og:image", content: "/og-portfolio.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Portfolio — Aalaya Interior Design Mumbai" },
      { name: "twitter:description", content: "A curated archive of 189+ Aalaya interior design projects including residential, commercial, retail, and healthcare spaces." },
      { name: "twitter:image", content: "/og-portfolio.jpg" },
    ],
  }),
  component: PortfolioPage,
});

type Cat = "All" | "Residential" | "Commercial";
const categories: Cat[] = ["All", "Residential", "Commercial"];

type Work = {
  img: string;
  title: string;
  cat: Cat;
  loc: string;
  year: string;
};

const works: readonly Work[] = [
  { img: c13, title: "Commercial Project 13", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r1, title: "Residential Project 1", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c14, title: "Commercial Project 14", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r2, title: "Residential Project 2", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c22, title: "Commercial Project 22", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r3, title: "Residential Project 3", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c6, title: "Commercial Project 6", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r4, title: "Residential Project 4", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c2, title: "Commercial Project 2", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r5, title: "Residential Project 5", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c8, title: "Commercial Project 8", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r6, title: "Residential Project 6", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c5, title: "Commercial Project 5", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r7, title: "Residential Project 7", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c1, title: "Commercial Project 1", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r8, title: "Residential Project 8", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c3, title: "Commercial Project 3", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r9, title: "Residential Project 9", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c4, title: "Commercial Project 4", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r10, title: "Residential Project 10", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c7, title: "Commercial Project 7", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r11, title: "Residential Project 11", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c9, title: "Commercial Project 9", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r13, title: "Residential Project 13", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c10, title: "Commercial Project 10", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r14, title: "Residential Project 14", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c11, title: "Commercial Project 11", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r15, title: "Residential Project 15", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c12, title: "Commercial Project 12", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r16, title: "Residential Project 16", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c15, title: "Commercial Project 15", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r17, title: "Residential Project 17", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c16, title: "Commercial Project 16", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: c17, title: "Commercial Project 17", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: c18, title: "Commercial Project 18", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: c19, title: "Commercial Project 19", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: c20, title: "Commercial Project 20", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: c21, title: "Commercial Project 21", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r18, title: "Residential Project 18", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c23, title: "Commercial Project 23", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r19, title: "Residential Project 19", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c24, title: "Commercial Project 24", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r20, title: "Residential Project 20", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c25, title: "Commercial Project 25", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r21, title: "Residential Project 21", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c26, title: "Commercial Project 26", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r22, title: "Residential Project 22", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: c27, title: "Commercial Project 27", cat: "Commercial", loc: "Mumbai", year: "2024" },
  { img: r23, title: "Residential Project 23", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: r24, title: "Residential Project 24", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: r25, title: "Residential Project 25", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: r26, title: "Residential Project 26", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: r27, title: "Residential Project 27", cat: "Residential", loc: "Mumbai", year: "2024" },
  { img: r28, title: "Residential Project 28", cat: "Residential", loc: "Mumbai", year: "2024" },
];

function PortfolioPage() {
  const search = Route.useSearch();
  const [active, setActive] = useState<Cat>("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (search.category && (search.category === "Residential" || search.category === "Commercial")) {
      setActive(search.category as Cat);
    }
  }, [search.category]);

  const list = works.filter((w) => active === "All" || w.cat === active);
  const currentIndex = selectedImage ? list.findIndex((w) => w.img === selectedImage) : -1;

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setSelectedImage(list[currentIndex - 1].img);
    }
  };

  const goToNext = () => {
    if (currentIndex < list.length - 1) {
      setSelectedImage(list[currentIndex + 1].img);
    }
  };

  return (
    <div>
      <section className="mx-auto max-w-[1600px] px-6 pt-24 md:px-10 md:pt-32 border-b border-accent/30 pb-16">
        <p className="text-xs uppercase tracking-[0.4em] text-accent">Selected Works</p>
        <h1 className="mt-8 max-w-[18ch] font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92] text-ink">
          <SplitWords text="An archive" /> <em className="not-italic text-accent"><SplitWords text="of rooms." /></em>
        </h1>
      </section>

      <section className="mx-auto mt-16 max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-wrap items-center gap-2">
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

      <section className="mx-auto mt-16 max-w-[1600px] px-6 pb-24 md:px-10">
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
          {list.map((w, i) => (
            <motion.article
              key={w.title + i}
              layout
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-3xl bg-muted"
            >
              <div className="aspect-[4/5] relative">
                <img src={w.img} alt={w.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.06]" />
                <button
                  onClick={() => setSelectedImage(w.img)}
                  className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 transition group-hover:opacity-100 hover:bg-white"
                  aria-label="View full size"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
        >
          <motion.button
            onClick={() => setSelectedImage(null)}
            className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Close"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>

          {currentIndex > 0 && (
            <motion.button
              onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              aria-label="Previous image"
            >
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
          )}

          <motion.img
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            src={selectedImage}
            alt="Full size"
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          {currentIndex < list.length - 1 && (
            <motion.button
              onClick={(e) => { e.stopPropagation(); goToNext(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              aria-label="Next image"
            >
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          )}
        </motion.div>
      )}
    </div>
  );
}
