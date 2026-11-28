import type { Metadata } from "next";
import Link from "next/link";

import LegalPage from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy — NotTooBad OÜ",
  description: "How NotTooBad OÜ processes personal data on n2bad.com.",
};

export default function Privacy() {
  return (
    <LegalPage
      label="Privacy policy"
      title="Privacy"
      titleAlt="Policy"
      updated="28 November 2026"
    >
      <p>
        This policy explains which personal data we process when you visit
        n2bad.com or contact us, why we do it and which rights you have under
        the EU General Data Protection Regulation (GDPR). In short: this
        website does not use cookies, analytics or tracking of any kind.
      </p>

      <h2>1. Controller</h2>
      <p>
        NotTooBad OÜ, Pärnu mnt 186, 11314 Tallinn, Estonia, registry code
        17610576.
        <br />
        E-mail: <a href="mailto:hello@n2bad.com">hello@n2bad.com</a>
      </p>
      <p>
        We are not required to appoint a data protection officer. For any
        privacy question, please write to the address above.
      </p>

      <h2>2. Hosting and server logs</h2>
      <p>
        This website is a static site delivered by Cloudflare, Inc., 101
        Townsend St., San Francisco, CA 94107, USA (&ldquo;Cloudflare&rdquo;),
        through its content delivery network. When you open a page, your
        browser automatically sends technical data that Cloudflare processes
        on our behalf to deliver the site and protect it against attacks:
      </p>
      <ul>
        <li>IP address</li>
        <li>date and time of the request</li>
        <li>requested page or file and the referring URL</li>
        <li>browser type, operating system and language settings</li>
      </ul>
      <p>
        <strong>Legal basis:</strong> Art. 6(1)(f) GDPR. Our legitimate
        interest is the secure, stable and fast delivery of the website. We
        do not combine this data with other sources or use it to identify
        you. Log data is kept by Cloudflare only for a short period for
        security and operational purposes and then deleted.
      </p>
      <p>
        Cloudflare acts as our processor under a data processing agreement.
        Data may be transferred to the USA. Cloudflare is certified under the
        EU-U.S. Data Privacy Framework, and the EU Standard Contractual
        Clauses additionally apply. More information:{" "}
        <a
          href="https://www.cloudflare.com/privacypolicy/"
          target="_blank"
          rel="noopener noreferrer"
        >
          cloudflare.com/privacypolicy
        </a>
        .
      </p>

      <h2>3. Contact by e-mail</h2>
      <p>
        If you e-mail us, we process your e-mail address, your name if you
        provide it, and the content of your message to answer your request
        and, where relevant, to prepare or carry out a project with you.
      </p>
      <p>
        <strong>Legal basis:</strong> Art. 6(1)(b) GDPR where your request
        relates to a contract or pre-contractual steps, otherwise Art.
        6(1)(f) GDPR (our legitimate interest in answering enquiries).
      </p>
      <p>
        Our e-mail is hosted by Zoho Corporation B.V., Beneluxlaan 4B, 3527 HT
        Utrecht, Netherlands, in its EU data centre, as our processor. We
        delete correspondence once it is no longer needed, unless statutory
        retention periods apply — for example, business correspondence
        relating to accounting records is kept for seven years under the
        Estonian Accounting Act.
      </p>

      <h2>4. Fonts, cookies and tracking</h2>
      <p>
        All fonts are served from our own server; no connection to Google
        Fonts or any other font service is made. We use no analytics tools,
        no advertising or social media plugins, and we set no cookies. See
        our{" "}
        <Link href="/cookies">cookies policy</Link> for details.
      </p>

      <h2>5. Recipients</h2>
      <p>
        Apart from the processors named above, we do not share your data with
        third parties unless we are legally obliged to do so. We do not sell
        personal data and do not use it for automated decision-making or
        profiling.
      </p>

      <h2>6. Your rights</h2>
      <p>Under the GDPR you have the right to:</p>
      <ul>
        <li>access the personal data we hold about you (Art. 15)</li>
        <li>have inaccurate data corrected (Art. 16)</li>
        <li>have your data deleted (Art. 17)</li>
        <li>restrict processing (Art. 18)</li>
        <li>receive your data in a portable format (Art. 20)</li>
        <li>
          object at any time to processing based on our legitimate interests
          (Art. 21)
        </li>
      </ul>
      <p>
        To exercise these rights, simply write to{" "}
        <a href="mailto:hello@n2bad.com">hello@n2bad.com</a>.
      </p>
      <p>
        You also have the right to lodge a complaint with a supervisory
        authority. Our lead authority is the Estonian Data Protection
        Inspectorate (Andmekaitse Inspektsioon), Tatari 39, 10134 Tallinn,{" "}
        <a
          href="https://www.aki.ee"
          target="_blank"
          rel="noopener noreferrer"
        >
          aki.ee
        </a>
        . You may also contact the authority in your country of residence or
        work.
      </p>

      <h2>7. Changes</h2>
      <p>
        We update this policy when our website or the law changes. The
        current version is always available on this page.
      </p>
    </LegalPage>
  );
}
