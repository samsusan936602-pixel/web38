import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Accessibility Statement — Voyageer",
  description:
    "Voyageer accessibility statement: WCAG 2.1 AA commitment, measures taken, third-party content, and how to report accessibility issues.",
};

export default function AccessibilityStatementPage() {
  return (
    <div className="section-padding">
      <div className="container-max">
        <div className="prose-policy">
          <h1>Accessibility Statement</h1>

          <p>
            {siteConfig.company.legalName} ("Voyageer," "we," "us," or "our") is committed to making our website at {siteConfig.url} accessible to all users, including those with disabilities. We believe that everyone should have equal access to the products, information, and services we offer online. This Accessibility Statement describes our ongoing efforts to ensure digital accessibility.
          </p>

          <h2>Our Commitment</h2>
          <p>
            We strive to ensure that our website conforms to the Web Content Accessibility Guidelines (WCAG) version 2.1, Level AA, as published by the World Wide Web Consortium (W3C) Web Accessibility Initiative (WAI). These guidelines explain how to make web content more accessible to people with a wide range of disabilities, including visual, auditory, physical, cognitive, and neurological disabilities.
          </p>
          <p>
            While we work toward full WCAG 2.1 Level AA conformance, we recognize that accessibility is an ongoing process and that there may be areas of our website that do not yet fully meet these standards. We are continuously improving our website to enhance accessibility.
          </p>

          <h2>Measures We Have Taken</h2>
          <p>
            To ensure digital accessibility, we have implemented the following measures:
          </p>
          <ul>
            <li>
              <strong>Semantic HTML:</strong> Our website uses semantic HTML markup to provide meaningful structure, enabling assistive technologies such as screen readers to navigate content effectively.
            </li>
            <li>
              <strong>Keyboard navigation:</strong> All interactive elements — including links, buttons, forms, and menus — are operable using a keyboard alone, without requiring a mouse.
            </li>
            <li>
              <strong>Alt text for images:</strong> Product images and content images include descriptive alternative text where appropriate. Decorative images are marked appropriately to be ignored by assistive technologies.
            </li>
            <li>
              <strong>Color contrast:</strong> We design our website to meet WCAG 2.1 Level AA color contrast ratios, ensuring that text is readable for users with low vision or color vision deficiencies.
            </li>
            <li>
              <strong>Form labels and instructions:</strong> All form fields are associated with descriptive labels, and error messages provide clear instructions for correction.
            </li>
            <li>
              <strong>Resizable text:</strong> Our website supports browser-level text resizing and zoom up to 200% without loss of content or functionality.
            </li>
            <li>
              <strong>Consistent navigation:</strong> Navigation menus and page structures are consistent across the site to reduce cognitive load.
            </li>
            <li>
              <strong>Focus indicators:</strong> Visible focus indicators are provided for all interactive elements when navigated via keyboard.
            </li>
            <li>
              <strong>Heading hierarchy:</strong> Pages use a logical heading structure (h1, h2, h3, etc.) to facilitate navigation via screen reader heading commands.
            </li>
            <li>
              <strong>Accessibility testing:</strong> We regularly test our website using both automated accessibility testing tools and manual review, including testing with assistive technologies such as screen readers.
            </li>
          </ul>

          <h2>Third-Party Content</h2>
          <p>
            Our website incorporates content and functionality from third-party providers, including payment processors, shipping calculators, social media widgets, and analytics tools. While we select vendors who are committed to accessibility, we do not have full control over the accessibility of third-party content. We work with our third-party providers to encourage accessibility compliance, but some third-party elements may not fully conform to WCAG 2.1 Level AA standards.
          </p>
          <p>
            If you encounter an accessibility issue with third-party content on our website, please contact us and we will work with the third party to address the issue or provide an alternative means of access to the information or functionality.
          </p>

          <h2>Compatibility with Assistive Technologies</h2>
          <p>
            We aim to ensure compatibility with commonly used assistive technologies, including:
          </p>
          <ul>
            <li>Screen readers (e.g., NVDA, JAWS, VoiceOver)</li>
            <li>Screen magnification software (e.g., ZoomText)</li>
            <li>Speech recognition software (e.g., Dragon NaturallySpeaking)</li>
            <li>Operating system accessibility features (e.g., high contrast mode, reduced motion)</li>
          </ul>
          <p>
            We test our website across major browsers, including Chrome, Firefox, Safari, and Edge, on both desktop and mobile platforms.
          </p>

          <h2>Known Limitations</h2>
          <p>
            Despite our efforts, there may be some limitations to accessibility on our website. Currently known limitations include:
          </p>
          <ul>
            <li>
              Some older blog posts or help articles may not fully conform to current accessibility standards. We are working to remediate these over time.
            </li>
            <li>
              Some third-party embedded content (such as product review widgets or video players) may have accessibility limitations beyond our direct control.
            </li>
            <li>
              Certain dynamic content updates (such as real-time inventory updates) may not always announce changes to assistive technologies as promptly as we would like.
            </li>
          </ul>
          <p>
            We are actively working to address these limitations and will update this statement as improvements are made.
          </p>

          <h2>Feedback and Reporting Accessibility Issues</h2>
          <p>
            We welcome your feedback on the accessibility of our website. If you encounter any accessibility barriers, have difficulty using any part of our website, or have suggestions for improvement, please let us know. You can contact us by:
          </p>
          <ul>
            <li>
              <strong>Email:</strong> {siteConfig.company.email} — please include "Accessibility" in the subject line and describe the issue, including the page URL and the assistive technology you are using.
            </li>
            <li>
              <strong>Phone:</strong> {siteConfig.company.phone}
            </li>
            <li>
              <strong>Mail:</strong> {siteConfig.company.legalName}, {siteConfig.company.addressLine1}, {siteConfig.company.addressLine2}, Attn: Accessibility Team
            </li>
          </ul>
          <p>
            We aim to respond to accessibility feedback within 2 business days and work to resolve identified issues as quickly as possible. If you require an alternative format for any content on our website, please contact us and we will make every reasonable effort to provide it.
          </p>

          <h2>Accessibility Coordinator</h2>
          <p>
            {siteConfig.company.legalName} has designated an accessibility coordinator responsible for overseeing our digital accessibility efforts. The accessibility coordinator works with our design, development, and content teams to ensure accessibility is integrated into all aspects of our website.
          </p>

          <h2>Continuous Improvement</h2>
          <p>
            Accessibility is an ongoing commitment, not a one-time achievement. We regularly review our website, train our team on accessibility best practices, and stay informed about evolving standards and technologies. As we add new features and content, we design and test them with accessibility in mind from the outset.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about this Accessibility Statement or our accessibility efforts, please contact us:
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
