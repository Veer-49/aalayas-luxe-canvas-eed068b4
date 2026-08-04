import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import hero from "@/assets/hero-interior.jpg";
import hero1 from "@/assets/home/1.png";
import hero2 from "@/assets/home/2.png";
import hero3 from "@/assets/home/3.png";
import hero4 from "@/assets/home/4.png";
import cta from "@/assets/cta-bg.jpg";
import studio from "@/assets/studio.jpg";
import aboutHome from "@/assets/home/1.png";
import aboutSmall from "@/assets/home/3.png";
import residential from "@/assets/home/residential.png";
import commercial from "@/assets/home/commercial.png";
import retail from "@/assets/home/retail.png";
import healthcare from "@/assets/home/healthcare.png";
import r1 from "@/assets/residential/1.jpeg";
import r2 from "@/assets/residential/2.jpeg";
import r3 from "@/assets/residential/3.jpeg";
import r4 from "@/assets/residential/4.jpeg";
import r10 from "@/assets/residential/10.jpeg";
import r11 from "@/assets/residential/11.jpeg";
import r28 from "@/assets/residential/28.jpeg";
import c7 from "@/assets/commercial/7.jpeg";
import c11 from "@/assets/commercial/11.jpeg";
import c15 from "@/assets/commercial/15.jpeg";
import c17 from "@/assets/commercial/17.jpeg";
import c25 from "@/assets/commercial/25.jpeg";
import c26 from "@/assets/commercial/26.jpeg";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";
import { ProcessHorizontal } from "@/components/site/ProcessHorizontal";
import { ProjectsSlider } from "@/components/site/ProjectsSlider";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aalaya — Luxury Interior Design Studio Mumbai | Residential & Commercial Interiors" },
      { name: "description", content: "Aalaya Design Studio Mumbai - Premium interior design services for residences, villas, offices, retail, and healthcare spaces. 16+ years experience in turnkey interior solutions with 100% client satisfaction." },
      { name: "keywords", content: "interior design Mumbai, luxury interiors, residential interior design, commercial interiors, turnkey interior solutions, villa design, office interior design, retail interiors, healthcare interior design, Aalaya Design Studio, interior designer Mumbai" },
      { name: "author", content: "Aalaya Designs & Interiors" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Aalaya — Luxury Interior Design Studio Mumbai" },
      { property: "og:description", content: "Premium interior design services for residences, villas, offices, retail, and healthcare spaces in Mumbai. 16+ years of excellence." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aalayainteriors.com" },
      { property: "og:site_name", content: "Aalaya Design Studio" },
      { property: "og:image", content: "/og-home.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Aalaya — Luxury Interior Design Studio Mumbai" },
      { name: "twitter:description", content: "Premium interior design services for residences, villas, offices, retail, and healthcare spaces in Mumbai." },
      { name: "twitter:image", content: "/og-home.jpg" },
    ],
  }),
  component: Home,
});

const services = [
  { n: "01", title: "Residential", desc: "Sanctuaries composed for the way you live — apartments, villas, penthouses.", img: r28 },
  { n: "02", title: "Commercial", desc: "Workspaces, retail and hospitality shaped for brand and behaviour.", img: c25 },
  { n: "03", title: "Retail", desc: "Immersive brand experiences — boutiques, showrooms, and flagship stores.", img: c15 },
  { n: "04", title: "Healthcare", desc: "Structural refinement, façade language, spatial choreography.", img: c26 },
];

const projects = [
  { img: r1, title: "Residential Project", tag: "Residential", category: "Residential" },
  { img: c7, title: "Commercial Project", tag: "Commercial", category: "Commercial" },
  { img: r2, title: "Residential Project", tag: "Residential", category: "Residential" },
  { img: c11, title: "Commercial Project", tag: "Commercial", category: "Commercial" },
  { img: r3, title: "Residential Project", tag: "Residential", category: "Residential" },
  { img: c17, title: "Commercial Project", tag: "Commercial", category: "Commercial" },
  { img: r4, title: "Residential Project", tag: "Residential", category: "Residential" },
  { img: c25, title: "Commercial Project", tag: "Commercial", category: "Commercial" },
  { img: r10, title: "Residential Project", tag: "Residential", category: "Residential" },
  { img: c26, title: "Commercial Project", tag: "Commercial", category: "Commercial" },
  { img: r11, title: "Residential Project", tag: "Residential", category: "Residential" },
];


