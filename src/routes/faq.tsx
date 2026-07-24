import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Aalayas" },
      { name: "description", content: "Frequently asked questions about Aalaya Designs & Interiors services, process, and pricing." },
      { property: "og:title", content: "FAQ — Aalayas" },
      { property: "og:description", content: "Find answers to common questions about our interior design services." },
    ],
  }),
  component: FAQPage,
});

const faqs = [
  {
    q: "What services do you offer?",
    a: "We offer residential and commercial interior design, turnkey execution, space planning, design consultation, and project management services."
  },
  {
    q: "What is your typical project timeline?",
    a: "Project timelines vary based on scope and complexity. Residential projects typically range from 2-6 months, while commercial projects may take longer."
  },
  {
    q: "Do you work outside Mumbai?",
    a: "Yes, we undertake projects across India. For projects outside Mumbai, travel and accommodation costs may apply."
  },
  {
    q: "What is your payment structure?",
    a: "Our standard payment schedule is 30% advance, 50% at 50% completion, and 20% before final handover. This can be customized based on project requirements."
  },
  {
    q: "Do you provide 3D renders?",
    a: "Yes, we provide detailed 3D renders and visualizations as part of our design process to help you visualize your space before execution."
  },
  {
    q: "Can you work with my existing furniture?",
    a: "Absolutely. We can incorporate your existing furniture and pieces into the new design, creating a cohesive look that respects your preferences."
  }
];

function FAQPage() {
  return (
    <div>
      <section className="relative overflow-hidden pt-40 md:pt-56">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Help</p>
          <h1 className="mt-8 max-w-[20ch] font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92] text-ink">
            Frequently<br />
            <em className="not-italic text-accent">Asked Questions</em>
          </h1>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-[1000px] px-6 md:px-10 pb-40">
        <Reveal>
          <div className="space-y-8">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-ink/10 pb-8">
                <h2 className="font-display text-xl text-ink mb-3">{faq.q}</h2>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
