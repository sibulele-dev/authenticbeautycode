import React from "react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background pb-24">
      <section className="bg-secondary py-20 mb-12">
        <div className="container mx-auto px-4 text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">Legal & Transparency</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground italic">Privacy Policy</h1>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="space-y-12">
          <section className="animate-fade-in">
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-8 pb-4 border-b border-border flex items-center gap-3">
              <span className="w-1.5 h-6 bg-gold rounded-full" />
              1. Data Protection Overview
            </h2>
            <div className="space-y-6 font-body text-sm leading-relaxed text-muted-foreground">
              <p>Authentic Beauty Code (the &quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting your personal data and ensuring that your privacy is respected. This Privacy Policy describes how we collect, use, process, and disclose your information, including personal information, in conjunction with your access to and use of our website and e-commerce services.</p>
              
              <p>We operate in strict accordance with the Protection of Personal Information Act (POPIA) of South Africa. By using our website, you consent to the data practices described in this policy.</p>
              
              <h3 className="text-foreground font-semibold uppercase tracking-wider">2. Information Categories We Collect</h3>
              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                  <h4 className="text-foreground font-medium mb-2">Voluntary Information</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Full Name & Surname</li>
                    <li>Delivery & Billing Addresses</li>
                    <li>Email Address & Phone Number</li>
                    <li>Marketing Preferences</li>
                  </ul>
                </div>
                <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                  <h4 className="text-foreground font-medium mb-2">Automated Information</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>IP Address & Device Type</li>
                    <li>Browser Metadata</li>
                    <li>Browsing History on our site</li>
                    <li>Session Durations</li>
                  </ul>
                </div>
              </div>

              <h3 className="text-foreground font-semibold uppercase tracking-wider">3. Legal Basis for Processing</h3>
              <p>We process your data under the following legal frameworks:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Contractual Necessity:</strong> To fulfill your orders and deliver products.</li>
                <li><strong>Legitimate Interest:</strong> To improve our HiShine Collection offerings and website security.</li>
                <li><strong>Consent:</strong> Where you have explicitly opted into our newsletter or beauty updates.</li>
              </ul>

              <h3 className="text-foreground font-semibold uppercase tracking-wider">4. Secure Payment Processing</h3>
              <p>All financial transactions are handled through secure, PCI-DSS compliant third-party payment gateways (such as Payfast). Authentic Beauty Code does not see or store your credit card numbers or CVV codes. Our systems only receive confirmation of payment status to proceed with order fulfillment.</p>

              <h3 className="text-foreground font-semibold uppercase tracking-wider">5. Logistics and Data Sharing</h3>
              <p>To ensure your beauty products reach you safely, we share limited information with our logistics partners (e.g., Aramex). This includes your name, delivery address, and contact number for delivery notifications. These partners are contractually prohibited from using your data for any other purpose.</p>

              <h3 className="text-foreground font-semibold uppercase tracking-wider">6. Retention and Deletion</h3>
              <p>We retain your personal information for as long as necessary to provide our services and to comply with legal obligations (such as tax laws). You may request the deletion of your personal data at any time, provided there are no outstanding contractual or legal requirements for us to maintain it.</p>

              <h3 className="text-foreground font-semibold uppercase tracking-wider">7. Your Statutory Rights</h3>
              <p>Under POPIA, you have the right to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Object to the processing of your personal information.</li>
                <li>Request access to the record of your personal information.</li>
                <li>Request the correction, destruction, or deletion of your information.</li>
                <li>Submit a complaint to the Information Regulator.</li>
              </ul>

              <h3 className="text-foreground font-semibold uppercase tracking-wider">8. Contact Us</h3>
              <p>If you have any questions regarding this policy or our privacy practices, please contact our Information Officer via email:</p>
              <div className="mt-2 inline-block py-2 px-4 bg-primary text-primary-foreground rounded shadow-sm">
                <p className="font-semibold tracking-wide">admin@cosakgroup.co.za</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
