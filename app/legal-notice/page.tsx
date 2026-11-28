import type { Metadata } from "next";

import LegalPage from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Legal notice — NotTooBad OÜ",
  description: "Company information and legal notice of NotTooBad OÜ.",
};

export default function LegalNotice() {
  return (
    <LegalPage
      label="Legal notice"
      title="Legal"
      titleAlt="Notice"
      updated="28 November 2026"
    >
      <p>
        Information pursuant to § 4 of the Estonian Information Society
        Services Act (Infoühiskonna teenuse seadus) and Article 5 of Directive
        2000/31/EC on electronic commerce.
      </p>

      <h2>Service provider</h2>
      <dl>
        <dt>Company</dt>
        <dd>NotTooBad OÜ (private limited company)</dd>
        <dt>Registered address</dt>
        <dd>
          Pärnu mnt 186
          <br />
          11314 Tallinn
          <br />
          Estonia
        </dd>
        <dt>Commercial register</dt>
        <dd>Estonian Commercial Register (e-Äriregister)</dd>
        <dt>Registry code</dt>
        <dd>17610576</dd>
        <dt>Management board</dt>
        <dd>Sebastian Becker</dd>
        <dt>E-mail</dt>
        <dd>
          <a href="mailto:hello@n2bad.com">hello@n2bad.com</a>
        </dd>
        <dt>VAT</dt>
        <dd>The company is currently not registered for VAT.</dd>
      </dl>

      <h2>Responsible for content</h2>
      <p>
        Sebastian Becker, member of the management board, address as above.
      </p>

      <h2>Liability for content</h2>
      <p>
        We create the content of this website with care, but we cannot
        guarantee that it is accurate, complete or up to date. The content is
        for general information about our services and does not constitute
        an offer or professional advice.
      </p>

      <h2>Liability for links</h2>
      <p>
        This website may contain links to websites of third parties. We have
        no influence over their content and accept no responsibility for it.
        The respective provider or operator is always responsible for the
        content of linked pages. If we become aware of any unlawful content,
        we will remove the link without delay.
      </p>

      <h2>Copyright</h2>
      <p>
        All content on this website — texts, designs, images, videos and the
        NTB logo — is the property of NotTooBad OÜ or used with permission of
        the respective rights holders. Any use beyond what copyright law
        allows requires our prior written consent. Client names, logos and
        trademarks mentioned belong to their respective owners.
      </p>
    </LegalPage>
  );
}
