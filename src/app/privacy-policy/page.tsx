import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — SS Logistics",
  description: "Learn how SS Logistics collects, uses, and protects your personal information.",
};

const sections = [
  {
    title: "1. Information We Collect",
    content: `We collect information you provide directly to us when you:

• Fill out a contact or quote request form (name, email, phone number, company name, shipment details)
• Create or manage an account with us
• Communicate with our team via phone, email, or WhatsApp
• Use our logistics platform or tracking services

We may also collect technical data automatically, such as your IP address, browser type, device information, and pages visited on our website. This data is used solely for improving service quality and website performance.`,
  },
  {
    title: "2. How We Use Your Information",
    content: `We use the information we collect to:

• Process and manage your shipment requests and logistics orders
• Communicate with you about your shipments, quotes, and account
• Send service updates, delivery notifications, and tracking information
• Respond to your inquiries and provide customer support
• Improve our website, services, and internal operations
• Comply with legal obligations and enforce our terms

We do not use your information for automated decision-making that significantly affects you without your consent.`,
  },
  {
    title: "3. Sharing Your Information",
    content: `We share your information only in the following circumstances:

• With our logistics partners, carriers, and warehouse operators who fulfil your shipments
• With technology vendors who provide infrastructure for our platform (under strict data processing agreements)
• With government authorities or regulators when legally required
• With your explicit consent for any other purpose

We do not sell, rent, or trade your personal information to third parties for marketing purposes.`,
  },
  {
    title: "4. Data Retention",
    content: `We retain your personal data for as long as necessary to fulfil the purposes for which it was collected, including:

• Active customer accounts: For the duration of the relationship plus 5 years
• Shipment and transaction records: 7 years (as required by Indian tax and commercial laws)
• Marketing preferences and communications: Until you opt out

You may request deletion of your personal data at any time, subject to our legal retention obligations.`,
  },
  {
    title: "5. Your Rights",
    content: `Under applicable data protection laws, you have the right to:

• Access: Request a copy of the personal information we hold about you
• Correction: Ask us to correct inaccurate or incomplete information
• Deletion: Request that we delete your personal data, subject to legal obligations
• Portability: Request your data in a machine-readable format
• Objection: Object to specific uses of your data (e.g., marketing communications)

To exercise any of these rights, contact us at privacy@sslogistics.in or call +91 63747 62146.`,
  },
  {
    title: "6. Cookies and Tracking",
    content: `Our website uses cookies and similar tracking technologies to:

• Remember your preferences and settings
• Understand how visitors interact with our site (analytics)
• Measure the effectiveness of our marketing

You can control cookie preferences through your browser settings. Disabling certain cookies may affect site functionality.`,
  },
  {
    title: "7. Security",
    content: `We implement industry-standard security measures to protect your personal data, including:

• SSL/TLS encryption for data in transit
• Access controls and authentication for internal systems
• Regular security audits and vulnerability assessments
• Employee training on data protection practices

No system is 100% secure. If you suspect a data breach, please contact us immediately at security@sslogistics.in.`,
  },
  {
    title: "8. Third-Party Links",
    content: `Our website may contain links to third-party websites (e.g., payment gateways, carrier tracking pages). We are not responsible for the privacy practices of these external sites. We recommend reviewing their privacy policies before providing any personal information.`,
  },
  {
    title: "9. Children's Privacy",
    content: `Our services are not directed at individuals under the age of 18. We do not knowingly collect personal information from minors. If you believe we have inadvertently collected data from a child, please contact us and we will delete it promptly.`,
  },
  {
    title: "10. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. When we make material changes, we will notify you by email (if you are a registered customer) or by posting a notice on our website. The updated policy will indicate the effective date at the top of the page.`,
  },
  {
    title: "11. Contact Us",
    content: `If you have any questions, concerns, or requests regarding this Privacy Policy or how we handle your data, please reach out:

• Email: privacy@sslogistics.in
• Phone: +91 63747 62146
• Address: SS Logistics, Logistics Hub, Chennai, Tamil Nadu — India
• Business Hours: Monday–Saturday, 9 AM – 6 PM IST`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div style={{ background: "#04091a", minHeight: "100vh", color: "#e2e8f0" }}>
      <Navbar />

      {/* Hero */}
      <section
        style={{
          paddingTop: "120px",
          paddingBottom: "60px",
          paddingLeft: "20px",
          paddingRight: "20px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(37,99,235,0.1)",
              border: "1px solid rgba(37,99,235,0.25)",
              borderRadius: "100px",
              padding: "6px 16px",
              marginBottom: "24px",
            }}
          >
            <span style={{ fontSize: "13px", color: "#3b82f6", fontWeight: 600 }}>Legal</span>
          </div>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, color: "#f8fafc", marginBottom: "16px" }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: "15px", color: "#64748b", lineHeight: 1.7, marginBottom: "16px" }}>
            Last updated: January 1, 2025
          </p>
          <p style={{ fontSize: "15px", color: "#94a3b8", lineHeight: 1.8 }}>
            SS Logistics ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains
            how we collect, use, share, and safeguard your personal information when you use our website, services,
            or interact with our team.
          </p>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: "60px 20px 100px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {sections.map((section) => (
            <div
              key={section.title}
              style={{
                marginBottom: "48px",
                paddingBottom: "48px",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <h2
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 700,
                  color: "#f1f5f9",
                  marginBottom: "16px",
                }}
              >
                {section.title}
              </h2>
              <div
                style={{
                  fontSize: "15px",
                  color: "#64748b",
                  lineHeight: 1.85,
                  whiteSpace: "pre-line",
                }}
              >
                {section.content}
              </div>
            </div>
          ))}

          {/* Closing note */}
          <div
            style={{
              background: "rgba(37,99,235,0.06)",
              border: "1px solid rgba(37,99,235,0.15)",
              borderRadius: "16px",
              padding: "28px",
            }}
          >
            <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.8 }}>
              By using SS Logistics services, you acknowledge that you have read and understood this Privacy Policy.
              If you do not agree with our practices, please do not use our services. For any privacy-related
              concerns, contact us at{" "}
              <a
                href="mailto:privacy@sslogistics.in"
                style={{ color: "#3b82f6", textDecoration: "none" }}
              >
                privacy@sslogistics.in
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
