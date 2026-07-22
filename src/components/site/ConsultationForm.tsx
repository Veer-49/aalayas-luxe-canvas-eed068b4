import { useState } from "react";

const services = ["Residential", "Villa", "Apartment", "Office", "Hospitality", "Retail", "Turnkey", "Other"];
const budgets = ["Under ₹25L", "₹25L – ₹1Cr", "₹1Cr – ₹5Cr", "₹5Cr +"];

export type ConsultationFormProps = {
  variant?: "page" | "dialog";
  onSubmitted?: () => void;
};

export function ConsultationForm({ variant = "page", onSubmitted }: ConsultationFormProps) {
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        onSubmitted?.();
      }}
      className={
        variant === "page"
          ? "glass rounded-3xl p-8 md:p-12"
          : "p-8 md:p-10"
      }
    >
      <p className="text-[10px] uppercase tracking-[0.4em] text-accent">Book a consultation</p>
      <h2 className="mt-4 font-display text-3xl text-ink md:text-4xl">Tell us about the project.</h2>
      <p className="mt-3 max-w-xl text-sm text-muted-foreground">
        Share a few details and our studio will respond within one working day to schedule your consultation.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" />
        <Field label="City" name="city" />
      </div>

      <div className="mt-8">
        <p className="text-[10px] uppercase tracking-[0.35em] text-ink/60">Service</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {services.map((s) => (
            <label key={s} className="cursor-pointer">
              <input type="radio" name="service" value={s} className="peer sr-only" />
              <span className="rounded-full border border-ink/20 px-4 py-2 text-xs uppercase tracking-[0.28em] text-ink transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream hover:border-ink">
                {s}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <p className="text-[10px] uppercase tracking-[0.35em] text-ink/60">Budget</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {budgets.map((s) => (
            <label key={s} className="cursor-pointer">
              <input type="radio" name="budget" value={s} className="peer sr-only" />
              <span className="rounded-full border border-ink/20 px-4 py-2 text-xs uppercase tracking-[0.28em] text-ink transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream hover:border-ink">
                {s}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <label className="block">
          <span className="text-[10px] uppercase tracking-[0.35em] text-ink/60">A little about the project</span>
          <textarea
            rows={4}
            name="message"
            maxLength={1000}
            className="mt-3 w-full resize-none border-b border-ink/25 bg-transparent py-3 text-lg text-ink outline-none placeholder:text-ink/30 focus:border-accent"
            placeholder="Site, timeline, references you love…"
          />
        </label>
      </div>

      <button
        type="submit"
        className="group mt-10 inline-flex items-center gap-4 rounded-full bg-ink px-8 py-4 text-xs uppercase tracking-[0.3em] text-cream transition hover:bg-accent hover:text-ink"
      >
        {sent ? "Thank you — we'll be in touch" : "Send enquiry"}
        <span className="transition group-hover:translate-x-1">→</span>
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.35em] text-ink/60">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        maxLength={255}
        className="mt-3 w-full border-b border-ink/25 bg-transparent py-3 text-lg text-ink outline-none focus:border-accent"
      />
    </label>
  );
}
