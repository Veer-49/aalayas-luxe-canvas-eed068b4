import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";

export type Project = {
  img: string;
  title: string;
  tag: string;
  category: string;
};

export function ProjectsSlider({ projects }: { projects: Project[] }) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const autoTriggered = useRef(false);

  const cardStep = () => {
    const el = scrollerRef.current;
    if (!el) return 0;
    const first = el.querySelector<HTMLElement>("[data-card]");
    if (!first) return el.clientWidth * 0.8;
    const style = window.getComputedStyle(el);
    const gap = parseFloat(style.columnGap || style.gap || "0") || 0;
    return first.offsetWidth + gap;
  };

  const updateButtons = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  const scrollByCards = (n: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: cardStep() * n, behavior: "smooth" });
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateButtons();
    el.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    return () => {
      el.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", updateButtons);
    };
  }, []);

  // Auto-advance a few cards once the section enters the viewport
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !autoTriggered.current) {
            autoTriggered.current = true;
            let count = 0;
            const max = 3;
            const tick = () => {
              const el = scrollerRef.current;
              if (!el) return;
              if (count >= max) return;
              if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) return;
              scrollByCards(1);
              count += 1;
              setTimeout(tick, 1400);
            };
            setTimeout(tick, 500);
          }
        });
      },
      { threshold: 0.35 }
    );
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="relative mt-16">
      {/* Controls */}
      <div className="pointer-events-none absolute -top-16 right-0 flex items-center gap-3">
        <button
          type="button"
          aria-label="Previous projects"
          onClick={() => scrollByCards(-1)}
          disabled={!canPrev}
          className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:border-accent hover:bg-accent disabled:opacity-30"
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Next projects"
          onClick={() => scrollByCards(1)}
          disabled={!canNext}
          className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:border-accent hover:bg-accent disabled:opacity-30"
        >
          →
        </button>
      </div>

      <div
        ref={scrollerRef}
        className="hide-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 pb-4 md:-mx-10 md:gap-6 md:px-10"
        style={{ scrollbarWidth: "none" }}
      >
        {projects.map((p, i) => (
          <Link
            key={p.title}
            to="/portfolio"
            search={{ category: p.category }}
          >
            <motion.article
              data-card
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group relative h-[70vh] min-h-[420px] w-[85vw] shrink-0 snap-center overflow-hidden rounded-2xl bg-muted md:h-[560px] md:w-[42vw] lg:w-[32vw]"
            >
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent opacity-80 transition group-hover:opacity-95" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-accent">{p.tag}</p>
                  <h3 className="mt-2 font-display text-3xl text-bone md:text-4xl">{p.title}</h3>
                </div>
                <span className="glass inline-flex h-12 w-12 items-center justify-center rounded-full text-ink transition group-hover:bg-accent group-hover:text-ink">
                  →
                </span>
              </div>
            </motion.article>
          </Link>
        ))}
      </div>
    </div>
  );
}
