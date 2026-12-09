import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { firm } from "@/lib/site";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = pageMeta({
  title: "Legal Disclaimer",
  description: `Legal disclaimer for the ${firm.name} website.`,
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPage title="Legal Disclaimer" href="/disclaimer" intro="Please read this disclaimer before relying on any information on this website.">
      <div>
        <h2>General information only</h2>
        <p>
          The content of this website is provided by {firm.name} for general information only. It does not constitute legal advice and should not be relied upon as such. Laws, regulations and the practice of regulatory authorities change over time; you should obtain advice specific to your circumstances before acting.
        </p>
      </div>
      <div>
        <h2>No lawyer–client relationship</h2>
        <p>
          Viewing this website, or contacting the firm through it, does not by itself create a lawyer–client relationship. A relationship is formed only once the firm has agreed in writing to act for you. Please do not send confidential or time-sensitive information until we have confirmed that we can act.
        </p>
      </div>
      <div>
        <h2>No guarantee of outcome</h2>
        <p>
          Descriptions of the firm&apos;s experience and services are not a guarantee or prediction of the outcome of any matter. Every case depends on its own facts and law.
        </p>
      </div>
      <div>
        <h2>External links</h2>
        <p>
          This website may link to third-party websites and services (for example WhatsApp or Google Maps). The firm is not responsible for their content or privacy practices.
        </p>
      </div>
      <div>
        <h2>Contact</h2>
        <p>
          Questions about this disclaimer may be sent to <a href={`mailto:${firm.email}`}>{firm.email}</a>.
        </p>
      </div>
    </LegalPage>
  );
}
