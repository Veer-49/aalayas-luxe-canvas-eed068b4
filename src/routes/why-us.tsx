import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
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
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
};

const pillars: Pillar[] = [
  {
    title: "Customized Designs",
    subtitle: "Designed Around Your Vision",
    description: "Every client is unique, and every space deserves a personalized approach. At Aalayas Interiors, we create bespoke interior solutions that reflect your lifestyle, preferences, and functional needs. From space planning and material selection to furniture and lighting, every detail is thoughtfully curated to ensure your space feels elegant, practical, and truly yours.",
    highlights: ["Personalized design concepts", "Functional space planning", "Premium material selection", "Tailored to your lifestyle"],
  },
  {
    title: "Premium Quality Execution",
    subtitle: "Crafted with Precision",
    description: "Great design is only complete when executed with perfection. We work with skilled craftsmen, trusted vendors, and high-quality materials to deliver interiors that meet the highest standards. Every stage of execution is carefully supervised to ensure exceptional workmanship, lasting durability, and flawless finishes.",
    highlights: ["Superior craftsmanship", "Premium materials and finishes", "Strict quality checks", "Attention to every detail"],
  },
  {
    title: "Transparent Communication",
    subtitle: "Clear, Honest & Reliable",
    description: "We believe a successful project is built on trust and transparency. Throughout the design and execution process, we keep you informed with regular updates, clear timelines, and open discussions. Our collaborative approach ensures you're involved in every important decision with complete confidence.",
    highlights: ["Regular project updates", "Transparent pricing", "Clear timelines", "Open communication"],
  },
  {
    title: "Timely Project Delivery",
    subtitle: "Delivered as Promised",
    description: "We understand the importance of completing projects on time without compromising quality. Through efficient planning, organized project management, and seamless coordination, we ensure every milestone is achieved within the agreed schedule, giving you a smooth and stress-free experience.",
    highlights: ["Well-planned execution", "Dedicated project management", "On-time completion", "Quality without compromise"],
  },
  {
    title: "Turnkey Solutions",
    subtitle: "End-to-End Interior Services",
    description: "From the first concept to the final handover, we manage every aspect of your interior project under one roof. Our turnkey solutions cover design, execution, material sourcing, furniture, lighting, and final styling, allowing you to enjoy a hassle-free experience while we handle every detail.",
    highlights: ["Complete project management", "Single point of contact", "Seamless coordination", "Stress-free execution"],
  },
  {
    title: "Experienced Team",
    subtitle: "Expertise You Can Trust",
    description: "Our team of experienced designers, project managers, and skilled professionals brings creativity, technical knowledge, and attention to detail to every project. By combining innovative ideas with practical execution, we create interiors that are timeless, functional, and tailored to your vision.",
    highlights: ["Experienced design professionals", "Creative and practical solutions", "Strong execution expertise", "Commitment to excellence"],
  },
];

function WhyUsPage() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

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

      {/* PILLARS — Expandable Accordion */}
      <section className="mx-auto mt-32 max-w-[1600px] px-6 md:mt-48 md:px-10">
        <Reveal className="mb-20">
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Our Approach</p>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-ink">
            Six pillars of
            <br />
            <em className="not-italic text-accent">excellence.</em>
          </h2>
        </Reveal>

        <div className="flex flex-col gap-4">
          {pillars.map((pillar, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`relative overflow-hidden rounded-2xl border transition-all duration-500 ${
                  isExpanded 
                    ? 'border-accent/40 bg-white shadow-2xl' 
                    : 'border-ink/10 bg-white hover:border-accent/30 hover:shadow-lg'
                }`}
              >
                {/* Header - Always Visible */}
                <button
                  onClick={() => toggleExpand(index)}
                  className="w-full p-6 md:p-8 text-left"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 md:gap-6">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-full font-display text-xl transition-colors ${
                        isExpanded ? 'bg-accent text-white' : 'bg-accent/10 text-accent'
                      }`}>
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <div>
                        <h3 className={`font-display text-xl md:text-2xl transition-colors ${
                          isExpanded ? 'text-accent' : 'text-ink'
                        }`}>{pillar.title}</h3>
                        <p className="mt-1 text-xs font-medium text-accent uppercase tracking-[0.2em]">{pillar.subtitle}</p>
                      </div>
                    </div>
                    
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                      isExpanded 
                        ? 'border-accent bg-accent text-white rotate-45' 
                        : 'border-ink/20 text-ink/60 hover:border-accent hover:text-accent'
                    }`}>
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                  </div>
                </button>

                {/* Expandable Content */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-8 md:px-8 md:pb-10">
                        <div className="h-px w-full bg-ink/10 mb-6" />
                        <p className="text-base leading-relaxed text-ink/70">{pillar.description}</p>
                        
                        <div className="mt-6">
                          <p className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-4">Key Highlights</p>
                          <div className="grid gap-3 md:grid-cols-2">
                            {pillar.highlights.map((highlight, i) => (
                              <div key={i} className="flex items-center gap-3 text-sm text-ink/80">
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/10 text-accent">
                                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                </span>
                                {highlight}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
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
