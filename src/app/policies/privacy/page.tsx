import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Privacy Policy — Voyageer",
  description:
    "Voyageer privacy policy: data collection practices, CCPA compliance, Do Not Sell My Info rights, data retention, third-party sharing, and GDPR considerations.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="section-padding">
      <div className="container-max">
        <div className="prose-policy">
          <h1>Privacy Policy</h1>

          <p>
            {siteConfig.company.legalName} ("Voyageer," "we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at {siteConfig.url}, make a purchase, or otherwise interact with our services. Please read this Privacy Policy carefully. If you do not agree with the terms of this Privacy Policy, please do not access the site.
          </p>

          <h2>Information We Collect</h2>
          <h3>Personal Information You Provide</h3>
          <p>We collect personal information that you voluntarily provide to us when you:</p>
          <ul>
            <li>
              <strong>Name:</strong> When you create an account, place an order, or contact customer support.
            </li>
            <li>
              <strong>Email address:</strong> For order confirmations, account registration, newsletter subscriptions, and customer support communications.
            </li>
            <li>
              <strong>Shipping and billing address:</strong> When you place an order or update your account information.
            </li>
            <li>
              <strong>Phone number:</strong> For order updates, delivery notifications, and customer support purposes.
            </li>
            <li>
              <strong>Payment information:</strong> Credit card number, expiration date, and billing details. We do not store full credit card numbers on our servers — payment data is processed securely through our third-party payment processors.
            </li>
          </ul>

          <h3>Information We Collect Automatically</h3>
          <p>
            When you visit our website, we automatically collect certain information about your device and browsing activity, including:
          </p>
          <ul>
            <li>IP address and browser type</li>
            <li>Pages visited and time spent on each page</li>
            <li>Referring website and search terms</li>
            <li>Approximate location based on IP address</li>
            <li>Device identifiers and cookie data</li>
          </ul>

          <h2>How We Use Your Information</h2>
          <p>We use the information we collect for the following purposes:</p>
          <ul>
            <li>Processing and fulfilling orders, including shipping and returns</li>
            <li>Communicating with you about your orders, account, and customer support inquiries</li>
            <li>Sending promotional emails and marketing communications (you may opt out at any time)</li>
            <li>Improving our website, products, and services through analytics and user feedback</li>
            <li>Detecting and preventing fraud, unauthorized transactions, and other security issues</li>
            <li>Complying with legal obligations and enforcing our terms and policies</li>
          </ul>

          <h2>Data Retention</h2>
          <p>
            We retain your personal information for as long as your account is active or as necessary to provide our services. We also retain information as needed to comply with legal obligations, resolve disputes, and enforce our agreements. Order-related information (including payment records) is typically retained for 7 years for tax and accounting purposes. Marketing preferences and non-essential data are deleted upon your request or after a period of inactivity.
          </p>

          <h2>How We Share Your Information</h2>
          <p>We do not sell your personal information. We may share your information with the following categories of third parties:</p>
          <ul>
            <li>
              <strong>Service providers:</strong> Payment processors, shipping carriers, email service providers, and analytics providers who perform services on our behalf.
            </li>
            <li>
              <strong>Legal authorities:</strong> When required by law, court order, or government regulation, or to protect our rights, property, or safety.
            </li>
            <li>
              <strong>Business transfers:</strong> In connection with a merger, acquisition, reorganization, or sale of assets, your information may be transferred as part of that transaction.
            </li>
            <li>
              <strong>Marketing partners:</strong> With your consent, we may share limited information with trusted marketing partners to deliver relevant advertisements. You may opt out at any time.
            </li>
          </ul>

          <h2>Cookies and Tracking Technologies</h2>
          <p>
            We use cookies and similar tracking technologies to enhance your browsing experience and analyze website traffic. For detailed information about the cookies we use and how to manage them, please see our <a href="/policies/cookie">Cookie Policy</a>.
          </p>

          <h2>California Consumer Privacy Act (CCPA) Compliance</h2>
          <p>
            If you are a California resident, you have certain rights under the California Consumer Privacy Act (CCPA), as amended by the California Privacy Rights Act (CPRA). These rights include:
          </p>
          <ul>
            <li>
              <strong>The right to know:</strong> You may request disclosure of the categories and specific pieces of personal information we collect, use, disclose, and sell about you.
            </li>
            <li>
              <strong>The right to delete:</strong> You may request that we delete your personal information, subject to certain exceptions.
            </li>
            <li>
              <strong>The right to correct:</strong> You may request that we correct inaccurate personal information about you.
            </li>
            <li>
              <strong>The right to opt out of sale or sharing:</strong> You may opt out of the "sale" or "sharing" of your personal information. We do not sell your personal information as defined under CCPA. For more information, see the "Do Not Sell My Info" section below.
            </li>
            <li>
              <strong>The right to non-discrimination:</strong> We will not discriminate against you for exercising any of your CCPA rights.
            </li>
          </ul>
          <p>
            To exercise any of these rights, please contact us at {siteConfig.company.email} or by mail at {siteConfig.company.addressLine1}, {siteConfig.company.addressLine2}. We will verify your identity before processing your request and respond within 45 days, as required by law.
          </p>

          <div id="do-not-sell">
            <h2>Do Not Sell My Info</h2>
            <p>
              Under the CCPA, California residents have the right to opt out of the "sale" or "sharing" of their personal information. While Voyageer does not sell your personal information for monetary consideration, certain data sharing practices (such as sharing data with advertising partners for targeted advertising) may be considered a "sale" or "sharing" under California law.
            </p>
            <p>
              <strong>To exercise your right to opt out:</strong>
            </p>
            <ul>
              <li>Email us at {siteConfig.company.email} with the subject line "Do Not Sell My Info" and include your name and email address.</li>
              <li>Mail a written request to {siteConfig.company.legalName}, {siteConfig.company.addressLine1}, {siteConfig.company.addressLine2}, Attn: Privacy Officer.</li>
              <li>Enable the "Global Privacy Control" (GPC) signal in your browser — we honor GPC signals as an opt-out request.</li>
            </ul>
            <p>
              Once we receive your opt-out request, we will process it within 15 business days. You will not need to create an account with us to exercise your opt-out rights. If you use an authorized agent to submit a request on your behalf, we may require written permission signed by you.
            </p>
            <p>
              You may submit a new opt-out request at any time. If you have previously opted out and wish to allow the sale or sharing of your information again, please contact us.
            </p>
          </div>

          <h2>General Data Protection Regulation (GDPR)</h2>
          <p>
            If you are a resident of the European Economic Area (EEA), the United Kingdom, or Switzerland, you have certain rights under the GDPR, including:
          </p>
          <ul>
            <li>The right to access your personal data</li>
            <li>The right to rectification of inaccurate or incomplete data</li>
            <li>The right to erasure ("right to be forgotten")</li>
            <li>The right to restrict or object to processing</li>
            <li>The right to data portability</li>
            <li>The right to withdraw consent at any time</li>
          </ul>
          <p>
            We process personal data based on your consent, our legitimate business interests, and the performance of a contract. To exercise your GDPR rights, please contact us at {siteConfig.company.email}. We will respond to your request within 45 days. If you believe we have not complied with GDPR requirements, you have the right to lodge a complaint with your local data protection authority.
          </p>

          <h2>Children Under 13</h2>
          <p>
            Our website and services are not directed to children under the age of 13, and we do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us at {siteConfig.company.email}. We will take steps to delete such information promptly upon verification.
          </p>

          <h2>Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, use, or disclosure. These measures include SSL encryption for data transmission, secure payment processing, access controls, and regular security assessments. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
          </p>

          <h2>Your Choices</h2>
          <ul>
            <li>
              <strong>Marketing emails:</strong> You may unsubscribe from promotional emails by clicking the "unsubscribe" link in any marketing email or by contacting us at {siteConfig.company.email}.
            </li>
            <li>
              <strong>Cookies:</strong> You may manage cookies through your browser settings. See our <a href="/policies/cookie">Cookie Policy</a> for details.
            </li>
            <li>
              <strong>Account information:</strong> You may update or correct your account information by logging into your account or contacting us.
            </li>
          </ul>

          <h2>Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated" date at the bottom of this page. We will notify you of material changes by posting the new policy on this page or by sending you an email. We encourage you to review this page periodically.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy or our data practices, please contact us:
          </p>
          <p>
            {siteConfig.company.legalName}<br />
            {siteConfig.company.addressLine1}<br />
            {siteConfig.company.addressLine2}<br />
            Email: {siteConfig.company.email}<br />
            Phone: {siteConfig.company.phone}
          </p>

          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", marginTop: "3rem" }}>
            Last updated: August 6, 2026
          </p>
        </div>
      </div>
    </div>
  );
}
