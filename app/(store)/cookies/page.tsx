import React from "react";

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-background pb-24">
      <section className="bg-secondary py-20 mb-12">
        <div className="container mx-auto px-4 text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">Technical Transparency</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground italic">Cookie Policy</h1>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="space-y-12">
          <section className="animate-fade-in">
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-8 pb-4 border-b border-border flex items-center gap-3">
              <span className="w-1.5 h-6 bg-gold rounded-full" />
              Understanding Our Technology
            </h2>
            <div className="space-y-6 font-body text-sm leading-relaxed text-muted-foreground">
              <p>Authentic Beauty Code uses cookies and similar tracking technologies to enhance your experience, maintain your session-monitored shopping cart, and analyze our traffic. This policy provides detailed information about how and why we use these technologies.</p>
              
              <div className="space-y-8 mt-10">
                <div className="p-6 bg-secondary/20 rounded-xl border border-border">
                  <h3 className="text-foreground font-semibold uppercase tracking-wider mb-3">1. Strictly Necessary Cookies</h3>
                  <p>These cookies are essential for the core functionality of our store. They enable basic features like:</p>
                  <ul className="list-disc pl-5 mt-3 space-y-2">
                    <li><strong>Session Management:</strong> Maintaining your items in the cart as you navigate between different products in the HiShine Collection.</li>
                    <li><strong>Security:</strong> Protecting against cross-site request forgery and ensuring your checkout session is secure.</li>
                    <li><strong>Load Balancing:</strong> Ensuring the website remains responsive during high-traffic periods.</li>
                  </ul>
                </div>

                <div className="p-6 bg-secondary/20 rounded-xl border border-border">
                  <h3 className="text-foreground font-semibold uppercase tracking-wider mb-3">2. Performance & Analytics</h3>
                  <p>We use these to gather anonymous data about how visitors use our site. This helps us understand:</p>
                  <ul className="list-disc pl-5 mt-3 space-y-2">
                    <li>Which pages are most popular among our community.</li>
                    <li>If users encounter errors or slow loading times.</li>
                    <li>The general geographic distribution of our traffic (e.g., major South African cities vs international).</li>
                  </ul>
                </div>

                <div className="p-6 bg-secondary/20 rounded-xl border border-border">
                  <h3 className="text-foreground font-semibold uppercase tracking-wider mb-3">3. Personalisation & Preferences</h3>
                  <p>These cookies allow us to remember your specific settings to make your next visit faster. This includes:</p>
                  <ul className="list-disc pl-5 mt-3 space-y-2">
                    <li>Preferred language or currency settings.</li>
                    <li>Recently viewed products to help you find your favourite shades quickly.</li>
                  </ul>
                </div>
              </div>

              <h3 className="text-foreground font-semibold uppercase tracking-wider mt-8">4. Third-Party Cookies</h3>
              <p>In some cases, we use cookies provided by trusted third parties. This includes our payment partners (Payfast) to ensure secure transactions and analytics providers to help us improve the site experience. We do not allow these third parties to use this data for their own marketing purposes.</p>

              <h3 className="text-foreground font-semibold uppercase tracking-wider">5. Managing Your Preferences</h3>
              <p>You can choose to disable cookies through your browser settings. However, please be aware that disabling essential cookies will significantly impact your ability to use the store. You will not be able to add items to your cart or complete a purchase if session-based cookies are blocked.</p>

              <div className="mt-12 p-8 bg-primary/5 rounded-2xl border border-primary/20 text-center">
                <h4 className="font-heading text-xl font-bold text-primary mb-4 italic">Questions About Our Tech?</h4>
                <p className="max-w-xl mx-auto mb-6">If you have technical questions regarding our use of cookies or session monitoring, our team is ready to help.</p>
                <p className="font-bold text-primary tracking-widest uppercase">admin@cosakgroup.co.za</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
