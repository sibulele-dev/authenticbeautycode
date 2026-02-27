"use client";

import React, { useState } from "react";
import { Mail, MessageSquare, Clock, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    toast.success("Message sent! We'll get back to you soon. 💋");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header Section */}
      <section className="bg-secondary py-20 mb-12">
        <div className="container mx-auto px-4 text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">Get in Touch</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground italic text-balance">Contact Us</h1>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Info */}
          <div className="animate-fade-in space-y-12">
            <div>
              <h2 className="font-heading text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-gold rounded-full" />
                Connect with Authentic Beauty
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed text-lg">
                Have questions about the <span className="text-foreground font-semibold">HiShine Collection</span>? Whether you&apos;re looking for the perfect shade or need help with an order, our team is here to help you define your world.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-foreground uppercase tracking-wider text-sm mb-1">Email Us</h3>
                  <p className="font-body text-muted-foreground">admin@cosakgroup.co.za</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-foreground uppercase tracking-wider text-sm mb-1">Service Hours</h3>
                  <p className="font-body text-muted-foreground">Mon - Fri: 09:00 — 17:00</p>
                  <p className="font-body text-muted-foreground text-xs italic">Excluding South African Holidays</p>
                </div>
              </div>

              <div className="space-y-4 md:col-span-2">
                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-foreground uppercase tracking-wider text-sm mb-1">Response Time</h3>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    We typically respond within <span className="text-foreground font-medium">24-48 business hours</span>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="animate-fade-in" style={{ animationDelay: "0.15s" }}>
            {submitted ? (
              <div className="bg-secondary/30 border border-gold/20 rounded-2xl p-12 text-center space-y-6">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold/10 text-gold mb-2">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground italic">Message Received!</h3>
                <p className="font-body text-muted-foreground max-w-xs mx-auto">
                  Thank you for reaching out. We&apos;ve received your inquiry and will be in touch shortly.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="font-body text-xs tracking-widest uppercase text-gold hover:text-primary transition-colors underline underline-offset-8"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="font-body text-xs tracking-widest uppercase text-muted-foreground ml-1">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Your Name"
                      className="w-full bg-secondary text-foreground font-body text-sm px-6 py-4 border border-border focus:outline-none focus:border-gold transition-colors placeholder:text-muted-foreground/50 rounded-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="font-body text-xs tracking-widest uppercase text-muted-foreground ml-1">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      className="w-full bg-secondary text-foreground font-body text-sm px-6 py-4 border border-border focus:outline-none focus:border-gold transition-colors placeholder:text-muted-foreground/50 rounded-lg"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="font-body text-xs tracking-widest uppercase text-muted-foreground ml-1">Subject</label>
                  <select
                    id="subject"
                    required
                    className="w-full bg-secondary text-foreground font-body text-sm px-6 py-4 border border-border focus:outline-none focus:border-gold transition-colors rounded-lg appearance-none cursor-pointer"
                  >
                    <option value="">Select a reason</option>
                    <option value="order">Order Inquiry</option>
                    <option value="product">Product Information</option>
                    <option value="collab">Collaborations</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="font-body text-xs tracking-widest uppercase text-muted-foreground ml-1">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    placeholder="How can we help you?"
                    className="w-full bg-secondary text-foreground font-body text-sm px-6 py-4 border border-border focus:outline-none focus:border-gold transition-colors placeholder:text-muted-foreground/50 rounded-lg resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase py-5 hover:bg-primary/90 transition-all flex items-center justify-center gap-3 group disabled:opacity-70 rounded-lg"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
