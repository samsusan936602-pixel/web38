import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Terms of Service — Voyageer",
  description:
    "Voyageer terms of service: account responsibilities, intellectual property, limitation of liability, dispute resolution, JAMS arbitration, class action waiver, and Delaware governing law.",
};

export default function TermsOfServicePage() {
  return (
    <div className="section-padding">
      <div className="container-max">
        <div className="prose-policy">
          <h1>Terms of Service</h1>

          <p>
            These Terms of Service ("Terms" or "Agreement") constitute a legally binding agreement between you ("you," "user," or "Customer") and {siteConfig.company.legalName} ("Voyageer," "we," "us," or "our") governing your access to and use of our website at {siteConfig.url} and any services, features, or products offered through the site. By accessing or using our website, you agree to be bound by these Terms. If you do not agree to these Terms, you must not access or use the website.
          </p>

          <h2>1. Eligibility</h2>
          <p>
            You must be at least 18 years of age and legally capable of entering into binding contracts to use our website and make purchases. By using our website, you represent and warrant that you meet these requirements. If you are using the website on behalf of a business entity, you represent that you have the authority to bind that entity to these Terms.
          </p>

          <h2>2. Account Responsibilities</h2>
          <p>
            To access certain features of our website, you may be required to create an account. When you create an account, you agree to:
          </p>
          <ul>
            <li>Provide accurate, current, and complete information about yourself</li>
            <li>Maintain the security of your password and account credentials</li>
            <li>Promptly update your account information if any details change</li>
            <li>Accept responsibility for all activities that occur under your account</li>
            <li>Notify us immediately of any unauthorized use of your account or any other security breach</li>
            <li>Not share your account credentials with any third party</li>
          </ul>
          <p>
            We reserve the right to suspend or terminate your account if we believe your account has been compromised, if you have violated these Terms, or for any other reason at our discretion.
          </p>

          <h2>3. Orders and Purchases</h2>
          <p>
            When you place an order through our website, you are making an offer to purchase the products selected, subject to these Terms. We reserve the right to accept or decline your order at our discretion. If we accept your order, we will send you an order confirmation email. That email constitutes our acceptance of your offer to purchase.
          </p>
          <p>
            All prices are displayed in U.S. dollars and are subject to applicable taxes. We reserve the right to modify prices, products, and availability at any time without prior notice. Payment must be received in full before an order is processed for shipping.
          </p>

          <h2>4. Intellectual Property</h2>
          <p>
            All content on our website — including but not limited to text, graphics, logos, images, product designs, software, and the overall look and feel of the site — is the property of {siteConfig.company.legalName} or its licensors and is protected by U.S. and international intellectual property laws, including copyright, trademark, and patent laws.
          </p>
          <p>
            You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, or otherwise exploit any content from our website without our prior written consent. The "Voyageer" name and logo are trademarks of {siteConfig.company.legalName} and may not be used without our written permission.
          </p>
          <p>
            You may download or print pages from our website for your personal, non-commercial use only, provided that you do not modify any content and retain all copyright and proprietary notices.
          </p>

          <h2>5. Acceptable Use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use our website for any unlawful purpose or in violation of these Terms</li>
            <li>Attempt to gain unauthorized access to our systems, networks, or data</li>
            <li>Interfere with the proper functioning of the website, including introducing viruses, malware, or harmful code</li>
            <li>Scrape, crawl, or use automated tools to extract data from our website without our consent</li>
            <li>Use our website to send unsolicited communications, advertising, or promotional material</li>
            <li>Impersonate another person or entity or misrepresent your affiliation</li>
          </ul>

          <h2>6. Product Information and Disclaimers</h2>
          <p>
            We strive to display our products accurately on our website, including colors, dimensions, and descriptions. However, we cannot guarantee that your electronic display will accurately reflect the actual color or appearance of the product. Product images are for illustrative purposes and may differ slightly from the actual product.
          </p>
          <p>
            Our products are provided "as is" and "as available" without warranties of any kind, either express or implied, to the fullest extent permitted by law. We do not warrant that our products will meet your specific requirements or that they will be error-free, uninterrupted, or free from defects. For warranty coverage on specific products, please see our <a href="/policies/warranty">Warranty Policy</a>.
          </p>

          <h2>7. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by applicable law, {siteConfig.company.legalName}, its officers, directors, employees, agents, affiliates, and licensors shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to lost profits, lost revenue, lost data, or business interruption, arising out of or related to your use of or inability to use our website or products, whether based on warranty, contract, tort (including negligence), or any other legal theory, even if we have been advised of the possibility of such damages.
          </p>
          <p>
            In no event shall our total liability for all claims arising from or related to these Terms or your use of our website or products exceed the total amount you paid to us for the specific product(s) giving rise to the claim. This limitation applies even if any remedy fails of its essential purpose.
          </p>

          <h2>8. Indemnification</h2>
          <p>
            You agree to indemnify, defend, and hold harmless {siteConfig.company.legalName}, its officers, directors, employees, and agents from and against any and all claims, damages, losses, liabilities, costs, and expenses (including reasonable attorneys' fees) arising out of or related to your breach of these Terms, your misuse of our website or products, or your violation of any law or the rights of any third party.
          </p>

          <h2>9. Dispute Resolution and Arbitration</h2>
          <p>
            <strong>Binding Arbitration.</strong> Except for claims that may be brought in small claims court, any dispute, claim, or controversy arising out of or relating to these Terms, your use of our website, or any products purchased from us ("Dispute") shall be resolved by binding arbitration administered by JAMS (Judicial Arbitration and Mediation Services, Inc.) under the JAMS Streamlined Arbitration Rules and Procedures then in effect. The arbitration shall be conducted in San Francisco, California. The arbitrator's decision shall be final and binding, and judgment on the award may be entered in any court of competent jurisdiction.
          </p>
          <p>
            <strong>Class Action Waiver.</strong> You and {siteConfig.company.legalName} agree that each party may bring claims against the other only in its individual capacity and not as a plaintiff or class member in any purported class, consolidated, representative, or other collective proceeding. The arbitrator may not consolidate more than one person's claims and may not otherwise preside over any form of a representative or class proceeding. The waiver of class arbitration is a material term of these Terms.
          </p>
          <p>
            <strong>Pre-Arbitration Dispute Resolution.</strong> Before initiating arbitration, the party seeking relief must first provide written notice of the Dispute to the other party by certified mail or email. The parties shall attempt in good faith to resolve the Dispute informally within 60 days after notice is received. If the Dispute is not resolved within that period, either party may commence arbitration proceedings.
          </p>
          <p>
            <strong>Exception — Intellectual Property.</strong> Notwithstanding the foregoing, either party may seek injunctive or other equitable relief in a court of competent jurisdiction to protect intellectual property rights without first complying with the pre-arbitration requirements.
          </p>

          <h2>10. Governing Law and Venue</h2>
          <p>
            These Terms and any dispute arising out of or related to them shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to its conflict of law provisions. The Delaware courts shall have exclusive jurisdiction over any claims that are not subject to arbitration as described in Section 9.
          </p>

          <h2>11. Returns and Refunds</h2>
          <p>
            For information about returns, refunds, and order cancellations, please see our <a href="/policies/returns">Returns Policy</a>, <a href="/policies/refund">Refund Policy</a>, and <a href="/policies/shipping">Shipping Policy</a>. These policies are incorporated into these Terms by reference.
          </p>

          <h2>12. Third-Party Links and Content</h2>
          <p>
            Our website may contain links to third-party websites or services that we do not own or control. We are not responsible for the content, policies, or practices of any third-party sites. Your use of third-party sites is at your own risk, and you should review the terms and policies of those sites.
          </p>

          <h2>13. Modifications to These Terms</h2>
          <p>
            We reserve the right to modify these Terms at any time. When we do, we will revise the "Last updated" date at the bottom of this page. The modified Terms will be effective immediately upon posting on our website. Your continued use of the website after the modified Terms are posted constitutes your acceptance of the revised Terms. If you do not agree to the modified Terms, you must stop using our website.
          </p>
          <p>
            We will endeavor to provide notice of material changes by posting a notice on our website or sending an email to the address associated with your account. However, it is your responsibility to review these Terms periodically.
          </p>

          <h2>14. Severability</h2>
          <p>
            If any provision of these Terms is held to be invalid, illegal, or unenforceable by a court or arbitrator of competent jurisdiction, such provision shall be severed and the remaining provisions shall remain in full force and effect.
          </p>

          <h2>15. Entire Agreement</h2>
          <p>
            These Terms, together with any policies and documents referenced herein, constitute the entire agreement between you and {siteConfig.company.legalName} with respect to your use of our website and supersede all prior or contemporaneous understandings, whether written or oral.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about these Terms of Service, please contact us:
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
