import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";

export const Route = createFileRoute("/why-us")({
  head: () => ({
    meta: [
      { title: "Why Choose Aalayas — Interior Design Studio Mumbai | Our Difference" },
      { name: "description", content: "Discover why clients choose Aalayas for interior design in Mumbai. Customized designs, premium quality execution, transparent communication, timely delivery, turnkey solutions, and experienced team." },
      { name: "keywords", content: "why choose Aalayas, interior design advantages, best interior designer Mumbai, interior design quality, turnkey solutions benefits, interior design expertise" },
      { name: "author", content: "Aalaya Designs & Interiors" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Why Choose Aalayas — Interior Design Studio Mumbai" },
      { property: "og:description", content: "Six pillars that shape every Aalayas project — customized designs, premium quality execution, transparent communication, timely delivery, turnkey solutions, and experienced team." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aalayas.com/why-us" },
      { property: "og:site_name", content: "Aalayas Design Studio" },
      { property: "og:image", content: "/og-why-us.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Why Choose Aalayas — Interior Design Studio Mumbai" },
      { name: "twitter:description", content: "Six pillars that shape every Aalayas project — customized designs, premium quality execution, transparent communication, and more." },
      { name: "twitter:image", content: "/og-why-us.jpg" },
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
    kicker: "Customized Designs",
    title: "Tailored to your vision.",
    lede: "Every space is designed around your lifestyle, preferences, and aspirations.",
    body: "We believe your space should reflect who you are. Our design process begins with understanding your needs, tastes, and the way you live. Each element is carefully curated to create a space that is uniquely yours.",
    proof: "Personalized design consultations for every project.",
  },
  {
    kicker: "Premium Quality Execution",
    title: "Craftsmanship that lasts.",
    lede: "Impeccable attention to detail in every aspect of execution.",
    body: "From foundation to finishing touches, we maintain the highest standards of quality. Our skilled artisans and trusted partners ensure that every detail meets our exacting standards, delivering interiors that stand the test of time.",
    proof: "16 years of delivering exceptional quality across all projects.",
  },
  {
    kicker: "Transparent Communication",
    title: "Clear, honest updates.",
    lede: "Stay informed at every stage of your project journey.",
    body: "We believe in complete transparency. Regular updates, clear documentation, and open communication ensure you're always in the loop. No surprises, no hidden costs — just honest partnership throughout the process.",
    proof: "Weekly progress reports and dedicated project managers.",
  },
  {
    kicker: "Timely Project Delivery",
    title: "On schedule, every time.",
    lede: "Respecting your time with efficient project management.",
    body: "We understand the importance of deadlines. Our systematic approach ensures projects progress smoothly and are delivered within the promised timeframe. Careful planning and execution mean you can move in when you expect to.",
    proof: "Consistent track record of on-time project completions.",
  },
  {
    kicker: "Turnkey Solutions",
    title: "From concept to completion.",
    lede: "One team, one contract, seamless execution.",
    body: "We handle everything — design, procurement, execution, and final handover. Our turnkey approach means you don't need to coordinate multiple vendors. We take full responsibility, delivering a ready-to-use space.",
    proof: "End-to-end project management under one roof.",
  },
  {
    kicker: "Experienced Team",
    title: "Expertise you can trust.",
    lede: "Skilled professionals passionate about exceptional design.",
    body: "Our team brings together years of experience across residential, commercial, and healthcare projects. From designers to craftsmen, every team member is committed to excellence and dedicated to bringing your vision to life.",
    proof: "40+ skilled artisans and professionals on our team.",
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
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Why Aalaya</p>
            <h1 className="mt-8 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] text-ink">
              <span className="whitespace-nowrap">Where Excellence</span>
              <br />
              <em className="not-italic text-accent whitespace-nowrap">Becomes Standard.</em>
            </h1>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Every space we create is guided by a clear set of principles that define how we design, collaborate, and deliver. They're not just values—they're the standards behind every successful project.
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
          { n: 189, s: "+", l: "Projects Completed" },
          { n: 100, s: "%", l: "Client Satisfaction" },
          { n: 16, s: "+", l: "Years Experience" },
          { n: 100, s: "%", l: "Turnkey Solutions" },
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
