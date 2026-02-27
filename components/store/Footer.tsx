import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/images/Logo.png" 
                alt="Authentic Beauty Code Logo" 
                className="h-10 w-auto object-contain brightness-0 invert"
              />
              <span className="font-heading text-xl font-bold tracking-tight text-primary-foreground">
                Authentic Beauty Code
              </span>
            </div>
            <p className="font-body text-sm opacity-80 leading-relaxed">
              Define your world with our signature high shine liquid lip colours. We provide quality makeup that inspires authenticity, positivity, and courage in every swipe.
            </p>
          </div>
          <div>
            <h4 className="font-body text-sm tracking-widest uppercase mb-4 font-semibold">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/" className="block font-body text-sm opacity-80 hover:opacity-100 transition-opacity">Home</Link>
              <Link href="/products" className="block font-body text-sm opacity-80 hover:opacity-100 transition-opacity">Shop All</Link>
              <Link href="/about" className="block font-body text-sm opacity-80 hover:opacity-100 transition-opacity">About Us</Link>
              <Link href="/contact" className="block font-body text-sm opacity-80 hover:opacity-100 transition-opacity">Contact Us</Link>
            </div>
          </div>
          <div>
            <h4 className="font-body text-sm tracking-widest uppercase mb-4 font-semibold">Contact</h4>
            <div className="space-y-2 font-body text-sm opacity-80">
              <p>hello@authenticsbeautycode.co.za
              </p>
              <p>Available Nationwide</p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="font-body text-xs opacity-60">
              © 2026 authenticbeautycode.com. All rights reserved.
            </p>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4">
                <span className="font-body text-[10px] tracking-widest uppercase opacity-40">Accepted:</span>
                <div className="flex items-center gap-3">
                  {/* Visa Logo Style */}
                  <span className="font-heading text-[10px] font-black italic tracking-tighter bg-primary-foreground/10 px-2 py-0.5 rounded shadow-sm border border-primary-foreground/5">
                    VISA
                  </span>
                  
                  {/* Mastercard Logo Style */}
                  <div className="flex items-center gap-1 bg-primary-foreground/10 px-2 py-0.5 rounded shadow-sm border border-primary-foreground/5">
                    <div className="flex -space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#EB001B]/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#F79E1B]/80" />
                    </div>
                    <span className="font-heading text-[8px] font-bold tracking-tighter">mastercard</span>
                  </div>

                  {/* Google Pay Logo Style */}
                  <div className="flex items-center gap-1 bg-primary-foreground/10 px-2 py-0.5 rounded shadow-sm border border-primary-foreground/5">
                    <div className="flex items-center justify-center w-3 h-3 bg-white rounded-sm">
                      <svg viewBox="0 0 24 24" className="w-2 h-2">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                    </div>
                    <span className="font-heading text-[10px] font-medium tracking-tight">Pay</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 border-l border-primary-foreground/10 pl-6">
                <Link href="/privacy" className="font-body text-[10px] tracking-widest uppercase opacity-60 hover:opacity-100 transition-opacity">Privacy</Link>
                <Link href="/terms" className="font-body text-[10px] tracking-widest uppercase opacity-60 hover:opacity-100 transition-opacity">Terms</Link>
                <Link href="/cookies" className="font-body text-[10px] tracking-widest uppercase opacity-60 hover:opacity-100 transition-opacity">Cookies</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
