import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import hero from "@/assets/hero-interior.jpg";
import heroVideo from "@/assets/hero-video.mp4.asset.json";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import p5 from "@/assets/project-5.jpg";
import p6 from "@/assets/project-6.jpg";
import cta from "@/assets/cta-bg.jpg";
import studio from "@/assets/studio.jpg";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";
import { ProcessHorizontal } from "@/components/site/ProcessHorizontal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aalayas — Luxury Interior Design Studio" },
      { name: "description", content: "Aalayas designs residences, villas, offices and hospitality interiors. Where vision meets timeless design." },
      { property: "og:title", content: "Aalayas — Where Vision Meets Timeless Design" },
      { property: "og:description", content: "Luxury interior design & turnkey solutions for homes, offices, hotels and retail." },
    ],
  }),
  component: Home,
});

const services = [
  { n: "01", title: "Residential", desc: "Sanctuaries composed for the way you live — apartments, villas, penthouses.", img: p1 },
  { n: "02", title: "Commercial", desc: "Workspaces, retail and hospitality shaped for brand and behaviour.", img: p6 },
  { n: "03", title: "Turnkey", desc: "One studio, one contract, one signature — from concept to keys.", img: p3 },
  { n: "04", title: "Architecture", desc: "Structural refinement, façade language, spatial choreography.", img: p5 },
];

const projects = [
  { img: p1, title: "Villa Auran", tag: "Residential · Villa", loc: "Alibaug", area: "9,800 sqft", span: "md:col-span-7 md:row-span-2" },
  { img: p3, title: "Maison Noir", tag: "Hospitality · Hotel", loc: "Udaipur", area: "22,000 sqft", span: "md:col-span-5" },
  { img: p2, title: "Ivory Kitchen", tag: "Residential · Kitchen", loc: "Mumbai", area: "1,400 sqft", span: "md:col-span-5" },
  { img: p6, title: "Atlas Headquarters", tag: "Commercial · Office", loc: "Bengaluru", area: "38,000 sqft", span: "md:col-span-7" },
  { img: p5, title: "Chanterelle", tag: "Hospitality · Restaurant", loc: "New Delhi", area: "6,200 sqft", span: "md:col-span-6" },
  { img: p4, title: "The Sky Suite", tag: "Residential · Bedroom", loc: "Mumbai", area: "1,800 sqft", span: "md:col-span-6" },
];

const process = [
  { n: "01", t: "Consultation", d: "Listening — to the brief, the site, and the way you live." },
  { n: "02", t: "Planning", d: "Site strategy, budget architecture, programme mapping." },
  { n: "03", t: "Concept", d: "Mood, material and light explored in tactile studies." },
  { n: "04", t: "Design", d: "Drawings, 3D walkthroughs, specifications, samples." },
  { n: "05", t: "Execution", d: "Managed craft with vendors, contractors and artisans." },
  { n: "06", t: "Delivery", d: "Styled, dressed and handed over — down to the last stem." },
];

const testimonials = [
  { q: "They didn't decorate a house — they distilled who we are into stone and light.", a: "Rhea & Kabir Malhotra", r: "Villa Owners" },
  { q: "The kind of studio that treats every corner as a composition. Rare craftsmanship.", a: "Anaïs Verma", r: "Founder, Maison Noir" },
  { q: "Aalayas turned our office into the strongest recruiting tool we have.", a: "Devan Rao", r: "CEO, Atlas Labs" },
];

