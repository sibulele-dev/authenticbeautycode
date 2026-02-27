import Image from "next/image";

const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
        />
      </svg>
    ),
    title: "Uncompromising Quality",
    desc: "Our formulas are developed with a focus on performance. We do not believe in choosing between high impact pigment and a comfortable wear. Our products deliver rich, opaque colour with a high shine finish that stays vivid and fresh throughout your day.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    title: "Shades Made for You",
    desc: "We are dedicated to inclusivity. Every shade in our collection is meticulously tested to ensure it is true to tone on all skin shades. You never have to worry about a colour looking ashy or disappearing; we celebrate the depth and beauty of every complexion",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      </svg>
    ),
    title: "Reliable Local Service",
    desc: "As a brand that understands our local landscape, we prioritise your experience from click to delivery. With trusted partners like Aramex, we ensure your orders arrive safely and swiftly so you can start defining your world without delay.",
  },
];

export default function WhyUs() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="grid md:grid-cols-2 gap-10 mb-16 items-start">
          <h2
            className="text-4xl md:text-5xl font-light leading-tight text-stone-900"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            Why Authentic Beauty Code?
          </h2>

          <p className="text-sm text-stone-500 leading-relaxed md:pt-4 max-w-sm">
            At Authentic Beauty Code, We understand that choosing a a lip      brand is about more than just finding a pretty shade. It is about finding a partner in your self expression. Here is why we believe we are the right choice for your beauty journey.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Product Image */}
          <div className="relative flex items-center justify-center">
            <div className="absolute w-72 h-72 rounded-full bg-[#f7ece7]" />

            <Image
              src="/images/Product_3.png"
              alt="Authentic Beauty Code skincare product"
              width={550}
              height={550}
              className="object-contain relative z-10"
              priority
            />
          </div>

          {/* Features */}
          <div className="space-y-7">
            {features.map((f, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#fdf0eb] text-[#c87860] flex items-center justify-center">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 text-sm mb-1">
                    {f.title}
                  </h3>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}