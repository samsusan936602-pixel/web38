import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Refund Policy — Voyageer",
  description:
    "Voyageer refund policy: refund eligibility, processing times, original payment method refunds, and partial refund conditions.",
};

export default function RefundPolicyPage() {
  return (
    <div className="section-padding">
      <div className="container-max">
        <div className="prose-policy">
          <h1>Refund Policy</h1>

          <p>
            This Refund Policy explains how {siteConfig.company.legalName} ("Voyageer," "we," "us," or "our") processes refunds for purchases made through our website at {siteConfig.url}. This policy works in conjunction with our <a href="/policies/returns">Returns Policy</a>.
          </p>

          <h2>Refund Eligibility</h2>
          <p>
            A refund may be issued in the following circumstances:
          </p>
          <ul>
            <li>
              An eligible item is returned within the 7-day return window in accordance with our Returns Policy.
            </li>
            <li>
              An item arrives damaged or defective and is reported within 48 hours of delivery.
            </li>
            <li>
              An order is cancelled before it has been processed for shipping.
            </li>
            <li>
              An incorrect item is shipped due to our error.
            </li>
            <li>
              An item is lost in transit and cannot be located after a carrier investigation.
            </li>
          </ul>
          <p>
            Refunds will only be issued after the returned item has been received and inspected by our team. Items that do not meet the eligibility criteria outlined in our Returns Policy will not be refunded and will be returned to the customer at the customer's expense.
          </p>

          <h2>Refund Process</h2>
          <ol>
            <li>
              <strong>Return Received:</strong> We receive your returned item at our facility and begin the inspection process within 1–2 business days.
            </li>
            <li>
              <strong>Inspection:</strong> Our team inspects the returned item to verify that it meets the return eligibility criteria, including unused condition, original packaging, and all accessories included.
            </li>
            <li>
              <strong>Refund Approval:</strong> If the return is approved, we will send you an email notification confirming that your refund has been processed.
            </li>
            <li>
              <strong>Refund Issued:</strong> The refund will be issued to your original payment method. Please allow 5–10 business days for the refund to appear on your account, depending on your bank or payment processor.
            </li>
          </ol>

          <h2>Refund Method</h2>
          <p>
            All refunds will be issued to the <strong>original payment method</strong> used at the time of purchase. We cannot refund to a different card, bank account, or payment method. If the original payment method is no longer available (e.g., an expired credit card), please contact your bank or card issuer — they will typically redirect the refund to your replacement card or account.
          </p>

          <h2>Refund Timeline</h2>
          <p>
            After a refund has been approved and issued, the time it takes to appear on your statement depends on your payment method and financial institution:
          </p>
          <ul>
            <li>
              <strong>Credit/Debit Cards:</strong> 5–10 business days
            </li>
            <li>
              <strong>PayPal:</strong> 3–5 business days
            </li>
            <li>
              <strong>Apple Pay / Google Pay:</strong> 5–10 business days (processed through your linked card)
            </li>
            <li>
              <strong>Gift Cards (Store Credit):</strong> 1–2 business days
            </li>
          </ul>
          <p>
            If you have not received your refund after 10 business days, please contact your bank or payment processor first, as there may be additional processing time on their end. If the issue persists, contact us at {siteConfig.company.email} and we will assist you.
          </p>

          <h2>Partial Refunds</h2>
          <p>
            In certain situations, we may issue a partial refund. Partial refunds apply when:
          </p>
          <ul>
            <li>
              <strong>Damaged items:</strong> If an item arrives with minor damage but is still functional and you choose to keep it rather than return it, we may issue a partial refund of up to 50% of the item's purchase price.
            </li>
            <li>
              <strong>Missing accessories:</strong> If a returned item is missing original accessories, packaging, or documentation, we may deduct a restocking fee from the refund amount.
            </li>
            <li>
              <strong>Signs of use:</strong> If a returned item shows signs of use beyond what is necessary to inspect the product, we may issue a partial refund or reject the return entirely.
            </li>
          </ul>

          <h2>Shipping Costs</h2>
          <p>
            Original shipping charges are non-refundable unless the return is due to our error (e.g., wrong item shipped, defective product). Return shipping costs are the responsibility of the customer unless the return is caused by our error. For more details, see our <a href="/policies/returns">Returns Policy</a>.
          </p>

          <h2>Refund Rejections</h2>
          <p>
            If your return does not meet the eligibility criteria, we will notify you by email. The item will be returned to you at your expense. If the item is not claimed within 7 days of our notification, it may be discarded or donated.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about our Refund Policy, please contact us:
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
