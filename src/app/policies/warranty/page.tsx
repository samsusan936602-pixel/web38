import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Warranty Policy — Voyageer",
  description:
    "Voyageer warranty policy: electronics 1-year warranty, non-electronics 90-day warranty, covered defects, exclusions, and claim process.",
};

export default function WarrantyPolicyPage() {
  return (
    <div className="section-padding">
      <div className="container-max">
        <div className="prose-policy">
          <h1>Warranty Policy</h1>

          <p>
            This Warranty Policy describes the warranty coverage provided by {siteConfig.company.legalName} ("Voyageer," "we," "us," or "our") for products purchased through our website at {siteConfig.url}. This warranty is in addition to any rights you may have under applicable consumer protection laws.
          </p>

          <h2>Warranty Coverage Period</h2>
          <p>
            Warranty coverage varies by product category:
          </p>
          <table>
            <thead>
              <tr>
                <th>Product Category</th>
                <th>Warranty Period</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Electronic Products (e.g., smart organizers with built-in batteries, electronic luggage scales, USB-powered devices)</td>
                <td>1 (one) year from the date of purchase</td>
              </tr>
              <tr>
                <td>Non-Electronic Products (e.g., packing cubes, shoe bags, toiletry organizers, document holders, luggage dividers, laundry bags)</td>
                <td>90 (ninety) days from the date of purchase</td>
              </tr>
            </tbody>
          </table>
          <p>
            The warranty period begins on the date of purchase as shown on your order confirmation or receipt. This warranty is non-transferable and applies only to the original purchaser.
          </p>

          <h2>What Is Covered</h2>
          <p>
            This warranty covers <strong>manufacturing defects</strong> in materials and workmanship under normal use during the warranty period. Covered defects include:
          </p>
          <ul>
            <li>Stitching that unravels or separates under normal use</li>
            <li>Zippers that break, jam, or fail to function properly under normal use</li>
            <li>Fabric or material tearing along seams due to manufacturing defects</li>
            <li>Buckles, clips, or fasteners that break or malfunction due to material defects</li>
            <li>Electronic components that fail to power on, charge, or function as described under normal use</li>
            <li>Hardware components (e.g., handles, frames) that fail due to manufacturing defects</li>
          </ul>

          <h2>What Is Not Covered</h2>
          <p>
            This warranty does not cover damage resulting from:
          </p>
          <ul>
            <li>
              <strong>Normal wear and tear:</strong> Gradual deterioration expected with regular use, including fabric fading, surface scuffing, and minor cosmetic changes.
            </li>
            <li>
              <strong>User damage:</strong> Damage caused by misuse, abuse, neglect, accidents, or improper care, including overloading products beyond their stated capacity.
            </li>
            <li>
              <strong>Unauthorized modifications:</strong> Any alterations, repairs, or modifications made by anyone other than Voyageer or an authorized service provider.
            </li>
            <li>
              <strong>Improper cleaning or maintenance:</strong> Damage caused by using harsh chemicals, machine washing when hand-washing is recommended, or failing to follow care instructions.
            </li>
            <li>
              <strong>Environmental damage:</strong> Damage from exposure to extreme temperatures, moisture, sunlight, or other environmental conditions beyond normal product use.
            </li>
            <li>
              <strong>Transportation damage:</strong> Damage caused by airlines, shipping carriers, or other transportation services. File claims with the carrier directly.
            </li>
            <li>
              <strong>Incidental or consequential damages:</strong> Any indirect, special, or consequential damages arising from product use or failure.
            </li>
            <li>
              <strong>Purchased used or from unauthorized sellers:</strong> Products purchased from third-party marketplaces, unauthorized resellers, or second-hand sources.
            </li>
          </ul>

          <h2>How to File a Warranty Claim</h2>
          <p>To file a warranty claim, follow these steps:</p>
          <ol>
            <li>
              <strong>Gather documentation:</strong> Locate your order number or proof of purchase (receipt, order confirmation email). Take clear photographs showing the defect and the product's overall condition.
            </li>
            <li>
              <strong>Contact us:</strong> Email {siteConfig.company.email} with the subject line "Warranty Claim — [Your Order Number]." Include your name, contact information, order number, product name, description of the defect, and attached photographs.
            </li>
            <li>
              <strong>Claim review:</strong> We will review your claim within 3–5 business days and respond with a decision. We may request additional information or photographs if needed.
            </li>
            <li>
              <strong>Return the product (if required):</strong> If your claim is approved, we may ask you to return the defective product to us for inspection or replacement. We will provide a prepaid return shipping label at no cost to you.
            </li>
            <li>
              <strong>Resolution:</strong> Upon approval and, if required, receipt of the defective product, we will either:
              <ul>
                <li>Repair the defective product</li>
                <li>Replace the defective product with the same or a comparable product</li>
                <li>Issue a full or partial refund of the purchase price</li>
              </ul>
              The specific remedy will be determined at our discretion based on the nature of the defect and product availability.
            </li>
          </ol>

          <h2>Warranty Remedies</h2>
          <p>
            If a valid warranty claim is submitted and approved, we will, at our option, repair the product, replace it with a new or refurbished product of equal or similar quality, or refund the purchase price. Replacement products may be of a different color or model if the original is no longer available. Replaced products carry the remainder of the original warranty period or a 7-day warranty, whichever is longer.
          </p>

          <h2>Limitations and Exclusions</h2>
          <p>
            This warranty is the sole and exclusive warranty provided by {siteConfig.company.legalName}. We disclaim all other warranties, express or implied, including but not limited to implied warranties of merchantability and fitness for a particular purpose. Our liability under this warranty is limited to the repair, replacement, or refund of the product and does not extend to any incidental or consequential damages.
          </p>
          <p>
            Some states do not allow limitations on implied warranties or the exclusion of consequential damages, so the above limitations may not apply to you. This warranty gives you specific legal rights, and you may also have other rights that vary from state to state.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about our Warranty Policy or need to file a warranty claim, please contact us:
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
