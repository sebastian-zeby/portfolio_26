import type { Metadata } from "next";
import Link from "next/link";

import LegalPage from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Cookies policy — NotTooBad OÜ",
  description: "Cookies policy of n2bad.com.",
};

export default function Cookies() {
  return (
    <LegalPage
      label="Cookies policy"
      title="Cookies"
      titleAlt="Policy"
      updated="28 November 2026"
    >
      <h2>We don&apos;t use cookies</h2>
      <p>
        n2bad.com does not set any cookies and does not store anything else on
        your device, such as local storage entries. We use no analytics,
        advertising, social media or other tracking technologies. That is
        why you don&apos;t see a cookie banner here.
      </p>

      <h2>Security cookies from our hosting provider</h2>
      <p>
        Our hosting provider Cloudflare may, in individual cases, set a
        strictly necessary cookie (for example <strong>__cf_bm</strong> or{" "}
        <strong>cf_clearance</strong>) to tell legitimate visitors apart from
        automated attacks. These cookies do not identify you, are not used
        for tracking or marketing and expire after a short time (about 30
        minutes for __cf_bm). As they are strictly necessary to provide the
        website securely, they do not require consent (Art. 5(3) ePrivacy
        Directive); the legal basis is Art. 6(1)(f) GDPR.
      </p>

      <h2>Managing cookies</h2>
      <p>
        You can view and delete cookies at any time in your browser settings
        and block them altogether. The website will still work.
      </p>

      <h2>More information</h2>
      <p>
        Details on how we process data are in our{" "}
        <Link href="/privacy">privacy policy</Link>. Questions? Write to{" "}
        <a href="mailto:hello@n2bad.com">hello@n2bad.com</a>.
      </p>
    </LegalPage>
  );
}
