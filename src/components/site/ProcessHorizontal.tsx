import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import consultation from "@/assets/home/consultation.png";
import consultation1 from "@/assets/home/consultation1.png";
import planning from "@/assets/home/planning.png";
import planning1 from "@/assets/home/planning1.png";
import concept from "@/assets/home/concept.png";
import concept1 from "@/assets/home/concept1.png";
import design from "@/assets/home/design.png";
import design1 from "@/assets/home/design1.png";
import execution from "@/assets/home/execution.png";
import execution1 from "@/assets/home/execution1.png";
import delivery from "@/assets/home/delivering.png";
import delivery1 from "@/assets/home/delivering1.png";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import p5 from "@/assets/project-5.jpg";
import p6 from "@/assets/project-6.jpg";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { n: "01", t: "Consultation", d: "Listening — to the brief, the site, and the way you live.", img: consultation, imgMobile: consultation1 },
  { n: "02", t: "Planning", d: "Site strategy, budget architecture, programme mapping.", img: planning, imgMobile: planning1 },
  { n: "03", t: "Concept", d: "Mood, material and light explored in tactile studies.", img: concept, imgMobile: concept1 },
  { n: "04", t: "Design", d: "Drawings, 3D walkthroughs, specifications, samples.", img: design, imgMobile: design1 },
  { n: "05", t: "Execution", d: "Managed craft with vendors, contractors and artisans.", img: execution, imgMobile: execution1 },
  { n: "06", t: "Delivery", d: "Styled, dressed and handed over — down to the last stem.", img: delivery, imgMobile: delivery1 },
];

export function ProcessHorizontal() {
  const rootRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!root || !track || !progress) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".process-card");
      const total = cards.length;

      const getShift = () => {
        const trackWidth = track.scrollWidth;
        const viewportWidth = window.innerWidth;
        const lastCard = cards[cards.length - 1] as HTMLElement;
        const lastCardWidth = lastCard.offsetWidth;
        const padding = parseFloat(getComputedStyle(track).paddingLeft) + parseFloat(getComputedStyle(track).paddingRight);
        const margin = parseFloat(getComputedStyle(lastCard).marginRight);
        
        // Calculate shift to ensure last card is centered when scroll ends
        return trackWidth - viewportWidth + (viewportWidth - lastCardWidth) / 2 - padding / 2;
      };

      const tween = gsap.to(track, {
        x: () => -getShift(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => "+=" + getShift(),
          pin: true,
          scrub: 1,
          snap: {
            snapTo: 1 / (total - 1),
            duration: 0.4,
            ease: "power2.inOut",
          },
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progress.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      cards.forEach((card, i) => {
        const media = card.querySelector(".process-media");
        const content = card.querySelector(".process-content");
        if (!media || !content) return;

        gsap.fromTo(
          card,
          { scale: 0.92, opacity: 0.35 },
          {
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: "left center",
              end: "center center",
              scrub: true,
            },
          }
        );

        gsap.to(card, {
          scale: 0.92,
          opacity: 0.35,
          ease: "power2.in",
          scrollTrigger: {
            trigger: card,
            containerAnimation: tween,
            start: "center center",
            end: "right center",
            scrub: true,
          },
        });

        gsap.fromTo(
          media,
          { scale: 1.15 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative overflow-hidden bg-cream text-ink">
      {/* Header */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto flex max-w-[1600px] items-end justify-between px-6 pt-16 md:px-10 md:pt-20">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Design Process</p>
          <h2 className="mt-4 max-w-3xl font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.95]">
            Six deliberate <em className="not-italic text-accent">process.</em>
          </h2>
        </div>
        <p className="hidden text-[10px] uppercase tracking-[0.4em] text-ink/50 md:block">
          Scroll to unfold →
        </p>
      </div>

      {/* Progress bar */}
      <div className="absolute inset-x-0 top-0 z-30 h-[2px] bg-ink/10">
        <div
          ref={progressRef}
          className="h-full origin-left scale-x-0 bg-accent"
          style={{ transformOrigin: "left center" }}
        />
      </div>

      {/* Horizontal track */}
      <div className="h-screen w-full pt-28 md:pt-40">
        <div
          ref={trackRef}
          className="flex h-full items-start will-change-transform"
          style={{ paddingLeft: "5vw", paddingRight: "5vw" }}
        >
          {steps.map((s) => (
            <article
              key={s.n}
              className="process-card relative mr-[2vw] flex h-[62vh] w-[86vw] shrink-0 overflow-hidden rounded-3xl bg-ink text-bone shadow-[0_40px_120px_-40px_rgba(0,0,0,0.45)] md:w-[70vw]"
            >
              {/* Media */}
              <div className="absolute inset-0">
                <picture>
                  <source media="(max-width: 1023px)" srcSet={s.imgMobile || s.img} />
                  <img
                    src={s.img}
                    alt={s.t}
                    className="process-media h-full w-full object-cover"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              </div>

              {/* Giant number */}
              <span className="pointer-events-none absolute -right-4 -bottom-4 select-none font-display text-[28vh] leading-none text-bone/10 md:-right-4 md:-bottom-10 md:text-[46vh]">
                {s.n}
              </span>

              {/* Content */}
              <div className="process-content relative z-10 flex max-w-xl flex-col justify-end p-10 pb-16 md:p-16">
                <p className="text-xs uppercase tracking-[0.4em] text-accent">Movement {s.n}</p>
                <h3 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1] text-bone">
                  {s.t}
                </h3>
                <div className="mt-6 h-px w-16 bg-accent" />
                <p className="mt-6 max-w-md text-base leading-relaxed text-bone/80">{s.d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
