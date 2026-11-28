import type { Metadata } from "next";
import Link from "next/link";

import LegalPage from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of use — NotTooBad OÜ",
  description: "Terms of use of n2bad.com.",
};

export default function Terms() {
  return (
    <LegalPage
      label="Terms of use"
      title="Terms"
      titleAlt="of Use"
      updated="28 November 2026"
    >
      <p>
        These terms apply to the use of the website n2bad.com, operated by
        NotTooBad OÜ, Pärnu mnt 186, 11314 Tallinn, Estonia (see{" "}
        <Link href="/legal-notice">legal notice</Link>). By using the website
        you agree to these terms.
      </p>

      <h2>1. Purpose of the website</h2>
      <p>
        This website presents our company and our design and consulting
        services. Its content is for information only and is not a binding
        offer. Projects are agreed individually in a separate contract; the
        terms of that contract take precedence over these terms of use.
      </p>

      <h2>2. Intellectual property</h2>
      <p>
        All content on this website — including texts, designs, layouts,
        images, videos, the NTB logo and the source code — is protected by
        copyright and other intellectual property rights and belongs to
        NotTooBad OÜ or the respective rights holders. You may view the
        content and print or save individual pages for personal,
        non-commercial use. Any other use, in particular copying,
        distributing, modifying or using content for commercial purposes,
        requires our prior written consent.
      </p>

      <h2>3. No warranty</h2>
      <p>
        We maintain this website with care but provide it &ldquo;as is&rdquo;.
        We do not guarantee that it is always available, free of errors or
        that its content is complete, accurate and up to date. We may change,
        suspend or discontinue the website or any part of it at any time.
      </p>

      <h2>4. Limitation of liability</h2>
      <p>
        We are liable without limitation for damage caused intentionally or
        through gross negligence, and for injury to life, body or health. In
        all other cases, our liability for the use of this free information
        website is excluded to the extent permitted by law.
      </p>

      <h2>5. External links</h2>
      <p>
        Links to third-party websites are provided for convenience. We have
        no control over their content and are not responsible for it.
      </p>

      <h2>6. Privacy</h2>
      <p>
        How we handle personal data is described in our{" "}
        <Link href="/privacy">privacy policy</Link> and{" "}
        <Link href="/cookies">cookies policy</Link>.
      </p>

      <h2>7. Governing law</h2>
      <p>
        These terms are governed by the laws of the Republic of Estonia.
        Mandatory consumer protection rules of the country in which you
        habitually reside remain unaffected. Where permitted by law, the
        courts of Tallinn (Harju County Court) have jurisdiction.
      </p>

      <h2>8. Changes</h2>
      <p>
        We may update these terms from time to time. The version published
        on this page at the time of your visit applies.
      </p>
    </LegalPage>
  );
}
