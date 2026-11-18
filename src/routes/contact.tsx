import { useEffect } from "react";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { ConsultationForm } from "@/components/site/ConsultationForm";

function ContactPage() {
  useEffect(() => {
    const element = document.getElementById("consultation-form");
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, []);

  return (
    <div>
      <section className="mx-auto max-w-[1600px] px-6 pt-24 md:px-10 md:pt-32 border-b border-accent/30 pb-16">
        <p className="text-xs uppercase tracking-[0.4em] text-accent">Contact</p>
        <h1 className="mt-8 max-w-[18ch] font-display text-[clamp(3rem,9vw,9rem)] leading-[1.25] text-ink">
          <SplitWords text="Let&apos;s design" /><br />
          <em className="not-italic text-accent"><SplitWords text="something enduring." /></em>
        </h1>
      </section>

      <section className="mx-auto mt-16 grid max-w-[1600px] gap-16 px-6 pb-24 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5 space-y-12">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.4em] text-accent">Studio</p>
            <p className="mt-4 font-display text-3xl text-ink leading-tight">Vishnu Apartment, A 101, LT Rd, Babhai Naka,<br />Borivali West, Mumbai, Maharashtra 400092</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[10px] uppercase tracking-[0.4em] text-accent">Direct</p>
            <ul className="mt-4 space-y-2 font-display text-2xl text-ink">
              <li><a className="hover:text-accent" href="mailto:aalayainteriors@gmail.com">aalayainteriors@gmail.com</a></li>
              <li><a className="hover:text-accent" href="tel:+919920057794">+91 99200 57794</a></li>
              <li><a className="hover:text-accent" href="tel:+918828032205">+91 88280 32205</a></li>
              <li><a className="hover:text-accent" href="https://wa.me/918828032205">WhatsApp</a></li>
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-[10px] uppercase tracking-[0.4em] text-accent">Studio hours</p>
            <p className="mt-4 text-lg text-ink">Monday — Saturday · 11:00 — 18:00</p>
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

        <div id="consultation-form" className="md:col-span-7">
          <Reveal>
            <ConsultationForm variant="page" />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
