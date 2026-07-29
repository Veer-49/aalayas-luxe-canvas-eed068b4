import { createFileRoute } from "@tanstack/react-router";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";
import about from "@/assets/about.png";
import p1 from "@/assets/project-1.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Aalayas — Interior Design Studio Mumbai | Our Story & Team" },
      { name: "description", content: "Meet Aalayas Design Studio Mumbai - 16+ years of interior design excellence. Learn about our story, philosophy, values, and the team behind 189+ successful projects." },
      { name: "keywords", content: "about Aalayas interior design, interior design studio Mumbai, Aalayas team, interior design philosophy, interior design company Mumbai, design studio story" },
      { name: "author", content: "Aalaya Designs & Interiors" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "About Aalayas — Interior Design Studio Mumbai" },
      { property: "og:description", content: "16+ years of interior design excellence. Learn about our story, philosophy, values, and the team behind 189+ successful projects." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aalayas.com/about" },
      { property: "og:site_name", content: "Aalayas Design Studio" },
      { property: "og:image", content: "/og-about.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About Aalayas — Interior Design Studio Mumbai" },
      { name: "twitter:description", content: "16+ years of interior design excellence. Learn about our story, philosophy, values, and team." },
      { name: "twitter:image", content: "/og-about.jpg" },
    ],
  }),
  component: AboutPage,
});

const values = [
  { t: "Thoughtful Simplicity", d: "We believe exceptional design is defined by intention, not excess. Every element is purposefully selected, creating spaces that feel calm, balanced, and effortlessly elegant." },
  { t: "Exceptional Craftsmanship", d: "Every detail reflects skilled craftsmanship and uncompromising quality. We collaborate with trusted artisans and premium materials to create interiors that are beautifully built and meticulously finished." },
  { t: "Timeless Design", d: "We create interiors that transcend changing trends. Our spaces are designed to remain relevant, functional, and visually enduring for years to come." },
  { t: "Dedicated Client Care", d: "From the first conversation to the final handover, every project is guided by a dedicated project manager, transparent communication, and a commitment to delivering a seamless, stress-free experience." },
];

const getTimeline = () => {
  const currentYear = new Date().getFullYear();
  const yearsOfExperience = currentYear - 2010;
  return [
    ["2010", "Aalaya Designs & Interiors was founded in Mumbai with a vision to create timeless, functional, and thoughtfully designed spaces."],
    ["2013", "Expanded into complete residential interior design services, delivering customized homes tailored to each client's lifestyle."],
    ["2016", "Began offering end-to-end turnkey interior solutions, managing projects from concept and design to execution and final handover."],
    ["2020", "Successfully completed a growing portfolio of residential and commercial projects, earning a reputation for quality craftsmanship and client satisfaction."],
    [currentYear.toString(), `With ${yearsOfExperience}+ years of experience, Aalaya Designs & Interiors continues to transform homes, offices, retail, and commercial spaces through bespoke design, meticulous execution, and a client-first approach.`],
  ];
};

const team = [
  { n: "Aanya Kapoor", r: "Principal · Founder" },
  { n: "Rohan Iyer", r: "Design Director" },
  { n: "Meera Shah", r: "Head of Turnkey" },
  { n: "Vikram Sen", r: "Materials & Craft" },
];

function AboutPage() {
  const timeline = getTimeline();

  return (
    <div>
      <section className="relative overflow-hidden pt-40 md:pt-56">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <p className="text-xs uppercase tracking-[0.4em] text-accent">The Studio</p>
          <h1 className="mt-8 max-w-[18ch] font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92] text-ink">
            <span className="whitespace-nowrap">Designed with Intention.</span>
            <br />
            <em className="not-italic text-accent whitespace-nowrap">
              Built to Endure.
            </em>
          </h1>
        </div>
      </section>

      <section className="mx-auto mt-32 grid max-w-[1600px] gap-16 px-6 md:grid-cols-12 md:px-10">
        <Reveal className="md:col-span-6">
          <img src={about} alt="Aalayas studio" loading="lazy" width={1600} height={1000} className="h-full w-full rounded-3xl object-cover" />
        </Reveal>
        <div className="md:col-span-6 md:pt-8">
          <Reveal>
            <p className="font-display text-3xl leading-snug text-ink text-balance md:text-4xl">
              We started with one belief: that great interiors are not decorated —
              they are composed. A dozen years on, we still design like it's the
              only project we'll ever do.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 grid grid-cols-2 gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-accent">Mission</p>
              <p className="mt-3 text-sm text-muted-foreground">To build spaces that quietly change how people feel inside them.</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-accent">Vision</p>
              <p className="mt-3 text-sm text-muted-foreground">India's most trusted studio for considered, timeless interiors.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto mt-32 max-w-[1600px] px-6 md:px-10">
        <Reveal className="grid gap-8 text-center md:grid-cols-4 md:text-left">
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
      </section>

      <section className="mx-auto mt-40 max-w-[1600px] px-6 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Values</p>
        </Reveal>
        <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-ink/10 md:grid-cols-4">
          {values.map((v, i) => (
            <div key={v.t} className={`group p-10 transition md:bg-cream md:hover:bg-ink md:hover:text-cream ${i % 2 === 0 ? 'bg-ink text-cream' : 'bg-cream text-ink'} md:text-ink`}>
              <p className="font-display text-2xl">{v.t}</p>
              <p className={`mt-6 text-sm ${i % 2 === 0 ? 'text-cream/70' : 'text-muted-foreground'} md:text-muted-foreground group-hover:text-cream/70`}>{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-40 max-w-[1600px] px-6 md:px-10">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Timeline</p>
            <h2 className="mt-6 font-display text-4xl text-ink md:text-5xl">A dozen years of practice.</h2>
          </Reveal>
          <ol className="md:col-span-8">
            {timeline.map(([year, note], i) => (
              <Reveal key={year} delay={i * 0.05}>
                <li className="grid grid-cols-[auto_1fr] items-baseline gap-8 border-t border-ink/15 py-8">
                  <span className="font-display text-3xl text-accent">{year}</span>
                  <p className="text-lg text-ink">{note}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto mt-40 max-w-[1600px] px-6 pb-40 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Team</p>
          <h2 className="mt-6 font-display text-4xl text-ink md:text-6xl">Fewer hands, closer attention.</h2>
        </Reveal>
        <div className="mt-16 grid gap-8 md:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.n} delay={i * 0.06}>
              <div className="group">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                  <img src={p1} alt={m.n} loading="lazy" className="h-full w-full object-cover grayscale transition duration-700 group-hover:grayscale-0 group-hover:scale-105" />
                </div>
                <p className="mt-5 font-display text-2xl text-ink">{m.n}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">{m.r}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
