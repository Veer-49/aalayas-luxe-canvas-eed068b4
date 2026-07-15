import { createFileRoute } from "@tanstack/react-router";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";

export const Route = createFileRoute("/why-us")({
  head: () => ({
    meta: [
      { title: "Why Aalayas — Reasons Clients Stay" },
      { name: "description", content: "Experienced designers, premium materials, dedicated project managers, transparent pricing, on-time delivery and after-sales support." },
      { property: "og:title", content: "Why Aalayas" },
      { property: "og:description", content: "The ten reasons our clients trust us with their most personal spaces." },
    ],
  }),
  component: WhyUsPage,
});

const reasons = [
  ["Experienced Designers", "Principals with a decade-plus in residential and hospitality."],
  ["Modern Concepts", "A design language grounded in restraint, not trend."],
  ["Premium Materials", "Sourced from vetted quarries, mills and ateliers."],
  ["On-time Delivery", "Programme-first management with weekly transparent updates."],
  ["Transparent Pricing", "Line-item costings. No surprises, no substitutions."],
  ["Dedicated PM", "One accountable manager from brief to handover."],
  ["3D Walkthrough", "Photoreal visualisation before a single wall is built."],
  ["Custom Designs", "Nothing off-the-shelf. Every piece resolves the room it lives in."],
  ["Quality Assurance", "Snagging, punch lists and third-party checks at each stage."],
  ["After Sales Support", "Two-year care programme after handover — as standard."],
];

function WhyUsPage() {
  return (
    <div>
      <section className="mx-auto max-w-[1600px] px-6 pt-40 md:px-10 md:pt-56">
        <p className="text-xs uppercase tracking-[0.4em] text-accent">Why Aalayas</p>
        <h1 className="mt-8 max-w-[16ch] font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92] text-ink">
          <SplitWords text="Ten reasons" />
          <br />
          <em className="not-italic text-accent"><SplitWords text="clients stay." /></em>
        </h1>
      </section>

      <section className="mx-auto mt-24 max-w-[1600px] px-6 md:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {reasons.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 4) * 0.05}>
              <div className="group flex h-full items-start gap-8 rounded-3xl border border-ink/10 bg-cream p-10 transition hover:-translate-y-1 hover:border-accent hover:shadow-[0_30px_60px_-30px_rgba(23,23,23,0.35)]">
                <span className="font-display text-4xl text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-3xl text-ink">{t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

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