const testimonials = [
  { q: "We had a wonderful experience with Aalaya Interiors. She designed and completed our physiotherapy clinic in London, UK, and the results were excellent. The entire process was smooth and professional. She understood our requirements perfectly and delivered the project with great attention to detail. We are very happy with her work and highly recommend her services.", a: "Palak Vyas", r: "Clinic Owner" },
  { q: "Aalaya Design and Interiors is the one stop solution for any requirements to beautify your home or business. Especially their attention to detail, on-site support before, during, and after the project is unmatched. Their innovative ideas are incomparable. I sincerely wish Aalaya and the team all the success.", a: "Manisha Thakkar", r: "Business Owner" },
  { q: "Aalaya is a very professional agency which understood my needs and cost budgets and strived to achieve these objectives. Their quality of work and the finishing of the interiors is above average. From visualisation to final delivery, they are with you the whole way. Extremely happy with their team including the masons, plumbing, electrical and carpenters team.", a: "Ketan Dhamanshar", r: "Homeowner" },
  { q: "It has been an amazing journey with team Aalaya. Right from understanding the sensibility of the family to executing every detail and delivering our dream home well in time- we can't fault them in any way. What is even more remarkable is the gentle, patient and thoughtful hearing they gave us every step of the way. Highly recommended.", a: "Aditi Charabarti", r: "Homeowner" },
  { q: "Thank you Manali for converting my house into such a beautiful place. Your designs, ideas, visualization are simply superb. It was indeed fun spending time with you. I have seen very few people who work with this kind of dedication and passion. One of the best decision of our life is to give our house in your hands to renovate and we are overwhelmed by the outcome.", a: "Vandana Mirji", r: "Homeowner" },
  { q: "Earlier this year, Aalaya and Veda's came together with different visions and dreams to create a masterpiece that stands as Veda's Studio today. Manali had to work within a given time frame and budget and despite all the constraints, her team and her executed my vision of Veda's perfectly. I thank Aalaya Designs for making me and my Veda's family very happy with our new studio.", a: "Vedanta Yadav", r: "Studio Owner" },
];

const heroImages = [hero1, hero2, hero3, hero4];

