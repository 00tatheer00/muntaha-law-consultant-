import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { firm, fullAddress } from "@/lib/site";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = pageMeta({
  title: "Privacy Notice",
  description: `How ${firm.name} handles the personal information you share through this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Notice" href="/privacy" intro="How we handle the information you share with us through this website.">
      <div>
        <h2>What we collect</h2>
        <p>When you send an inquiry through this website we receive the details you enter:</p>
        <ul>
          <li>your name and email address;</li>
          <li>your phone or WhatsApp number, if you provide it;</li>
          <li>the practice area you select and the message you write;</li>
          <li>the page the form was sent from and your browser type, to help us prevent abuse.</li>
        </ul>
      </div>
      <div>
        <h2>How we use it</h2>
        <p>
          We use this information only to respond to your inquiry, to assess whether we can act for you, and to keep a record of our correspondence. We do not sell your information or use it for marketing lists.
        </p>
      </div>
      <div>
        <h2>Confidentiality and storage</h2>
        <p>
          Inquiries are accessible only to the firm. They are stored with service providers that host our website and database on our behalf, under appropriate security controls. We keep inquiries only as long as needed for the purposes above or as required by law and professional obligations.
        </p>
      </div>
      <div>
        <h2>Your choices</h2>
        <p>
          You may ask us to access, correct or delete the information you have sent us by emailing <a href={`mailto:${firm.email}`}>{firm.email}</a>.
        </p>
      </div>
      <div>
        <h2>Contact</h2>
        <p>
          {firm.name}, {fullAddress}.
        </p>
      </div>
    </LegalPage>
  );
}
