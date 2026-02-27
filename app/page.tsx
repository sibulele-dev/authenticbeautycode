"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Droplets, Leaf, Heart, Sparkles, Star } from "lucide-react";
import { Product } from "@/types/Product";
import ProductCard from "@/components/store/ProductCard";
import Navbar from "@/components/store/Navbar";
import Footer from "@/components/store/Footer";
import Hero from "@/components/store/Hero";
import { toast } from "sonner";
import WhyUs from "./(store)/WhyUs";
import { newsletterService } from "@/lib/newsletter.service";
import { productService } from "@/lib/product.service";

// Placeholder images

const promoBanner = "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&q=80&w=2000";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featured, cats] = await Promise.all([
          productService.getFeaturedProducts(),
          categoryService.getCategories(),
        ]);
        setFeaturedProducts(featured);
        setCategories(cats);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  

  const benefits = [
    { icon: Droplets, title: "Long-Lasting", description: "Up to 12 hours of wear without touch-ups" },
    { icon: Leaf, title: "Clean Beauty", description: "Vegan, cruelty-free, and paraben-free formulas" },
    { icon: Heart, title: "Hydrating", description: "Infused with vitamin E and shea butter" },
    // { icon: Sparkles, title: "Rich Pigment", description: "Full coverage in a single swipe" },
  ];

  const testimonials = [
    { name: "Sarah M.", text: "I love how thick it is and I love how it feels on my lips, and when you apply it it really does the job!", rating: 5 },
    { name: "Lerato K.", text: "Finally a local brand that delivers luxury quality. The shades are absolutely stunning on deeper skin tones.", rating: 5 },
    { name: "Jessica W.", text: "I've been using the Gloss for a month and my lips have never looked better. The radiance is real and long-lasting!.", rating: 5 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />

      {/* Hero Section */}
      
      {/* Announcement Bar */}
      <div className="bg-primary text-primary-foreground py-3 text-center">
        <p className="font-body text-xs tracking-[0.2em] uppercase">
          Free shipping on orders over R500 • Use code <span className="font-semibold">ABC15</span> for 15% off
        </p>
      </div>

      
      <WhyUs />

      {/* Benefits Section */}
      <section className="bg-secondary py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => (
              <div key={benefit.title} className="text-center animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-5">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-secondary-foreground mb-2">{benefit.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">Curated for you</p>
          <h2 className="font-heading text-3xl lg:text-5xl font-bold text-foreground">Bestsellers</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-secondary aspect-square rounded-2xl mb-4" />
                <div className="h-4 bg-secondary rounded w-2/3 mb-2" />
                <div className="h-4 bg-secondary rounded w-1/3" />
              </div>
            ))
          ) : (
            featuredProducts.map((product, i) => (
              <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.15}s` }}>
                <ProductCard product={product} />
              </div>
            ))
          )}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 border border-primary text-primary font-body text-sm tracking-widest uppercase px-8 py-4 hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="relative h-[60vh] overflow-hidden">
        <img
          src={promoBanner}
          alt="Authentic Beauty Code Promo"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div className="max-w-xl px-4 animate-fade-in">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-primary-foreground/80 mb-4">Limited Edition</p>
            <h2 className="font-heading text-4xl lg:text-6xl font-bold text-primary-foreground mb-4 italic">
              The HiShine Collection
            </h2>
            <p className="font-body text-primary-foreground/80 mb-8">
              Six iconic shades inspired by South African sunsets. Available while stocks last.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase px-8 py-4 hover:bg-primary/90 transition-colors"
            >
              Discover Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">What they say</p>
          <h2 className="font-heading text-3xl lg:text-5xl font-bold text-foreground">Customer Love</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-card p-8 text-center animate-fade-in"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="font-body text-sm text-card-foreground leading-relaxed mb-6 italic">
                &quot;{t.text}&quot;
              </p>
              <p className="font-body text-xs tracking-widest uppercase text-muted-foreground font-medium">
                {t.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Story */}
      <section className="bg-primary text-primary-foreground py-24">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <p className="font-body text-xs tracking-[0.3em] uppercase opacity-70 mb-4">Our Promise</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-6 italic">
            &quot;Beauty should be bold, effortless, and unapologetically yours.&quot;
          </h2>
          <p className="font-body text-sm opacity-80 leading-relaxed mb-8">
            Every Authentic Beauty Code product is formulated with premium ingredients, designed to deliver exceptional quality and lasting value. Cruelty-free, ethical, and crafted with passion.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 border border-primary-foreground/60 text-primary-foreground font-body text-xs tracking-widest uppercase px-6 py-3 hover:bg-primary-foreground/10 transition-colors"
          >
            Our Story <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-4 py-24">
        <div className="max-w-xl mx-auto text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">Stay in the loop</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-foreground mb-4">Join Our Community</h2>
          <p className="font-body text-sm text-muted-foreground mb-8">
            Be the first to know about new products, exclusive offers, and beauty tips.
          </p>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                const response = await newsletterService.subscribe(email);
                setEmail("");
                toast.success(response.message || "Welcome to Authentic Beauty Code! 💋");
              } catch (error: any) {
                toast.error(error.message || "Something went wrong. Please try again.");
              }
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 bg-secondary text-secondary-foreground font-body text-sm px-5 py-4 border border-border placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
            <button
              type="submit"
              className="bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase px-8 py-4 hover:bg-primary/90 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
}
