import { createFileRoute } from "@tanstack/react-router";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { openConsultation } from "@/components/site/consultationStore";
import residential from "@/assets/home/residential.png";
import commercial from "@/assets/home/commercial.png";
import retail from "@/assets/home/retail.png";
import healthcare from "@/assets/home/healthcare.png";
import execution from "@/assets/home/execution.png";
import r28 from "@/assets/residential/28.jpeg";
import c15 from "@/assets/commercial/15.jpeg";
import c25 from "@/assets/commercial/25.jpeg";
import c26 from "@/assets/commercial/26.jpeg";
import c6 from "@/assets/commercial/6.jpeg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Aalaya Interior Design Mumbai | Residential, Commercial & Turnkey" },
      { name: "description", content: "Complete interior design services by Aalaya Mumbai - residential interiors, commercial offices, retail spaces, healthcare facilities, and end-to-end turnkey execution solutions." },
      { name: "keywords", content: "interior design services Mumbai, residential interior design, commercial interior design, retail interior design, healthcare interior design, turnkey interior solutions, office interior design, villa interior design" },
      { name: "author", content: "Aalaya Designs & Interiors" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Services — Aalaya Interior Design Mumbai" },
      { property: "og:description", content: "From concept to keys — residential, commercial, retail, healthcare and turnkey interior design services." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aalaya.com/services" },
      { property: "og:site_name", content: "Aalaya Design Studio" },
      { property: "og:image", content: "/og-services.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Services — Aalaya Interior Design Mumbai" },
      { name: "twitter:description", content: "From concept to keys — residential, commercial, retail, healthcare and turnkey interior design services." },
      { name: "twitter:image", content: "/og-services.jpg" },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    id: "01",
    title: "Residential Interiors",
    description: "We design homes that reflect your lifestyle while balancing aesthetics, comfort, and functionality. From contemporary apartments to luxurious villas, every space is thoughtfully planned and meticulously crafted to create a home that feels timeless.",
    services: ["Apartments", "Villas", "Bedrooms", "Living Rooms", "Modular Kitchens", "Dining Areas", "Home Offices", "Space Planning"],
    image: r28
  },
  {
    id: "02",
    title: "Commercial Interiors",
    description: "We create inspiring workplaces that enhance productivity, strengthen brand identity, and deliver exceptional user experiences. Every commercial space is designed to combine efficiency, flexibility, and sophisticated aesthetics.",
    services: ["Corporate Offices", "Co-working Spaces", "Executive Cabins", "Conference Rooms", "Reception Areas", "Workstations", "Collaborative Spaces"],
    image: c25
  },
  {
    id: "03",
    title: "Retail Interiors",
    description: "Our retail designs transform stores into engaging customer experiences. By combining strategic layouts, premium finishes, and brand-focused interiors, we create environments that attract customers and encourage meaningful interactions.",
    services: ["Retail Stores", "Luxury Showrooms", "Brand Experience Centres", "Display Spaces", "Product Showcase Areas", "Customer Lounges"],
    image: c15
  },
  {
    id: "04",
    title: "Healthcare Interiors",
    description: "We design healthcare environments that prioritize patient comfort, operational efficiency, and regulatory standards. Every space is carefully planned to create a calm, hygienic, and functional experience for patients, staff, and visitors.",
    services: ["Clinics", "Diagnostic Centres", "Hospitals", "MRI & Imaging Facilities", "Consultation Rooms", "Waiting Areas", "Reception Spaces"],
    image: c26
  },
  {
    id: "05",
    title: "Turnkey Execution",
    description: "From concept to completion, our turnkey execution service manages every aspect of your interior project under one roof. We coordinate planning, procurement, construction, and final installation to ensure exceptional quality, timely delivery, and a seamless client experience.",
    services: ["Civil Work", "Carpentry", "Electrical Work", "Plumbing", "False Ceiling", "Painting & Finishes", "Custom Furniture", "Site Supervision", "Project Management", "Final Styling & Handover"],
    image: c6
  }
];

function ServicesPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  return (
    <div>
      <section className="mx-auto max-w-[1600px] px-6 pt-24 md:px-10 md:pt-32 border-b border-accent/30 pb-16">
        <p className="text-xs uppercase tracking-[0.4em] text-accent">Services</p>
        <h1 className="mt-8 max-w-[16ch] font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92] text-ink">
          <SplitWords text="Every Space." />
          <br />
          <em className="not-italic text-accent"><SplitWords text="One Standard of Excellence." /></em>
        </h1>
      </section>

      <section className="mx-auto mt-16 max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
        <Reveal className="mb-16 border-b border-ink/15 pb-8">
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Services We Offer</p>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] text-ink">
            Complete <em className="not-italic text-accent">Design Solutions</em>
          </h2>
          <p className="mt-6 max-w-2xl text-sm text-muted-foreground md:text-base">
            From concept development and interior design to architecture, project management, and turnkey execution, we deliver complete design solutions tailored to every space and every client.
          </p>
        </Reveal>

        {/* Desktop - Horizontal Expandable Cards */}
        <div className="hidden md:flex h-[600px] gap-2">
          {services.map((service, index) => {
            const isHovered = hoveredIndex === index;
            const flexWidth = isHovered ? 3 : 1;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                animate={{ flex: flexWidth }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="relative h-full cursor-pointer overflow-hidden rounded-3xl border border-ink/20 bg-ink"
                style={{ willChange: "flex" }}
              >
                {/* Background Image */}
                <motion.img
                  src={service.image}
                  alt={service.title}
                  initial={{ opacity: 0.4, scale: 1 }}
                  animate={{ 
                    opacity: isHovered ? 1 : 0.4,
                    scale: isHovered ? 1.08 : 1
                  }}
                  transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                
                {/* Dark Overlay */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/50 to-ink/30"
                  animate={{ opacity: isHovered ? 0.7 : 0.9 }}
                  transition={{ duration: 0.8 }}
                />

                {/* Content */}
                <div className="relative h-full p-8 flex flex-col">
                  {/* Header - Always Visible */}
                  <div className="mb-auto">
                    <motion.span 
                      className="block font-display text-2xl italic text-accent mb-2"
                      animate={{ y: isHovered ? -8 : 0 }}
                      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                    >
                      {service.id}
                    </motion.span>
                    <motion.h3 
                      className="font-display text-3xl text-bone leading-tight"
                      animate={{ y: isHovered ? -8 : 0 }}
                      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                    >
                      {service.title}
                    </motion.h3>
                  </div>

                  {/* Arrow - Always Visible */}
                  <motion.div
                    className="mb-auto"
                    animate={{ 
                      rotate: isHovered ? 45 : 0,
                      x: isHovered ? 8 : 0
                    }}
                    transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-bone/30 text-bone text-xl">
                      ↗
                    </span>
                  </motion.div>

                  {/* Expanded Content - Only on Hover */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="mt-8"
                      >
                        <motion.p 
                          className="text-bone/80 text-base leading-relaxed mb-6"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.15 }}
                        >
                          {service.description}
                        </motion.p>
                        
                        <motion.div 
                          className="mb-6"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.2 }}
                        >
                          <p className="text-xs uppercase tracking-[0.35em] text-accent mb-3">Services Include</p>
                          <ul className="space-y-2">
                            {service.services.map((s, i) => (
                              <motion.li
                                key={s}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, delay: 0.25 + i * 0.05 }}
                                className="flex items-center gap-3 text-sm text-bone/70"
                              >
                                <span className="h-1 w-1 rounded-full bg-accent" />
                                {s}
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile - Vertical Accordion */}
        <div className="md:hidden space-y-4">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setHoveredIndex(hoveredIndex === index ? null : index)}
              className="relative cursor-pointer overflow-hidden rounded-3xl border border-ink/20 bg-ink"
            >
              {/* Background Image */}
              <motion.img
                src={service.image}
                alt={service.title}
                initial={{ opacity: 0.4, scale: 1 }}
                animate={{ 
                  opacity: hoveredIndex === index ? 1 : 0.4,
                  scale: hoveredIndex === index ? 1.08 : 1
                }}
                transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              
              {/* Dark Overlay */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/50 to-ink/30"
                animate={{ opacity: hoveredIndex === index ? 0.7 : 0.9 }}
                transition={{ duration: 0.8 }}
              />

              {/* Content */}
              <div className="relative p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="block font-display text-xl italic text-accent mb-2">{service.id}</span>
                    <h3 className="font-display text-2xl text-bone leading-tight">{service.title}</h3>
                  </div>
                  <motion.span
                    animate={{ rotate: hoveredIndex === index ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-bone/30 text-bone"
                  >
                    ↗
                  </motion.span>
                </div>

                <AnimatePresence>
                  {hoveredIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <p className="text-bone/80 text-sm leading-relaxed mb-4 mt-4">
                        {service.description}
                      </p>
                      
                      <div className="mb-4">
                        <p className="text-xs uppercase tracking-[0.35em] text-accent mb-3">Services Include</p>
                        <ul className="space-y-2">
                          {service.services.map((s) => (
                            <li key={s} className="flex items-center gap-3 text-sm text-bone/70">
                              <span className="h-1 w-1 rounded-full bg-accent" />
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        <Reveal className="mt-24 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-lg font-display text-2xl text-ink md:text-3xl">
            Have a brief in mind? Let&apos;s see if we&apos;re the right studio for it.
          </p>
          <button
            onClick={openConsultation}
            className="inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-xs uppercase tracking-[0.3em] text-cream hover:bg-accent hover:text-ink transition"
          >
            Book a consultation →
          </button>
        </Reveal>
      </section>
    </div>
  );
}
