import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Aalayas Interior Design Mumbai | Data Protection" },
      { name: "description", content: "Privacy policy for Aalaya Designs & Interiors Mumbai. Learn how we collect, use, and protect your personal information when you use our interior design services or website." },
      { name: "keywords", content: "privacy policy, data protection, personal information, interior design privacy, Aalayas privacy policy, data security Mumbai" },
      { name: "author", content: "Aalaya Designs & Interiors" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Privacy Policy — Aalayas Interior Design Mumbai" },
      { property: "og:description", content: "Our privacy policy and data protection practices for interior design services." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aalayas.com/privacy" },
      { property: "og:site_name", content: "Aalayas Design Studio" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Privacy Policy — Aalayas Interior Design Mumbai" },
      { name: "twitter:description", content: "Our privacy policy and data protection practices." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div>
      <section className="relative overflow-hidden pt-40 md:pt-56">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Legal</p>
          <h1 className="mt-8 max-w-[20ch] font-display text-[clamp(3rem,9vw,9rem)] leading-[0.92] text-ink">
            Privacy<br />
            <em className="not-italic text-accent">Policy</em>
          </h1>
          <p className="mt-6 text-sm text-muted-foreground">Last Updated: July 2026</p>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-[1000px] px-6 md:px-10 pb-40">
        <Reveal>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-ink">
              At <strong>Aalaya Designs & Interiors</strong>, we are committed to protecting your privacy and handling your personal information with transparency and care. This Privacy Policy explains how we collect, use, store, and safeguard the information you share when you visit our website or contact us regarding our services.
            </p>

            <div className="mt-12 space-y-12">
              <section>
                <h2 className="font-display text-2xl text-ink mb-4">Information We Collect</h2>
                <p className="text-muted-foreground mb-4">When you submit an enquiry through our website, schedule a consultation, or contact us, we may collect:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Full Name</li>
                  <li>Email Address</li>
                  <li>Phone Number</li>
                  <li>Project Location</li>
                  <li>Property Type</li>
                  <li>Project Requirements</li>
                  <li>Budget or Timeline (if voluntarily shared)</li>
                  <li>Any additional information included in your message</li>
                </ul>
                <p className="text-muted-foreground mt-4 mb-4">When you browse our website, certain technical information may also be collected automatically, including:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>IP Address</li>
                  <li>Browser Type</li>
                  <li>Device Information</li>
                  <li>Operating System</li>
                  <li>Pages Visited</li>
                  <li>Time Spent on the Website</li>
                  <li>Referral Source</li>
                  <li>General analytics information through cookies or similar technologies</li>
                </ul>
                <p className="text-muted-foreground mt-4">This information helps us improve our website and understand how visitors interact with our content.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">How We Use Your Information</h2>
                <p className="text-muted-foreground mb-4">We use the information you provide to:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Respond to your enquiries</li>
                  <li>Schedule consultations and site visits</li>
                  <li>Prepare quotations and project proposals</li>
                  <li>Deliver our interior design and turnkey services</li>
                  <li>Communicate regarding your project</li>
                  <li>Improve our website and customer experience</li>
                  <li>Maintain business records</li>
                  <li>Comply with applicable legal obligations</li>
                </ul>
                <p className="text-muted-foreground mt-4">We only collect information necessary to provide our services and communicate with you effectively.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">Cookies & Analytics</h2>
                <p className="text-muted-foreground mb-4">Our website may use cookies and analytics tools to:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Improve website functionality</li>
                  <li>Understand visitor behaviour</li>
                  <li>Analyse website performance</li>
                  <li>Enhance your browsing experience</li>
                </ul>
                <p className="text-muted-foreground mt-4">You may disable cookies through your browser settings. Some website features may function differently if cookies are disabled.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">Information Sharing</h2>
                <p className="text-muted-foreground mb-4">We respect your privacy. Your personal information is <strong>never sold, rented, or traded</strong>.</p>
                <p className="text-muted-foreground mb-4">Information may only be shared when necessary with:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Project contractors or vendors involved in your project</li>
                  <li>Website hosting and technology providers</li>
                  <li>Email communication providers</li>
                  <li>Legal or regulatory authorities where required by law</li>
                </ul>
                <p className="text-muted-foreground mt-4">All such parties are expected to protect your information appropriately.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">Data Security</h2>
                <p className="text-muted-foreground mb-4">We implement reasonable technical and organisational measures to protect your information from:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Unauthorised access</li>
                  <li>Loss or theft</li>
                  <li>Misuse</li>
                  <li>Alteration</li>
                  <li>Unauthorised disclosure</li>
                </ul>
                <p className="text-muted-foreground mt-4">While we strive to protect your information, no method of internet transmission or electronic storage is completely secure.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">Data Retention</h2>
                <p className="text-muted-foreground mb-4">We retain personal information only for as long as necessary to:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Respond to enquiries</li>
                  <li>Complete projects</li>
                  <li>Maintain project records</li>
                  <li>Meet legal, accounting, or regulatory requirements</li>
                </ul>
                <p className="text-muted-foreground mt-4">When information is no longer required, it is securely deleted or anonymised where appropriate.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">Third-Party Services</h2>
                <p className="text-muted-foreground mb-4">Our website may include links or integrations with third-party platforms such as:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>WhatsApp</li>
                  <li>Google Maps</li>
                  <li>Social Media Platforms</li>
                  <li>Email Service Providers</li>
                </ul>
                <p className="text-muted-foreground mt-4">These services operate under their own privacy policies. We encourage you to review their policies before providing personal information.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">Your Rights</h2>
                <p className="text-muted-foreground mb-4">Subject to applicable laws, you may request to:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Update your details</li>
                  <li>Request deletion of your information where legally permitted</li>
                  <li>Withdraw consent for future communications</li>
                </ul>
                <p className="text-muted-foreground mt-4">To exercise any of these rights, please contact us using the details below.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">Children's Privacy</h2>
                <p className="text-muted-foreground">Our website and services are intended for individuals aged 18 years or older. We do not knowingly collect personal information from children.</p>
              </section>

              <section>
                <h2 className="font-display text-2xl text-ink mb-4">Changes to This Privacy Policy</h2>
                <p className="text-muted-foreground">We may update this Privacy Policy from time to time to reflect changes in our services, website functionality, or legal requirements. Any updates will be published on this page with the revised "Last Updated" date.</p>
              </section>

              <section className="mt-16 pt-8 border-t border-ink/10">
                <h2 className="font-display text-2xl text-ink mb-6">Contact Us</h2>
                <p className="text-muted-foreground mb-4">If you have any questions regarding this Privacy Policy or how your personal information is handled, please contact us.</p>
                <div className="space-y-2 text-muted-foreground">
                  <p className="font-display text-lg text-ink">Aalaya Designs & Interiors</p>
                  <p><strong>Address</strong></p>
                  <p>A-1, Vishnu Apartment, L.T. Road, Babhai Naka, Borivali (West), Mumbai – 400092</p>
                  <p className="mt-4"><strong>Phone</strong></p>
                  <p>+91 99200 57794</p>
                  <p className="mt-4"><strong>Email</strong></p>
                  <p>aalayainteriors@gmail.com</p>
                </div>
              </section>

              <section className="mt-12 pt-8 border-t border-ink/10">
                <p className="font-display text-xl text-ink">Your Trust Matters</p>
                <p className="text-muted-foreground mt-4">Every conversation, enquiry, and project begins with trust. At <strong>Aalaya Designs & Interiors</strong>, we are committed to protecting your information while delivering thoughtful design, transparent communication, and exceptional service.</p>
              </section>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