function Home() {
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const itemsPerSlide = isMobile ? 1 : 2;
      setTestimonialIndex((prev) => (prev + 1) % Math.ceil(testimonials.length / itemsPerSlide));
    }, 3000);
    return () => clearInterval(interval);
  }, [isMobile]);

  const getCurrentTestimonials = () => {
    const itemsPerSlide = isMobile ? 1 : 2;
    const start = testimonialIndex * itemsPerSlide;
    return testimonials.slice(start, start + itemsPerSlide);
  };

  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-ink">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={currentHeroIndex}
            src={heroImages[currentHeroIndex]}
            alt="Hero"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        {/* Dark cinematic overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />
        <div className="absolute inset-0 grain opacity-40" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-[1800px] flex-col justify-end px-6 pb-40 pt-40 md:px-10 md:pb-48">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-[10px] uppercase tracking-[0.5em] text-accent"
          >
            Aalaya Interiors — Est. 2010 · Mumbai
          </motion.p>

          <h1 className="mt-8 max-w-[18ch] font-display text-[clamp(2.75rem,9vw,9.5rem)] leading-[1.20] text-bone">
            <SplitWords text="Designing spaces" />
            <br />
            <em className="not-italic text-accent">
              <SplitWords text="that inspire living." />
            </em>
          </h1>

          <div className="mt-12 flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
            <p className="max-w-xl text-base leading-relaxed text-bone/85 md:text-lg">
              From timeless residences to sophisticated commercial spaces, we transform
              ideas into extraordinary interiors through thoughtful design, premium
              craftsmanship and uncompromising attention to detail.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/portfolio"
                search={{ category: undefined }}
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-xs uppercase tracking-[0.3em] text-ink transition hover:bg-bone"
              >
                Explore our portfolio
                <span className="transition group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to="/contact"
                search={{ scrollTo: "form" }}
                className="inline-flex items-center gap-3 rounded-full border border-bone/40 px-7 py-4 text-xs uppercase tracking-[0.3em] text-bone transition hover:border-bone hover:bg-bone hover:text-ink"
              >
                Book a free consultation
              </Link>
            </div>
          </div>

          <div className="mt-14 flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-bone/70">
            <span className="inline-flex h-8 w-5 items-start justify-center rounded-full border border-bone/40 pt-1.5">
              <motion.span
                className="block h-1.5 w-px bg-bone"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
            </span>
            Scroll to enter
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-ink/10 bg-cream py-6 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee font-display text-[clamp(2rem,6vw,4rem)] leading-none">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex items-center gap-10 pr-10 text-ink/90">
              <span>Residential</span><span className="text-accent">✦</span>
              <span>Villas</span><span className="text-accent">✦</span>
              <span>Hospitality</span><span className="text-accent">✦</span>
              <span>Workplace</span><span className="text-accent">✦</span>
              <span>Retail</span><span className="text-accent">✦</span>
              <span>Turnkey</span><span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-[1600px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.4em] text-accent">The Studio</p>
            <div className="mt-4 h-px w-16 bg-ink/30" />
            <div className="mt-6">
              <img src={aboutSmall} alt="Studio" className="w-full h-72 rounded-lg object-cover shadow-xl" />
            </div>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] text-ink text-balance">
                About Aalaya Designs & Interiors
              </h2>
              <p className="mt-6 text-base leading-relaxed text-ink/80 md:text-lg">
                Aalaya Designs & Interiors, led by Manali Kamath and Vijay Gohil, is a Mumbai-based interior design and turnkey execution firm with 16 years of expertise, specializing in creating exceptional spaces that inspire.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink/80 md:text-lg">
                With a commitment to excellence and a deep understanding of design principles, we transform visions into reality. From concept to handover, we manage every detail with precision and creativity, ensuring your space reflects your unique identity and aspirations.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 grid gap-3 md:grid-cols-2">
              {[
                "Customized design solutions",
                "End-to-end project execution",
                "Attention to detail",
                "Functional and timeless designs",
                "Dedicated project management",
                "Client-focused approach",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <p className="text-sm text-ink/80">{item}</p>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.15} className="mt-10 grid gap-8 text-center md:grid-cols-4 md:text-left">
              {[
                ["189+", "Projects Completed"],
                ["100%", "Client Satisfaction"],
                ["16+", "Years Experience"],
                ["100%", "Turnkey Solutions"],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="font-display text-4xl text-ink">{k}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">{v}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative bg-ink text-bone">
        <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-10 md:py-24">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.4em] text-accent">Featured Services</p>
              <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95]">
                Designed with purpose,<br /><em className="not-italic text-accent">Crafted to inspire.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link to="/services" className="group inline-flex items-center gap-3 border-b border-bone/40 pb-1 text-xs uppercase tracking-[0.3em] hover:border-accent hover:text-accent">
                All services <span className="transition group-hover:translate-x-1">→</span>
              </Link>
            </Reveal>
          </div>

          <div className="mt-20 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-2">
            {services.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between overflow-hidden bg-ink p-10 transition md:p-14"
              >
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-40 md:opacity-0 transition-all duration-[1200ms] ease-out group-hover:scale-100 group-hover:opacity-40"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20 opacity-100 transition-opacity duration-700 group-hover:opacity-80" />
                <div className="relative flex items-start justify-between">
                  <span className="text-xs uppercase tracking-[0.4em] text-accent">{s.n}</span>
                  <Link to="/services" className="text-xl transition group-hover:rotate-45 group-hover:text-accent">↗</Link>
                </div>
                <div className="relative mt-24">
                  <h3 className="font-display text-4xl text-bone md:text-6xl">{s.title}</h3>
                  <p className="mt-6 max-w-md text-sm leading-relaxed text-bone/70">{s.desc}</p>
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="mx-auto max-w-[1600px] px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Selected Work</p>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] text-ink">
              A quiet catalogue<br /><em className="not-italic text-accent">of feelings.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/portfolio" search={{ category: undefined }} className="group inline-flex items-center gap-3 border-b border-ink/30 pb-1 text-xs uppercase tracking-[0.3em] text-ink hover:border-accent hover:text-accent">
              View portfolio <span className="transition group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>

        <ProjectsSlider projects={projects} />

      </section>

      {/* PROCESS */}
      <ProcessHorizontal />

      {/* STATS */}
      <section className="mx-auto max-w-[1600px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-16 text-center md:grid-cols-4 md:text-left">
          {[
            { n: 189, s: "+", l: "Projects delivered" },
            { n: 16, s: "+", l: "Years of practice" },
            { n: 98, s: "%", l: "Repeat & referral clients" },
            { n: 40, s: "+", l: "Designers & artisans" },
          ].map((it, i) => (
            <Reveal key={it.l} delay={i * 0.08}>
              <p className="font-display text-[clamp(4rem,10vw,8rem)] leading-none text-ink">
                <Counter to={it.n} suffix={it.s} />
              </p>
              <div className="mt-4 h-px w-12 bg-accent mx-auto md:mx-0" />
              <p className="mt-4 text-xs uppercase tracking-[0.35em] text-muted-foreground">{it.l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-ink py-16 text-bone md:py-24">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Client voice</p>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <AnimatePresence mode="wait">
              {getCurrentTestimonials().map((t, i) => (
                <motion.blockquote
                  key={`${testimonialIndex}-${t.a}`}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -6, rotateX: 2 }}
                  style={{ transformPerspective: 1000 }}
                  className="glass-dark rounded-3xl p-10"
                >
                  <p className="font-display text-2xl leading-snug text-bone">"{t.q}"</p>
                  <footer className="mt-8 flex items-center gap-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-sm text-accent">
                      {t.a.split(" ").map(x => x[0]).slice(0, 2).join("")}
                    </span>
                    <div>
                      <p className="text-sm text-bone">{t.a}</p>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-bone/50">{t.r}</p>
                    </div>
                  </footer>
                </motion.blockquote>
              ))}
            </AnimatePresence>
          </div>
          <div className="mt-8 flex justify-center gap-3">
            {Array.from({ length: Math.ceil(testimonials.length / (isMobile ? 1 : 2)) }).map((_, i) => (
              <button
                key={i}
                onClick={() => setTestimonialIndex(i)}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  testimonialIndex === i ? "bg-accent w-6" : "bg-bone/30 hover:bg-bone/50"
                }`}
                aria-label={`Go to testimonial set ${i + 1}`}
              />
            ))}
          </div>
          <Reveal className="mt-12 flex justify-center">
            <a
              href="https://www.google.com/search?sca_esv=2c719d755bc25006&sxsrf=APpeQnsJJjXSXixc7UU5CUKSpTX-3eDu4w:1785406445097&si=APenkKm7iecQ4G6P-TsbSMFKIQtv3EFIqRAFw-i8uEbk55Z-_yG7dhZHpaVHZ7duJPl8dIjsxxPNgBP8jg8OSvPdwBTusQsA2yQs2gni5osgaSk-cR-JhufGhAt1xoe_kMkIGi-K1qknNHOmdzvz_DjR63s5rVjTCA%3D%3D&q=Aalaya+Designs+and+interiors+Reviews&sa=X&ved=2ahUKEwiA5cGnlfqVAxURIkQIHTyEC_kQ0bkNegQIMBAH&biw=1366&bih=633&dpr=1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-bone/30 px-8 py-4 text-sm uppercase tracking-[0.3em] text-bone transition hover:border-accent hover:bg-accent hover:text-ink"
            >
              View all reviews
              <span className="text-lg">↗</span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden min-h-[60vh]">
        <img src={r1} alt="Interior design project" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/40" />
        <div className="relative mx-auto flex max-w-[1600px] flex-col items-start gap-10 px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Ready when you are</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="max-w-4xl font-display text-[clamp(3rem,8vw,8rem)] leading-[0.9] text-bone text-balance">
              Book your <em className="not-italic text-accent">dream interior</em> today.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <Link
              to="/contact"
              search={{ scrollTo: "form" }}
              className="group inline-flex items-center gap-4 rounded-full bg-bone px-8 py-5 text-xs uppercase tracking-[0.3em] text-ink transition hover:bg-accent"
            >
              Start a consultation
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
