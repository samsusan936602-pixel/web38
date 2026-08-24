import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Returns Policy — Voyageer",
  description:
    "Voyageer returns policy: 7-day return window, non-returnable items, return process, and return shipping responsibilities.",
};

export default function ReturnsPolicyPage() {
  return (
    <div className="section-padding">
      <div className="container-max">
        <div className="prose-policy">
          <h1>Returns Policy</h1>

          <p>
            This Returns Policy explains the terms and conditions for returning products purchased from {siteConfig.company.legalName} ("Voyageer," "we," "us," or "our") through our website at {siteConfig.url}. By making a purchase, you agree to this Returns Policy.
          </p>

          <h2>Return Window</h2>
          <p>
            You may request a return within <strong>7 days</strong> of the date your order is delivered. To be eligible for a return, your item must be unused, in its original condition, and in the original packaging with all tags, accessories, and documentation included. Returns requested after the 7-day window will not be accepted.
          </p>

          <h2>Non-Returnable Items</h2>
          <p>The following items are not eligible for return under any circumstances:</p>
          <ul>
            <li>
              <strong>Opened personal care items:</strong> For hygiene and safety reasons, any personal care or toiletry products that have been opened, used, or unsealed cannot be returned. This includes medicine organizers that have been in contact with medications.
            </li>
            <li>
              <strong>Customized items:</strong> Products that have been personalized, monogrammed, or custom-made to your specifications cannot be returned unless they arrive damaged or defective.
            </li>
            <li>
              <strong>Final sale items:</strong> Items marked as "Final Sale" or "Clearance" are sold as-is and are not eligible for returns or exchanges.
            </li>
            <li>
              <strong>Gift cards:</strong> Digital and physical gift cards are non-returnable and non-refundable.
            </li>
          </ul>

          <h2>Return Process</h2>
          <p>To initiate a return, follow these steps:</p>
          <ol>
            <li>
              <strong>Contact Customer Support:</strong> Email us at {siteConfig.company.email} within 7 days of delivery with your order number, the item(s) you wish to return, and the reason for the return. Include photos if the item is damaged or defective.
            </li>
            <li>
              <strong>Receive a Return Authorization:</strong> We will review your request and, if approved, send you a Return Merchandise Authorization (RMA) number and return instructions. Do not send any item back without an RMA number.
            </li>
            <li>
              <strong>Package the Item:</strong> Securely pack the item in its original packaging, including all accessories, tags, and documentation. Write the RMA number clearly on the outside of the package.
            </li>
            <li>
              <strong>Ship the Return:</strong> Send the package to the return address provided in your RMA email. We recommend using a trackable shipping method, as we are not responsible for packages lost in transit.
            </li>
            <li>
              <strong>Inspection and Refund:</strong> Once we receive and inspect your return, we will notify you of the approval or rejection of your refund. If approved, a refund will be processed to your original payment method. See our <a href="/policies/refund">Refund Policy</a> for details.
            </li>
          </ol>

          <h2>Return Shipping Costs</h2>
          <p>
            <strong>Customers are responsible for paying return shipping costs.</strong> Return shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund, except in cases where the return is due to our error (e.g., wrong item shipped, defective product).
          </p>
          <p>
            If the return is the result of our error — such as shipping the wrong item or a defective product — we will provide a prepaid return shipping label at no cost to you. Please contact us at {siteConfig.company.email} to arrange this.
          </p>

          <h2>Damaged or Defective Items</h2>
          <p>
            If your item arrives damaged or defective, please contact us at {siteConfig.company.email} within 48 hours of delivery with photographic evidence of the damage and your order number. We will arrange for a replacement, exchange, or full refund at no additional cost to you. Damaged or defective items are exempt from the standard return shipping cost policy.
          </p>

          <h2>Exchanges</h2>
          <p>
            We only replace items if they are defective or damaged. If you need to exchange a product for a different size, color, or model, please follow the return process above to return the original item and place a new order for the desired product.
          </p>

          <h2>Order Cancellations</h2>
          <p>
            Orders can be cancelled free of charge if the request is received before the order has been processed for shipping. Once an order has been processed and a shipping label has been created, the order cannot be cancelled and must be returned following the standard return process.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about our Returns Policy, please contact us:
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
