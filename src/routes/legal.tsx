import { createFileRoute } from "@tanstack/react-router";
import { Logo } from "@/components/amawi/Sections";

export const Route = createFileRoute("/legal")({
  head: () => ({
    meta: [
      { title: "Privacy & Terms | Amawi" },
      { name: "description", content: "Read Amawi's privacy policy and terms of service." },
      { name: "robots", content: "index, follow" },
    ],
  }),
  component: LegalPage,
});

function LegalPage() {
  return (
    <div className="amawi-site legal-page font-sans text-foreground antialiased">
      <header className="legal-header">
        <div className="page-wrap legal-header-inner">
          <Logo />
          <a href="/" className="legal-back-link">Back to Amawi <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main className="legal-main page-wrap">
        <div className="legal-intro">
          <p className="legal-eyebrow">THE IMPORTANT DETAILS</p>
          <h1>Privacy &amp; terms.</h1>
          <p>Clear, straightforward information about using Amawi’s website and getting in touch with our team.</p>
          <p className="legal-updated">Last updated: 25 December 2026</p>
        </div>

        <section id="privacy" className="legal-section" aria-labelledby="privacy-title">
          <p className="legal-section-number">01 / PRIVACY</p>
          <h2 id="privacy-title">Privacy policy</h2>
          <p className="legal-lead">Your information belongs to you. We aim to handle it carefully, use it only for clear purposes, and explain what happens when you interact with this website.</p>

          <h3>Information you share</h3>
          <p>If you contact Amawi by email, phone or WhatsApp, we receive the details and message you choose to share. We use that information to respond, discuss your enquiry and continue the conversation you initiated.</p>

          <h3>Website and device information</h3>
          <p>When you visit the website, our hosting and infrastructure providers may process basic technical information needed to deliver, secure and maintain the site, such as request details, browser information and diagnostic logs.</p>

          <h3>Theme preference</h3>
          <p>The website can store your light or dark mode choice in your browser’s local storage so it can remember your preference on a later visit. This preference stays in your browser and is not needed to use the site.</p>

          <h3>How information is used</h3>
          <p>We use information to reply to enquiries, communicate about potential work, operate and protect the website, and meet applicable legal obligations. We do not sell your personal information.</p>

          <h3>Service providers and external links</h3>
          <p>Our website relies on service providers to host and deliver it. Those providers may process technical information as part of providing their services. Links to third-party websites, products and social platforms are governed by their own privacy practices; please review their policies before sharing information with them.</p>

          <h3>Retention and your choices</h3>
          <p>We keep communications for as long as reasonably needed to respond, maintain relevant business records or meet legal requirements. You can contact us to ask about personal information you have shared with us, or to request its correction or deletion where applicable law allows.</p>

          <h3>Children</h3>
          <p>This website is intended for a general audience and is not designed to knowingly collect personal information from children. If you believe a child has shared personal information with us, please contact us.</p>

          <h3>Changes to this policy</h3>
          <p>We may update this policy when our website or practices change. The latest version will always be published on this page with its updated date.</p>

          <p className="legal-contact">Privacy questions? Email <a href="mailto:amawi.team@zohomail.com">amawi.team@zohomail.com</a>.</p>
        </section>

        <section id="terms" className="legal-section" aria-labelledby="terms-title">
          <p className="legal-section-number">02 / TERMS</p>
          <h2 id="terms-title">Terms of service</h2>
          <p className="legal-lead">By accessing this website, you agree to use it responsibly and in line with these terms. If you do not agree, please do not use the website.</p>

          <h3>About this website</h3>
          <p>Amawi is a technology company based in Kigali, Rwanda. This website introduces our company, work and products and provides ways to contact us. Information on the site is general information and may change as our work develops.</p>

          <h3>Using the website</h3>
          <p>You agree not to misuse the website, interfere with its operation or security, attempt unauthorised access, introduce malicious code, or use the website in a way that violates applicable law or the rights of others.</p>

          <h3>Intellectual property</h3>
          <p>Unless stated otherwise, the website’s text, visual identity, graphics, design and other materials belong to Amawi or are used with permission. You may view and share links to the website for personal and informational purposes. You must not reproduce, modify, distribute or commercially exploit our materials without prior written permission.</p>

          <h3>Product information and third-party services</h3>
          <p>Product names, descriptions, previews and links are provided for information. Products may be changed, unavailable or operated under separate terms. Third-party websites and services are independent of Amawi, and we are not responsible for their content, availability or practices.</p>

          <h3>Enquiries and working together</h3>
          <p>Sending an enquiry through our contact details does not create a client, employment, partnership or other contractual relationship. Any project or service engagement will be governed by a separate written agreement accepted by the relevant parties.</p>

          <h3>Availability and liability</h3>
          <p>We work to keep the website available and information useful, but we do not guarantee uninterrupted access, error-free operation or that every detail will always be current. To the extent permitted by applicable law, Amawi is not liable for indirect or consequential loss arising from use of, or inability to use, this website.</p>

          <h3>Changes and applicable law</h3>
          <p>We may update the website or these terms from time to time. The updated version takes effect when published here. These terms are subject to the applicable laws of Rwanda, without limiting any mandatory rights that may apply to you.</p>

          <p className="legal-contact">Questions about these terms? Email <a href="mailto:amawi.team@zohomail.com">amawi.team@zohomail.com</a>.</p>
        </section>
      </main>

      <footer className="legal-bottom page-wrap">
        <span>© 2026 Amawi. All rights reserved.</span>
        <a href="/">Return to homepage <span aria-hidden="true">↗</span></a>
      </footer>
    </div>
  );
}
