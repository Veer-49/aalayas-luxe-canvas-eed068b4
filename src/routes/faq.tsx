import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import helpImage from "@/assets/help.png";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Aalayas Interior Design Mumbai | Common Questions Answered" },
      { name: "description", content: "Frequently asked questions about Aalayas interior design services, process, pricing, turnkey solutions, and more. Get answers to common queries about residential and commercial interiors." },
      { name: "keywords", content: "interior design FAQ, interior design questions, turnkey interior solutions FAQ, interior design process Mumbai, interior design pricing, Aalayas FAQ" },
      { name: "author", content: "Aalaya Designs & Interiors" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "FAQ — Aalayas Interior Design Mumbai" },
      { property: "og:description", content: "Find answers to common questions about our interior design services, process, and pricing." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aalayas.com/faq" },
      { property: "og:site_name", content: "Aalayas Design Studio" },
      { property: "og:image", content: "/og-faq.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "FAQ — Aalayas Interior Design Mumbai" },
      { name: "twitter:description", content: "Find answers to common questions about our interior design services, process, and pricing." },
      { name: "twitter:image", content: "/og-faq.jpg" },
    ],
  }),
  component: FAQPage,
});

const faqs = [
  {
    q: "What services does Aalaya Designs & Interiors offer?",
    a: "We provide end-to-end interior design and turnkey solutions for residential, commercial, retail, and healthcare spaces. Our services include space planning, concept development, 3D visualization, material selection, project management, and complete execution—from initial consultation to final handover."
  },
  {
    q: "Do you offer turnkey interior solutions?",
    a: "Yes. Our turnkey services cover every stage of the project, including design, civil work, carpentry, electrical, plumbing, false ceiling, painting, custom furniture, material procurement, installation, and final styling. We manage the entire process under one dedicated team to ensure a seamless experience."
  },
  {
    q: "Which locations do you serve?",
    a: "We primarily undertake projects across Mumbai and surrounding regions. We also accept projects in other cities based on the project scope and requirements."
  },
  {
    q: "How does your design process work?",
    a: "Our process begins with an initial consultation and site assessment, followed by concept development, space planning, material selection, 3D visualization, detailed drawings, project execution, quality inspections, and final handover."
  },
  {
    q: "Can I customize the design according to my preferences?",
    a: "Absolutely. Every project is uniquely designed to reflect your lifestyle, functional requirements, aesthetic preferences, and budget. We believe every space should be a true reflection of its owner."
  },
  {
    q: "Do you work within a client's budget?",
    a: "Yes. We understand the importance of budget planning. Our team recommends suitable design solutions, materials, and finishes that achieve the best balance between quality, functionality, and investment."
  },
  {
    q: "How long does an interior project usually take?",
    a: "Project timelines vary depending on the size, scope, and complexity of the project. Once the design is finalized, we provide a detailed project schedule with clear milestones and an estimated completion timeline."
  },
  {
    q: "Do you provide 3D designs before execution?",
    a: "Yes. We provide detailed layouts and realistic 3D visualizations that allow you to visualize your space before execution begins, ensuring complete clarity and confidence in the design."
  },
  {
    q: "Do you handle material procurement?",
    a: "Yes. We source and coordinate all approved materials, finishes, furniture, lighting, fixtures, and accessories through our trusted network of vendors, ensuring quality and timely delivery."
  },
  {
    q: "Will I have a dedicated point of contact?",
    a: "Yes. Every project is assigned a dedicated project manager who serves as your single point of contact, ensuring smooth communication, regular updates, and efficient coordination throughout the project."
  },
  {
    q: "How do I get started with Aalaya?",
    a: "Simply contact us through our website, phone, or email to schedule an initial consultation. We'll understand your requirements, discuss your vision, and recommend the most suitable approach for your project."
  },
  {
    q: "How can I request a quotation?",
    a: "You can submit an enquiry through our website or contact us directly by phone or email. After understanding your project requirements, we will prepare a detailed and customized quotation."
  },
  {
    q: "Do you undertake renovation projects?",
    a: "Yes. We undertake both renovation projects and new interior developments for residential, commercial, retail, and healthcare spaces."
  },
  {
    q: "Can you design a single room instead of an entire property?",
    a: "Yes. Whether you require the design of a single room, an apartment, a villa, an office, or an entire commercial property, our services are tailored to suit your specific needs."
  },
  {
    q: "Is the site visit free?",
    a: "No. The initial site visit is chargeable. During the visit, our design team evaluates the site conditions, understands your requirements, discusses your vision, and provides professional recommendations that form the foundation of the design process. The applicable site visit charges will be communicated at the time of booking."
  },
  {
    q: "What makes Aalaya Designs & Interiors different?",
    a: "With 16+ years of experience, Aalaya Designs & Interiors has built a reputation for delivering thoughtfully designed, high-quality interior spaces. Our expertise, combined with a thorough understanding of the latest design trends and regular visits to global design exhibitions and industry showcases, enables us to bring innovative ideas and contemporary solutions to every project. Backed by skilled professionals, premium craftsmanship, transparent communication, and seamless turnkey execution, we create interiors that are timeless, functional, and tailored to each client's vision."
  }
];

function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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

      <section className="mx-auto mt-20 max-w-[1600px] px-6 md:px-10 pb-40">
        <Reveal>
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-8 space-y-4">
              {faqs.map((faq, index) => (
                <Reveal key={index} delay={index * 0.03}>
                  <div className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-cream p-8 transition-all duration-300 hover:shadow-xl hover:shadow-ink/10 hover:border-accent/30">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <button
                      onClick={() => setOpenIndex(openIndex === index ? null : index)}
                      className="relative w-full text-left"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-lg text-ink transition-colors group-hover:text-accent">
                          {faq.q}
                        </h3>
                        <svg className="h-6 w-6 flex-shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </div>
                      <div className={`mt-4 overflow-hidden transition-all duration-500 ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="md:col-span-4">
              <Reveal delay={0.3}>
                <div className="sticky top-10 space-y-6">
                  <div className="overflow-hidden rounded-2xl">
                    <img src={helpImage} alt="Help" className="h-full w-full object-cover" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-display text-2xl text-ink">Still having questions?</h3>
                    <p className="text-sm text-muted-foreground">
                      Can't find what you're looking for? Our team is here to help you with any queries about our services, process, or your project.
                    </p>
                    <Link
                      to="/contact"
                      search={{ scrollTo: undefined }}
                      className="inline-flex items-center gap-3 border border-ink/20 px-6 py-3 text-xs uppercase tracking-[0.3em] text-ink transition hover:bg-ink hover:text-cream"
                    >
                      Get in touch
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
