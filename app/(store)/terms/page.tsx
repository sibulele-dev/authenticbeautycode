import React from "react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header Section */}
      <section className="bg-secondary py-20 mb-12">
        <div className="container mx-auto px-4 text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">Our Policies</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground italic">Terms & Conditions</h1>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="space-y-16">
          {/* General Terms and Conditions */}
          <section className="animate-fade-in">
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-8 pb-4 border-b border-border flex items-center gap-3">
              <span className="w-1.5 h-6 bg-gold rounded-full" />
              GENERAL TERMS AND CONDITIONS
            </h2>
            <p className="font-body text-sm text-muted-foreground mb-8 uppercase tracking-widest font-medium">Last Updated: 25/11/2025</p>
            
            <div className="space-y-8 font-body text-sm leading-relaxed text-muted-foreground">
              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">1. Introduction</h3>
                <p>Welcome to Authentic Beauty Code. These Terms and Conditions govern your use of our website, online store, products, and services, including the HiShine Collection. By accessing or purchasing from our platform, you agree to these Terms. If you do not agree, you should not use our website or make purchases.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">2. Eligibility to Use</h3>
                <p>To shop on our website, you must:</p>
                <ul className="list-disc pl-5 mt-3 space-y-2">
                  <li>Be at least 18 years old, or have permission from a legal guardian.</li>
                  <li>Provide accurate and complete information.</li>
                  <li>Use the website in accordance with applicable laws.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">3. Products and Descriptions</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>We specialise in makeup, beauty, and skincare products.</li>
                  <li>We strive for accurate product descriptions, including ingredients, shades, and images.</li>
                  <li>Colours may appear differently due to device screen variations.</li>
                  <li>We reserve the right to discontinue or update products without notice.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">4. Pricing and Payment</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>All prices are displayed in ZAR and include/exclude VAT.</li>
                  <li>We reserve the right to change prices at any time.</li>
                  <li>Payments must be made via approved methods: Payfast, EFT, Debit/Credit Card.</li>
                  <li>Orders will only be processed once payment is confirmed.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">5. Orders and Acceptance</h3>
                <p>Placing an order does not guarantee acceptance—orders are confirmed once you receive a confirmation email. We may decline or cancel an order due to stock unavailability, suspicious payment activity, or incorrect pricing/product information. If an order is cancelled after payment, you will receive a refund.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">6. Shipping and Delivery</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Delivery times are estimated and may vary.</li>
                  <li>Expected delivery timeframe: 2–5 business days nationwide.</li>
                  <li>You are responsible for providing correct delivery information.</li>
                  <li>We are not liable for delays caused by couriers, strikes, weather, or incorrect addresses.</li>
                  <li>Delivery fees will be stated at checkout.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">7. Returns, Refunds, and Exchanges</h3>
                <p className="mb-4">To maintain strict hygiene standards, the following applies:</p>
                
                <h4 className="text-foreground font-medium mb-2">7.1 Non-returnable products</h4>
                <p className="mb-4">Due to the nature of makeup and skincare, we cannot accept returns for: used or opened products, products where the seal has been broken, or items damaged due to customer mishandling.</p>

                <h4 className="text-foreground font-medium mb-2">7.2 Returnable Items</h4>
                <p className="mb-4">You may return a product only if it was received damaged, it is defective, or you received the wrong item.</p>

                <h4 className="text-foreground font-medium mb-2">7.3 Conditions for Returns</h4>
                <p className="mb-4">Notify us within 7 days of receiving the product. Item must be unused, in original packaging, and properly sealed. Proof of purchase is required.</p>

                <h4 className="text-foreground font-medium mb-2">7.4 Refund Process</h4>
                <p>Once the returned item is inspected and approved: A refund, exchange, or store credit will be issued within 30 days. Refunds will be processed via the original payment method.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">8. Promotions and Discount Codes</h3>
                <p>Promo codes cannot be exchanged for cash. Only one discount can be applied per order unless stated otherwise. We may cancel promotions at any time.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">9. Intellectual Property</h3>
                <p>All images, logos, product descriptions, branding, and website content belong to Authentic Beauty Code. You may not copy, reproduce, or distribute any content without written permission.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">10. Privacy Policy</h3>
                <p>We collect personal information for: order processing, delivery, customer support, and optional marketing opt-in. We do not sell your personal data.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">11. Limitation of Liability</h3>
                <p>We are not liable for: allergic reactions or skin sensitivity caused by products, losses arising from incorrect use of products, delays in shipping, or unauthorised access affecting your personal data despite our safeguards. Always check ingredient lists for allergens.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">12. Customer Responsibilities</h3>
                <p>By using our store, you agree to provide accurate information, use products as intended, avoid misuse of our website, and comply with local regulations related to cosmetic products.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">13. Changes to Terms</h3>
                <p>We may update these Terms occasionally. Any changes will be posted with a new “Last Updated” date.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">14. Contact Information</h3>
                <p>For questions, returns, or support:</p>
                <div className="mt-2">
                  <p className="font-semibold text-foreground">Authentic Beauty Code</p>
                  <p>Email: admin@cosakgroup.co.za</p>
                </div>
              </div>
            </div>
          </section>

          {/* Refund and Returns Policy */}
          <section className="animate-fade-in" style={{ animationDelay: "0.15s" }}>
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-8 pb-4 border-b border-border flex items-center gap-3">
              <span className="w-1.5 h-6 bg-gold rounded-full" />
              REFUND & RETURNS POLICY
            </h2>
            <p className="font-body text-sm text-muted-foreground mb-8 uppercase tracking-widest font-medium">Last Updated: 25/11/2025</p>

            <div className="space-y-8 font-body text-sm leading-relaxed text-muted-foreground">
              <p>At Authentic Beauty Code, we prioritise hygiene, safety, and customer satisfaction. As a cosmetics and skincare retailer, we follow strict return rules in accordance with health regulations.</p>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">1. Non-Returnable Items</h3>
                <p>Due to the nature of makeup and skincare, we do not accept returns on the following items:</p>
                <ul className="list-disc pl-5 mt-3 space-y-2">
                  <li>Opened or used products</li>
                  <li>Products where the seal has been broken</li>
                  <li>Lip products, mascaras, foundations, powders, creams, and skincare</li>
                  <li>Items damaged due to customer handling</li>
                  <li>Sale or clearance items</li>
                </ul>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">2. Returnable Items</h3>
                <p>We accept returns ONLY if:</p>
                <ul className="list-disc pl-5 mt-3 space-y-2">
                  <li>The product arrived damaged</li>
                  <li>The product is defective</li>
                  <li>You received the wrong item</li>
                  <li>The product is expired upon arrival</li>
                </ul>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">3. Conditions for Returns</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Notify us within 7 days of delivery.</li>
                  <li>The product must be unused, unopened, and in original packaging.</li>
                  <li>Provide proof of purchase (order number, invoice, or receipt).</li>
                  <li>The product must be photographed (damaged/incorrect items only).</li>
                </ul>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">4. Return Process</h3>
                <ol className="list-decimal pl-5 space-y-3">
                  <li>Email <span className="text-foreground font-medium">admin@cosakgroup.co.za</span> with your order number, photos, and reason for return.</li>
                  <li>Our team will assess your request within 7 business days.</li>
                  <li>Once approved, you will receive instructions on how to return the item.</li>
                </ol>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">5. Refund Options</h3>
                <p>Options include refund to original payment method, store credit, or replacement product (if in stock). Processing may take 3–7 business days.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">6. Return Shipping Costs</h3>
                <p>If the error was ours (wrong, defective, expired, or damaged product), we cover the return courier cost. If the return is due to customer error, the customer covers shipping costs.</p>
              </div>
            </div>
          </section>

          {/* Shipping and Delivery Policy */}
          <section className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-8 pb-4 border-b border-border flex items-center gap-3">
              <span className="w-1.5 h-6 bg-gold rounded-full" />
              SHIPPING & DELIVERY POLICY
            </h2>
            
            <div className="space-y-8 font-body text-sm leading-relaxed text-muted-foreground">
              <p>We aim to deliver your beauty products quickly, safely, and efficiently.</p>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">1. Delivery Timeframes</h3>
                <ul className="list-disc pl-5 mt-3 space-y-2">
                  <li><span className="text-foreground font-medium">2–5 business days</span> for major cities</li>
                  <li><span className="text-foreground font-medium">3–7 business days</span> for outlying or rural areas</li>
                </ul>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">2. Shipping Fees</h3>
                <ul className="list-disc pl-5 mt-3 space-y-2">
                  <li>Standard Delivery: R100</li>
                  <li><span className="text-foreground font-medium uppercase tracking-wider text-xs">Free Shipping:</span> Orders over R1000</li>
                </ul>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">3. Order Processing Time</h3>
                <p>Orders are processed within 1–2 business days after payment is received. Orders placed on weekends or public holidays will be processed on the next business day.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">4. Delivery Address Requirements</h3>
                <p>Customers must ensure the delivery address is correct. If a parcel is returned to us due to an incorrect address, the customer is responsible for additional shipping fees.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">5. Tracking Your Order</h3>
                <p>Once dispatched, you will receive a tracking number and a courier link to track your delivery in real-time.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">6. Delivery Attempts</h3>
                <p>The courier will attempt delivery 2 times. If a parcel is returned due to failed delivery attempts, additional fees may apply.</p>
              </div>

              <div>
                <h3 className="text-foreground font-semibold mb-3 uppercase tracking-wider">7. Damaged or Missing Parcels</h3>
                <p>Report issues to <span className="text-foreground font-medium">admin@cosakgroup.co.za</span> within 24–48 hours of receipt with clear pictures.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
