import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import ContactForm from "@/components/ui/ContactForm";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with the Voyageer team. We're here to help.",
};

export default function ContactPage() {
  const contactInfo = [
    { icon: Mail, label: "Email", value: siteConfig.company.email },
    { icon: Phone, label: "Phone", value: siteConfig.company.phone },
    { icon: MapPin, label: "Address", value: `${siteConfig.company.addressLine1}, ${siteConfig.company.addressLine2}` },
  ];

  return (
    <div className="section-padding">
      <div className="container-max">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-base max-w-xl mx-auto" style={{ color: "var(--text-muted)" }}>
            Questions, feedback, or need help with an order? We're here for you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {contactInfo.map((info) => (
            <div key={info.label} className="card-base p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "var(--border-light)" }}>
                <info.icon size={24} style={{ color: "var(--primary)" }} />
              </div>
              <h3 className="text-sm font-semibold mb-1">{info.label}</h3>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>{info.value}</p>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
