import { useRef, useState } from "react";

const services = ["Residential", "Villa", "Apartment", "Office", "Hospitality", "Retail", "Turnkey", "Other"];
const budgets = ["Under ₹25L", "₹25L – ₹1Cr", "₹1Cr – ₹5Cr", "₹5Cr +"];

const EMAILJS_SERVICE_ID = "service_4350cep";
const EMAILJS_PUBLIC_KEY = "vKOZOWtPD8KNYvH4G";
const EMAILJS_TEMPLATE_CONTACT = "template_6x2eqpp"; // studio notification
const EMAILJS_TEMPLATE_AUTOREPLY = "template_937j3uv"; // reply to user
const STUDIO_EMAIL = "aalayainteriors@gmail.com";

export type ConsultationFormProps = {
  variant?: "page" | "dialog";
  onSubmitted?: () => void;
};

type Status = "idle" | "sending" | "sent" | "error";

export function ConsultationForm({ variant = "page", onSubmitted }: ConsultationFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = formRef.current;
    if (!form) return;

    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const city = String(fd.get("city") || "").trim();
    const service = String(fd.get("service") || "").trim();
    const budget = String(fd.get("budget") || "").trim();
    const message = String(fd.get("message") || "").trim();

    if (!name || !email) {
      setStatus("error");
      setErrorMsg("Please share your name and email.");
      return;
    }

    const params = {
      name,
      from_name: name,
      to_name: name,
      email,
      from_email: email,
      reply_to: email,
      user_email: email,
      to_email: STUDIO_EMAIL,
      phone: phone || "—",
      city: city || "—",
      service: service || "—",
      budget: budget || "—",
      message: message || "—",
      time: new Date().toLocaleString(),
      year: new Date().getFullYear().toString(),
    };

    setStatus("sending");
    setErrorMsg("");

    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_CONTACT, params, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });
      // Autoreply — do not block success on this
      try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_AUTOREPLY, params, {
          publicKey: EMAILJS_PUBLIC_KEY,
        });
      } catch (autoErr) {
        console.warn("Autoreply failed", autoErr);
      }
      setStatus("sent");
      form.reset();
      onSubmitted?.();
    } catch (err) {
      console.error("EmailJS send failed", err);
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again or email us directly.");
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className={
        variant === "page"
          ? "glass rounded-3xl p-8 md:p-12"
          : "px-6 py-8 md:px-10 md:py-8"
      }
    >
      <p className="text-[10px] uppercase tracking-[0.4em] text-accent">Book a consultation</p>
      <h2 className={variant === "dialog" ? "mt-3 font-display text-2xl text-ink md:text-3xl" : "mt-4 font-display text-3xl text-ink md:text-4xl"}>
        Tell us about the project.
      </h2>
      <p className="mt-2 max-w-xl text-sm text-muted-foreground">
        Share a few details and our studio will respond within one working day.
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

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-4 rounded-full bg-ink px-8 py-4 text-xs uppercase tracking-[0.3em] text-cream transition hover:bg-accent hover:text-ink disabled:opacity-60"
        >
          {status === "sending"
            ? "Sending…"
            : status === "sent"
            ? "Thank you — we'll be in touch"
            : "Send enquiry"}
          <span className="transition group-hover:translate-x-1">→</span>
        </button>
        {status === "sent" && (
          <p className="text-xs uppercase tracking-[0.28em] text-accent">
            A confirmation is on its way to your inbox.
          </p>
        )}
        {status === "error" && (
          <p className="text-xs uppercase tracking-[0.28em] text-destructive">{errorMsg}</p>
        )}
      </div>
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
