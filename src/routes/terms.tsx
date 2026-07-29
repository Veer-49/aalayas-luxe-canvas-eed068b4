import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Aalayas Interior Design Mumbai | Service Policies" },
      { name: "description", content: "Terms and conditions for Aalaya Designs & Interiors Mumbai interior design services. Read our policies on services, payments, warranties, project timelines, and more." },
      { name: "keywords", content: "terms and conditions, interior design terms, service agreement, payment terms, interior design policies, Aalayas terms, project terms Mumbai" },
      { name: "author", content: "Aalaya Designs & Interiors" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Terms & Conditions — Aalayas Interior Design Mumbai" },
      { property: "og:description", content: "Our terms and conditions for interior design services including payments, warranties, and project policies." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aalayas.com/terms" },
      { property: "og:site_name", content: "Aalayas Design Studio" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Terms & Conditions — Aalayas Interior Design Mumbai" },
      { name: "twitter:description", content: "Our terms and conditions for interior design services." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div>
      <section className="relative overflow-hidden pt-40 md:pt-56">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Legal</p>
          <h1 className="mt-8 max-w-[20ch] font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92] text-ink">
            Terms &<br />
            <em className="not-italic text-accent">Conditions</em>
          </h1>
          <p className="mt-6 text-sm text-muted-foreground">Last Updated: July 2026</p>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-[1000px] px-6 md:px-10 pb-40">
        <Reveal>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-ink">
              Welcome to Aalaya Designs & Interiors. By engaging our services or using our website, you agree to the following Terms & Conditions.
            </p>

            <div className="mt-12 space-y-12">
              <section>
                <h2 className="font-display text-2xl text-ink mb-4">1. Scope of Services</h2>
                <p className="text-muted-foreground mb-4">Aalaya Designs & Interiors provides professional services including but not limited to:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Residential Interior Design</li>
                  <li>Commercial Interior Design</li>
                  <li>Retail Interior Design</li>
                  <li>Healthcare Interior Design</li>
                  <li>Turnkey Interior Execution</li>
                  <li>Space Planning</li>
                  <li>Design Consultation</li>
                  <li>Project Management</li>
                </ul>
                <p className="text-muted-foreground mt-4">The exact scope of work shall be defined in the approved quotation or agreement.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">2. Project Proposal & Acceptance</h2>
                <p className="text-muted-foreground mb-4">All quotations are valid for the period mentioned in the proposal.</p>
                <p className="text-muted-foreground mb-4">Work will commence only after:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Proposal approval</li>
                  <li>Signed agreement (if applicable)</li>
                  <li>Receipt of the initial advance payment</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">3. Payment Terms</h2>
                <p className="text-muted-foreground mb-4">Unless otherwise agreed in writing, the payment schedule shall be:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>30% before commencement of the project</li>
                  <li>50% upon approximately 50% completion of the project</li>
                  <li>20% upon completion and before final handover</li>
                </ul>
                <p className="text-muted-foreground mt-4">Applicable taxes shall be charged separately where required by law.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">4. Project Timeline</h2>
                <p className="text-muted-foreground mb-4">Estimated timelines are provided based on the project scope.</p>
                <p className="text-muted-foreground mb-4">Project schedules may be affected by:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Client approval delays</li>
                  <li>Material availability</li>
                  <li>Vendor delays</li>
                  <li>Site conditions</li>
                  <li>Force majeure events</li>
                </ul>
                <p className="text-muted-foreground mt-4">Aalaya shall not be held responsible for delays arising from these circumstances.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">5. Client Responsibilities</h2>
                <p className="text-muted-foreground mb-4">The client agrees to:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Provide timely approvals</li>
                  <li>Make scheduled payments</li>
                  <li>Ensure site access when required</li>
                  <li>Communicate changes promptly</li>
                  <li>Supply any required legal permissions</li>
                </ul>
                <p className="text-muted-foreground mt-4">Delays in approvals or payments may impact the project timeline.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">6. Design Revisions</h2>
                <p className="text-muted-foreground">Reasonable design revisions are included during the design stage.</p>
                <p className="text-muted-foreground mt-2">Additional revisions or scope changes requested after approval may incur additional charges and may affect delivery timelines.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">7. Materials & Procurement</h2>
                <p className="text-muted-foreground">Material selection shall be based on approved samples.</p>
                <p className="text-muted-foreground mt-2">Minor variations in colour, texture, grain, or finish may occur due to manufacturing processes and natural materials.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">8. Turnkey Execution</h2>
                <p className="text-muted-foreground">Execution work will be carried out according to approved drawings and specifications.</p>
                <p className="text-muted-foreground mt-2">Any modifications requested after execution begins may result in additional cost and revised completion schedules.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">9. Cancellation & Termination</h2>
                <p className="text-muted-foreground mb-4">Either party may terminate the project for valid reasons by providing written notice.</p>
                <p className="text-muted-foreground mb-4">Upon termination:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Payment shall be made for all work completed up to the date of termination</li>
                  <li>Materials already ordered or procured shall be chargeable</li>
                  <li>If the client terminates the project, any advance amount paid shall be non-refundable</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">10. Ownership of Designs</h2>
                <p className="text-muted-foreground">All drawings, concepts, layouts, renders, and design documents remain the intellectual property of Aalaya Designs & Interiors until full payment has been received.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">11. Warranty</h2>
                <p className="text-muted-foreground mb-4">Where applicable, workmanship warranty shall be provided for execution completed by Aalaya.</p>
                <p className="text-muted-foreground mb-4">Warranty does not cover:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Normal wear and tear</li>
                  <li>Customer misuse</li>
                  <li>Damage caused by third parties</li>
                  <li>Natural disasters</li>
                  <li>Improper maintenance</li>
                </ul>
                <p className="text-muted-foreground mt-4">Manufacturer warranties shall apply separately to appliances, fittings, and branded products.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">12. Limitation of Liability</h2>
                <p className="text-muted-foreground">Aalaya Designs & Interiors shall not be liable for indirect, incidental, or consequential damages arising from project delays, supplier issues, or circumstances beyond reasonable control.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">13. Website Information</h2>
                <p className="text-muted-foreground">The images, renders, project photographs, and information displayed on this website are for general reference only.</p>
                <p className="text-muted-foreground mt-2">Actual project specifications may differ based on client requirements and site conditions.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">14. Privacy</h2>
                <p className="text-muted-foreground">Personal information shared through our website or during project discussions will be handled in accordance with our Privacy Policy.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">15. Governing Law</h2>
                <p className="text-muted-foreground">These Terms & Conditions shall be governed by the laws of India.</p>
                <p className="text-muted-foreground mt-2">Any disputes shall be subject to the jurisdiction of the competent courts in Mumbai, Maharashtra.</p>
              </section>

              <section className="mt-16 pt-8 border-t border-ink/10">
                <h2 className="font-display text-2xl text-ink mb-6">Contact Information</h2>
                <div className="space-y-2 text-muted-foreground">
                  <p className="font-display text-lg text-ink">Aalaya Designs & Interiors</p>
                  <p>A-1, Vishnu Apartment, L.T. Road, Babhai Naka, Borivali (West), Mumbai – 400092</p>
                  <p>Email: aalayainteriors@gmail.com</p>
                  <p>Phone: +91 99200 57794</p>
                </div>
              </section>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
