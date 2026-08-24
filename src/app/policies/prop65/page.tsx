import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Proposition 65 Warning — Voyageer",
  description:
    "California Proposition 65 warning for Voyageer products: information about chemicals including lead, phthalates, and BPA, and your right to know.",
};

export default function Prop65WarningPage() {
  return (
    <div className="section-padding">
      <div className="container-max">
        <div className="prose-policy">
          <h1>California Proposition 65 Warning</h1>

          <p>
            This warning is provided in compliance with California Proposition 65, formally known as the Safe Drinking Water and Toxic Enforcement Act of 1986 (California Health and Safety Code Section 25249.5 et seq.). Proposition 65 is a California law that requires businesses to provide warnings to California residents about significant exposures to chemicals that cause cancer, birth defects, or other reproductive harm.
          </p>

          <h2>Proposition 65 Warning</h2>
          <div style={{ border: "1px solid var(--border)", padding: "1.5rem", borderRadius: "0.5rem", margin: "1.5rem 0", backgroundColor: "var(--background-secondary, #f9f9f9)" }}>
            <p style={{ marginTop: 0 }}>
              <strong>WARNING:</strong> This product can expose you to chemicals including lead, phthalates, and bisphenol A (BPA), which are known to the State of California to cause cancer, birth defects, or other reproductive harm. For more information, visit <a href="https://www.P65Warnings.ca.gov" target="_blank" rel="noopener noreferrer">www.P65Warnings.ca.gov</a>.
            </p>
          </div>

          <h2>About Proposition 65</h2>
          <p>
            Proposition 65 requires the State of California to maintain and publish a list of chemicals known to cause cancer, birth defects, or other reproductive harm. The list is updated annually and currently includes over 900 chemicals. The law requires businesses with 10 or more employees to provide a "clear and reasonable" warning before knowingly and intentionally exposing anyone to a listed chemical.
          </p>
          <p>
            Proposition 65 warnings do not necessarily mean that a product will cause harm or that it is in violation of any safety standards or requirements. The warning is provided to allow California consumers to make informed decisions about their exposures to listed chemicals.
          </p>

          <h2>Chemicals of Concern</h2>
          <p>
            Some materials used in the manufacturing of consumer products — including travel organization products — may contain or be composed of chemicals on the Proposition 65 list. The following chemicals may be present in trace amounts in certain components of our products or packaging:
          </p>
          <ul>
            <li>
              <strong>Lead:</strong> A heavy metal that may be present in small amounts in metal hardware components such as zippers, buckles, and snaps. Lead is known to the State of California to cause cancer and birth defects or other reproductive harm.
            </li>
            <li>
              <strong>Phthalates:</strong> Chemical compounds used to make plastics more flexible and durable. Phthalates may be present in PVC-based materials, plastic components, or synthetic fabrics. Certain phthalates are known to the State of California to cause birth defects or other reproductive harm.
            </li>
            <li>
              <strong>Bisphenol A (BPA):</strong> An industrial chemical used in the production of certain plastics and resins. BPA may be present in plastic containers, lining materials, or synthetic components. BPA is known to the State of California to cause birth defects or other reproductive harm.
            </li>
          </ul>
          <p>
            This is not an exhaustive list of all chemicals that may be present. For the complete and most current list of Proposition 65 chemicals, visit the California Office of Environmental Health Hazard Assessment (OEHHA) website at <a href="https://www.P65Warnings.ca.gov" target="_blank" rel="noopener noreferrer">www.P65Warnings.ca.gov</a>.
          </p>

          <h2>Exposure and Risk</h2>
          <p>
            The presence of a Proposition 65 warning does not mean that exposure levels are harmful. Proposition 65 establishes "safe harbor" levels for many listed chemicals, but where no safe harbor level has been established for a particular chemical, businesses must provide a warning even for very low exposures. The warning reflects our commitment to comply with California law and your right to know.
          </p>
          <p>
            Voyageer takes product safety seriously and works with our suppliers and manufacturers to minimize the presence of listed chemicals in our products. We are committed to complying with all applicable federal, state, and local safety regulations, including California Proposition 65.
          </p>

          <h2>Warning Labels on Products</h2>
          <p>
            Products that require a Proposition 65 warning will display the following warning label on the product packaging, product page, or both:
          </p>
          <div style={{ border: "1px solid var(--border)", padding: "1.5rem", borderRadius: "0.5rem", margin: "1.5rem 0", backgroundColor: "var(--background-secondary, #f9f9f9)" }}>
            <p style={{ marginTop: 0 }}>
              <strong>CALIFORNIA PROP 65 WARNING</strong><br />
              Cancer and Reproductive Harm — www.P65Warnings.ca.gov
            </p>
          </div>
          <p>
            Some products may carry a shortened warning label on the product itself, with the full warning provided on the product page or in accompanying documentation.
          </p>

          <h2>Your Rights</h2>
          <p>
            If you are a California resident and have questions about Proposition 65 warnings on our products, you may contact us at {siteConfig.company.email}. You may also file a complaint with the California Attorney General's Office if you believe a business is not complying with Proposition 65 requirements.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about this Proposition 65 Warning or our product safety practices, please contact us:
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