function Home() {
  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-ink">
        <video
          src={heroVideo.url}
          poster={hero}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Dark cinematic overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />
        <div className="absolute inset-0 grain opacity-40" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-6 pb-16 pt-40 md:px-10 md:pb-24">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-[10px] uppercase tracking-[0.5em] text-accent"
          >
            Aalayas Interiors — Est. 2013 · Mumbai
          </motion.p>

          <h1 className="mt-8 max-w-[18ch] font-display text-[clamp(2.75rem,9vw,9.5rem)] leading-[0.95] text-bone text-balance">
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
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-xs uppercase tracking-[0.3em] text-ink transition hover:bg-bone"
              >
                Explore our portfolio
                <span className="transition group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to="/contact"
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
      <section className="mx-auto max-w-[1600px] px-6 py-32 md:px-10 md:py-48">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.4em] text-accent">The Studio</p>
            <div className="mt-4 h-px w-16 bg-ink/30" />
            <img src={studio} alt="Studio" className="mt-6 w-full rounded-lg object-cover" />
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <p className="font-display text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.15] text-ink text-balance">
                Aalayas is a design studio for people who believe rooms should feel
                like something. We work slowly, and only on projects where craft,
                material and intent can be pushed together.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-10 grid gap-8 md:grid-cols-3">
              {[
                ["150+", "Realised projects"],
                ["12", "Years of practice"],
                ["40+", "Artisans on call"],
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
        <div className="mx-auto max-w-[1600px] px-6 py-32 md:px-10 md:py-48">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.4em] text-accent">Featured Services</p>
              <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95]">
                Four disciplines,<br /><em className="not-italic text-accent">one signature.</em>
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
                  className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-[1200ms] ease-out group-hover:scale-100 group-hover:opacity-40"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20 opacity-100 transition-opacity duration-700 group-hover:opacity-80" />
                <div className="relative flex items-start justify-between">
                  <span className="text-xs uppercase tracking-[0.4em] text-accent">{s.n}</span>
                  <span className="text-xl transition group-hover:rotate-45 group-hover:text-accent">↗</span>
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
      <section className="mx-auto max-w-[1600px] px-6 py-32 md:px-10 md:py-48">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Selected Work</p>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] text-ink">
              A quiet catalogue<br /><em className="not-italic text-accent">of feelings.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/portfolio" className="group inline-flex items-center gap-3 border-b border-ink/30 pb-1 text-xs uppercase tracking-[0.3em] text-ink hover:border-accent hover:text-accent">
              View portfolio <span className="transition group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid auto-rows-[minmax(320px,auto)] gap-4 md:grid-cols-12 md:gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-2xl bg-muted ${p.span}`}
            >
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-70 transition group-hover:opacity-90" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-accent">{p.tag}</p>
                  <h3 className="mt-2 font-display text-3xl text-bone md:text-4xl">{p.title}</h3>
                  <p className="mt-2 text-xs uppercase tracking-[0.3em] text-bone/70">{p.loc} · {p.area}</p>
                </div>
                <span className="glass inline-flex h-12 w-12 items-center justify-center rounded-full text-ink transition group-hover:bg-accent group-hover:text-ink">→</span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-cream border-y border-ink/10">
        <div className="mx-auto max-w-[1600px] px-6 py-32 md:px-10 md:py-48">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Design Process</p>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-ink">
              Six deliberate<br /><em className="not-italic text-accent">movements.</em>
            </h2>
          </Reveal>

          <div className="relative mt-24">
            <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-ink/20 to-transparent md:block" />
            <ol className="grid gap-12 md:grid-cols-6 md:gap-0">
              {process.map((s, i) => (
                <motion.li
                  key={s.n}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  className="relative md:px-4"
                >
                  <span className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full border border-ink/20 bg-cream font-display text-xl text-ink">
                    {s.n}
                  </span>
                  <h3 className="mt-6 font-display text-2xl text-ink">{s.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-[1600px] px-6 py-32 md:px-10 md:py-48">
        <div className="grid gap-16 md:grid-cols-4">
          {[
            { n: 150, s: "+", l: "Projects delivered" },
            { n: 12, s: "+", l: "Years of practice" },
            { n: 98, s: "%", l: "Repeat & referral clients" },
            { n: 40, s: "+", l: "Designers & artisans" },
          ].map((it, i) => (
            <Reveal key={it.l} delay={i * 0.08}>
              <p className="font-display text-[clamp(4rem,10vw,8rem)] leading-none text-ink">
                <Counter to={it.n} suffix={it.s} />
              </p>
              <div className="mt-4 h-px w-12 bg-accent" />
              <p className="mt-4 text-xs uppercase tracking-[0.35em] text-muted-foreground">{it.l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-ink py-32 text-bone md:py-48">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Client voice</p>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={t.a}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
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
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <img src={cta} alt="Marble staircase with gold chandelier" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/40" />
        <div className="relative mx-auto flex max-w-[1600px] flex-col items-start gap-10 px-6 py-40 md:px-10 md:py-56">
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
