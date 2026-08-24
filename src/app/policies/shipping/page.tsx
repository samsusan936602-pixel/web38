import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Shipping Policy — Voyageer",
  description:
    "Voyageer shipping policy: processing times, domestic and international shipping zones, free shipping thresholds, and estimated delivery times.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="section-padding">
      <div className="container-max">
        <div className="prose-policy">
          <h1>Shipping Policy</h1>

          <p>
            This Shipping Policy explains how {siteConfig.company.legalName} ("Voyageer," "we," "us," or "our") processes and ships orders placed through our website at {siteConfig.url}. By placing an order, you agree to the terms described below.
          </p>

          <h2>Order Processing</h2>
          <p>
            Orders are processed within 1–2 business days after payment confirmation. Business days are Monday through Friday, excluding federal holidays observed in the United States. Orders placed on weekends or holidays will be processed on the next business day.
          </p>
          <p>
            If there is a delay in processing your order due to inventory issues, payment verification, or other reasons, we will notify you by email at the address provided at checkout.
          </p>

          <h2>Shipping Zones and Rates</h2>
          <h3>Domestic Shipping (United States)</h3>
          <p>
            We ship to all 50 U.S. states, including APO/FPO/DPO addresses and U.S. territories. Shipping rates are calculated at checkout based on the weight, dimensions, and destination of your order.
          </p>
          <ul>
            <li>
              <strong>Free Shipping:</strong> Orders totaling $75.00 USD or more before taxes and after discounts qualify for free standard shipping within the contiguous United States.
            </li>
            <li>
              <strong>Standard Shipping:</strong> Fixed-rate shipping applies to orders below $75.00 USD. The exact rate is displayed at checkout.
            </li>
            <li>
              <strong>Expedited Shipping:</strong> Express and overnight shipping options are available at additional cost and are selectable at checkout.
            </li>
          </ul>
          <p>
            Free shipping does not apply to shipments to Alaska, Hawaii, U.S. territories, or international destinations. Shipping surcharges may apply to oversized or overweight items and will be disclosed at checkout.
          </p>

          <h3>International Shipping</h3>
          <p>
            We ship to select international destinations. International shipping rates are calculated at checkout based on destination, package weight, and dimensions. International orders may be subject to customs duties, import taxes, and brokerage fees imposed by the destination country. These charges are the responsibility of the recipient and are not included in the order total or shipping cost displayed at checkout.
          </p>
          <p>
            We are not responsible for delays caused by customs clearance processes or packages held by customs authorities. If a package is returned to us due to non-payment of duties or an incorrect shipping address, the customer will be responsible for any return shipping costs and may be subject to a restocking fee.
          </p>

          <h2>Estimated Delivery Times</h2>
          <table>
            <thead>
              <tr>
                <th>Destination</th>
                <th>Shipping Method</th>
                <th>Estimated Delivery Time</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Contiguous U.S.</td>
                <td>Standard</td>
                <td>3–7 business days after processing</td>
              </tr>
              <tr>
                <td>Contiguous U.S.</td>
                <td>Expedited</td>
                <td>2–3 business days after processing</td>
              </tr>
              <tr>
                <td>Contiguous U.S.</td>
                <td>Overnight</td>
                <td>1 business day after processing</td>
              </tr>
              <tr>
                <td>Alaska &amp; Hawaii</td>
                <td>Standard</td>
                <td>5–10 business days after processing</td>
              </tr>
              <tr>
                <td>International</td>
                <td>Standard</td>
                <td>10–21 business days after processing</td>
              </tr>
            </tbody>
          </table>
          <p>
            Delivery times are estimates and are not guaranteed. Actual delivery times may vary due to carrier delays, weather conditions, peak shipping seasons, or other factors beyond our control.
          </p>

          <h2>Order Tracking</h2>
          <p>
            Once your order has shipped, you will receive a shipping confirmation email containing a tracking number and a link to track your package. Please allow up to 24 hours for the tracking information to become active in the carrier's system.
          </p>

          <h2>Shipment Confirmation and Address Accuracy</h2>
          <p>
            You are responsible for providing an accurate and complete shipping address at checkout. If a package is returned to us due to an incorrect or insufficient address, we will contact you to arrange reshipment. Additional shipping charges may apply. If you need to update your shipping address after placing an order, please contact us at {siteConfig.company.email} as soon as possible. We cannot guarantee address changes once an order has been processed or shipped.
          </p>

          <h2>Lost, Stolen, or Damaged Packages</h2>
          <p>
            If your package is lost, stolen, or damaged in transit, please contact us at {siteConfig.company.email} within 5 business days of the expected delivery date. We will work with the carrier to file a claim and resolve the issue. For packages marked as "delivered" by the carrier but not received, we will assist in opening an investigation with the carrier. We are not responsible for packages stolen after confirmed delivery to the address provided at checkout.
          </p>

          <h2>Shipping Restrictions</h2>
          <p>
            Some products may be subject to shipping restrictions due to size, weight, or regulatory requirements. Any restrictions will be noted on the product page. We do not ship to P.O. boxes for expedited or overnight shipping methods.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about our Shipping Policy, please contact us:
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
