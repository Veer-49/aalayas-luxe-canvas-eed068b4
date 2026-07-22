import { createFileRoute } from "@tanstack/react-router";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Aalayas Design Studio" },
      { name: "description", content: "Book a consultation with Aalayas. Studio address, phone, WhatsApp and appointment booking." },
      { property: "og:title", content: "Contact — Aalayas" },
      { property: "og:description", content: "Start your project with Aalayas Design Studio." },
    ],
  }),
  component: ContactPage,
});

const services = ["Residential", "Villa", "Apartment", "Office", "Hospitality", "Retail", "Turnkey", "Other"];
const budgets = ["Under ₹25L", "₹25L – ₹1Cr", "₹1Cr – ₹5Cr", "₹5Cr +"];

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div>
      <section className="mx-auto max-w-[1600px] px-6 pt-40 md:px-10 md:pt-56">
        <p className="text-xs uppercase tracking-[0.4em] text-accent">Contact</p>
        <h1 className="mt-8 max-w-[18ch] font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92] text-ink">
          <SplitWords text="Let&apos;s design" /><br />
          <em className="not-italic text-accent"><SplitWords text="something enduring." /></em>
        </h1>
      </section>

      <section className="mx-auto mt-24 grid max-w-[1600px] gap-16 px-6 pb-40 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5 space-y-12">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.4em] text-accent">Studio</p>
            <p className="mt-4 font-display text-3xl text-ink leading-tight">Borivali West,<br />Mumbai</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[10px] uppercase tracking-[0.4em] text-accent">Direct</p>
            <ul className="mt-4 space-y-2 font-display text-2xl text-ink">
              <li><a className="hover:text-accent" href="mailto:aalayainteriors@gmail.com">aalayainteriors@gmail.com</a></li>
              <li><a className="hover:text-accent" href="tel:+919920057794">+91 99200 57794</a></li>
              <li><a className="hover:text-accent" href="https://wa.me/918108746640">WhatsApp</a></li>
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-[10px] uppercase tracking-[0.4em] text-accent">Studio hours</p>
            <p className="mt-4 text-lg text-ink">Monday — Saturday · 10:00 — 19:00</p>
            <p className="mt-1 text-sm text-muted-foreground">Sunday by appointment.</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-6 aspect-[4/3] overflow-hidden rounded-3xl border border-ink/10">
              <iframe
                title="Studio location"
                className="h-full w-full grayscale"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.839598123456!2d72.8633633!3d19.2331844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b129079bffff:0xca238e6530e528e9!2sAalaya+Designs+and+interiors!5e0!3m2!1sen!2sin!4v1716278400000!5m2!1sen!2sin"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-7">
          <Reveal>
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="glass rounded-3xl p-8 md:p-12"
            >
              <p className="text-[10px] uppercase tracking-[0.4em] text-accent">Book a consultation</p>
              <h2 className="mt-4 font-display text-3xl text-ink md:text-4xl">Tell us about the project.</h2>

              <div className="mt-10 grid gap-6 md:grid-cols-2">
                <Field label="Name" name="name" />
                <Field label="Email" name="email" type="email" />
                <Field label="Phone" name="phone" />
                <Field label="City" name="city" />
              </div>

              <div className="mt-8">
                <p className="text-[10px] uppercase tracking-[0.35em] text-ink/60">Service</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {services.map((s) => (
                    <label key={s} className="cursor-pointer">
                      <input type="radio" name="service" className="peer sr-only" />
                      <span className="rounded-full border border-ink/20 px-4 py-2 text-xs uppercase tracking-[0.28em] text-ink transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream hover:border-ink">{s}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <p className="text-[10px] uppercase tracking-[0.35em] text-ink/60">Budget</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {budgets.map((s) => (
                    <label key={s} className="cursor-pointer">
                      <input type="radio" name="budget" className="peer sr-only" />
                      <span className="rounded-full border border-ink/20 px-4 py-2 text-xs uppercase tracking-[0.28em] text-ink transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream hover:border-ink">{s}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.35em] text-ink/60">A little about the project</span>
                  <textarea rows={4} className="mt-3 w-full resize-none border-b border-ink/25 bg-transparent py-3 text-lg text-ink outline-none placeholder:text-ink/30 focus:border-accent" placeholder="Site, timeline, references you love…" />
                </label>
              </div>

              <button className="group mt-10 inline-flex items-center gap-4 rounded-full bg-ink px-8 py-4 text-xs uppercase tracking-[0.3em] text-cream transition hover:bg-accent hover:text-ink">
                {sent ? "Thank you — we'll be in touch" : "Send enquiry"}
                <span className="transition group-hover:translate-x-1">→</span>
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.35em] text-ink/60">{label}</span>
      <input
        type={type}
        name={name}
        className="mt-3 w-full border-b border-ink/25 bg-transparent py-3 text-lg text-ink outline-none focus:border-accent"
      />
    </label>
  );
}
