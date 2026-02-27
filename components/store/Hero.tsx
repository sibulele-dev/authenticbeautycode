"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#fdf0eb] text-stone-700 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
            <svg className="w-3.5 h-3.5 text-[#c87860]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
              <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-1h3.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1v-2a4 4 0 00-4-4h-3V4a1 1 0 00-1-1H3z" />
            </svg>
            SHOP THE COLLECTION
          </div>

          {/* Headline */}
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-light leading-[1.05] text-stone-900 mb-6"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            Inspiring  
            <br />
            confidence,{" "}
            <span className="italic font-normal text-[#c87860]">Shaping your world</span>
          </h1>

          {/* Subtext */}
          <p className="text-sm text-stone-500 leading-relaxed max-w-sm mb-8">
           Authentic Beauty Code provides quality makeup designed for those who strive to be their genuine self. Experience high impact colour and mirror like shine that empowers you to be bold.
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-4">
            <button className="bg-stone-900 text-white text-sm font-medium px-7 py-3  hover:bg-stone-700 transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0">
              View All Shades
            </button>
          </div>
        </div>

        {/* Right — Product Image */}
        <div className="relative flex items-center justify-center">
          {/* Decorative circles */}
          <div className="absolute top-4 right-8 w-32 h-32 rounded-full bg-[#f5ddd5] opacity-60" />
          <div className="absolute top-16 right-32 w-10 h-10 rounded-full bg-[#efc5b4] opacity-40" />
          <div className="absolute bottom-8 right-4 w-20 h-20 rounded-full bg-[#f5ddd5] opacity-30" />
          <div className="absolute -bottom-4 left-16 w-16 h-16 rounded-full bg-[#efc5b4] opacity-25" />

          {/* Product Image */}
          <div className="relative animate-float w-full max-w-sm aspect-square">
            <Image
              src="/images/hero-product.png"
              alt="Authentic Beauty Code skincare product"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
