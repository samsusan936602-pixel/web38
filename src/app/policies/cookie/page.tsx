import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Cookie Policy — Voyageer",
  description:
    "Voyageer cookie policy: essential cookies, analytics cookies, marketing cookies, third-party cookies, and how to manage or disable cookies.",
};

export default function CookiePolicyPage() {
  return (
    <div className="section-padding">
      <div className="container-max">
        <div className="prose-policy">
          <h1>Cookie Policy</h1>

          <p>
            This Cookie Policy explains how {siteConfig.company.legalName} ("Voyageer," "we," "us," or "our") uses cookies and similar tracking technologies on our website at {siteConfig.url}. This policy should be read in conjunction with our <a href="/policies/privacy">Privacy Policy</a>, which explains how we collect and use personal information more broadly.
          </p>

          <h2>What Are Cookies?</h2>
          <p>
            Cookies are small text files placed on your device (computer, tablet, smartphone) by websites you visit. They are widely used to make websites function efficiently and to provide information to website owners. Cookies allow websites to remember your actions and preferences over a period of time, so you do not have to re-enter them every time you visit the site or navigate from one page to another.
          </p>
          <p>
            In addition to cookies, we may also use web beacons (also known as pixel tags or clear GIFs), local storage, and similar technologies that function similarly to cookies. For the purposes of this policy, the term "cookies" refers to all of these technologies.
          </p>

          <h2>Types of Cookies We Use</h2>

          <h3>1. Essential Cookies</h3>
          <p>
            Essential cookies are necessary for our website to function properly. They enable core functionality such as security, network management, accessibility, and shopping cart operation. You cannot disable essential cookies in our website systems — without them, parts of the site will not work.
          </p>
          <ul>
            <li>
              <strong>Shopping cart cookies:</strong> Remember items in your cart as you browse the site.
            </li>
            <li>
              <strong>Authentication cookies:</strong> Keep you logged into your account during your session.
            </li>
            <li>
              <strong>Security cookies:</strong> Protect against fraudulent activity and ensure safe transactions.
            </li>
            <li>
              <strong>Load-balancing cookies:</strong> Ensure the website responds efficiently by distributing traffic across servers.
            </li>
          </ul>

          <h3>2. Analytics Cookies</h3>
          <p>
            Analytics cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This data allows us to improve website performance, identify popular pages, and understand user behavior patterns.
          </p>
          <ul>
            <li>
              <strong>Page view tracking:</strong> Record which pages you visit and how long you stay on each page.
            </li>
            <li>
              <strong>Session tracking:</strong> Count total visits and unique visitors to measure site usage.
            </li>
            <li>
              <strong>Referral tracking:</strong> Identify how you arrived at our site (search engine, direct link, advertisement).
            </li>
            <li>
              <strong>Error tracking:</strong> Identify technical errors and broken links to improve site reliability.
            </li>
          </ul>
          <p>
            We use third-party analytics tools, such as Google Analytics, to process this data. These tools may set their own cookies on your device. We have configured our analytics tools to anonymize IP addresses where possible.
          </p>

          <h3>3. Marketing Cookies</h3>
          <p>
            Marketing cookies are used to deliver advertisements that are relevant to your interests. They may be placed on our site by advertising partners to build a profile of your interests and show you relevant ads on other sites.
          </p>
          <ul>
            <li>
              <strong>Retargeting cookies:</strong> Allow us to show you ads for Voyageer products on other websites after you have visited our site.
            </li>
            <li>
              <strong>Personalization cookies:</strong> Tailor content and ads based on your browsing history and preferences.
            </li>
            <li>
              <strong>Conversion tracking cookies:</strong> Track whether you completed a desired action (such as making a purchase) after clicking on one of our ads.
            </li>
            <li>
              <strong>Frequency capping cookies:</strong> Limit the number of times you see the same advertisement.
            </li>
          </ul>
          <p>
            You can opt out of marketing cookies at any time through your browser settings or by using the opt-out links provided by our advertising partners.
          </p>

          <h2>Third-Party Cookies</h2>
          <p>
            In addition to our own cookies, we use cookies set by third-party service providers. These third parties may place cookies on your device when you interact with our website. The main categories of third-party cookies we use include:
          </p>
          <ul>
            <li>
              <strong>Payment processors:</strong> Our payment gateway providers may set cookies to process transactions securely and detect fraud.
            </li>
            <li>
              <strong>Analytics providers:</strong> Google Analytics and similar tools set cookies to collect usage data.
            </li>
            <li>
              <strong>Advertising networks:</strong> Platforms such as Google Ads and Meta (Facebook) may set cookies to serve and measure advertising.
            </li>
            <li>
              <strong>Shipping carriers:</strong> When tracking shipments, carrier websites may set their own cookies.
            </li>
          </ul>
          <p>
            These third parties manage cookies in accordance with their own privacy policies. We do not control third-party cookies and recommend reviewing their respective privacy policies for more information.
          </p>

          <h2>Cookie Duration</h2>
          <p>
            Cookies are categorized by their lifespan:
          </p>
          <ul>
            <li>
              <strong>Session cookies:</strong> Temporary cookies that expire when you close your browser. They are used for essential functions like maintaining your shopping cart during a visit.
            </li>
            <li>
              <strong>Persistent cookies:</strong> Remain on your device after you close your browser, until they expire or you delete them. They are used for analytics, marketing, and remembering your preferences across sessions.
            </li>
          </ul>

          <h2>How to Manage and Disable Cookies</h2>
          <p>
            You have the right to decide whether to accept or reject cookies. Most web browsers automatically accept cookies, but you can manage your cookie preferences through your browser settings. Here is how to manage cookies in popular browsers:
          </p>
          <ul>
            <li>
              <strong>Google Chrome:</strong> Settings &gt; Privacy and security &gt; Cookies and other site data
            </li>
            <li>
              <strong>Mozilla Firefox:</strong> Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data
            </li>
            <li>
              <strong>Safari:</strong> Preferences &gt; Privacy &gt; Cookies and website data
            </li>
            <li>
              <strong>Microsoft Edge:</strong> Settings &gt; Cookies and site permissions &gt; Cookies and site data
            </li>
          </ul>
          <p>
            You can also delete cookies that have already been set. Note that disabling essential cookies may affect the functionality of our website, particularly the ability to log in, add items to your cart, and complete purchases. Disabling analytics and marketing cookies will not affect core website functionality.
          </p>
          <p>
            Additionally, you may use the following tools to opt out of specific types of tracking:
          </p>
          <ul>
            <li>
              <strong>Google Analytics Opt-out:</strong> Install the Google Analytics Opt-out Browser Add-on to prevent data collection by Google Analytics.
            </li>
            <li>
              <strong>Digital Advertising Alliance:</strong> Visit optout.aboutads.info to opt out of interest-based advertising from participating companies.
            </li>
            <li>
              <strong>Network Advertising Initiative:</strong> Visit optout.networkadvertising.org to opt out of targeted advertising.
            </li>
          </ul>

          <h2>California "Do Not Sell My Info"</h2>
          <p>
            California residents have rights under the CCPA regarding the sale or sharing of personal information, which may include certain data collected via cookies. For information about exercising your "Do Not Sell My Info" rights, please see the relevant section in our <a href="/policies/privacy">Privacy Policy</a>.
          </p>

          <h2>Updates to This Cookie Policy</h2>
          <p>
            We may update this Cookie Policy from time to time to reflect changes in technology, regulation, or our business practices. When we make changes, we will revise the "Last updated" date below. We encourage you to review this page periodically.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about our Cookie Policy, please contact us:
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
