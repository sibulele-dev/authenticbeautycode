"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/hooks/useCart";

const Navbar = () => {
  const { totalItems, fetchCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto flex items-center justify-between py-4 px-4">
        <Link href="/" className="flex items-center gap-3">
          <img 
            src="/images/Logo.png" 
            alt="Authentic Beauty Code Logo" 
            className="h-10 w-auto object-contain"
          />
          <span className="font-heading text-xl font-bold tracking-tight text-primary">
            Authentic Beauty Code
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="font-body text-sm tracking-widest uppercase text-foreground hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/products" className="font-body text-sm tracking-widest uppercase text-foreground hover:text-primary transition-colors">
            Shop
          </Link>
          <Link href="/about" className="font-body text-sm tracking-widest uppercase text-foreground hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/contact" className="font-body text-sm tracking-widest uppercase text-foreground hover:text-primary transition-colors">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative group">
            <ShoppingBag className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-body font-medium">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)} 
            className="md:hidden text-foreground"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-6 space-y-4 animate-fade-in">
          <Link href="/" onClick={() => setMenuOpen(false)} className="block font-body text-sm tracking-widest uppercase text-foreground hover:text-primary">
            Home
          </Link>
          <Link href="/products" onClick={() => setMenuOpen(false)} className="block font-body text-sm tracking-widest uppercase text-foreground hover:text-primary">
            Shop
          </Link>
          <Link href="/about" onClick={() => setMenuOpen(false)} className="block font-body text-sm tracking-widest uppercase text-foreground hover:text-primary">
            About
          </Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="block font-body text-sm tracking-widest uppercase text-foreground hover:text-primary">
            Contact
          </Link>
        </div>
      )}
    </header>
  );
};


export default Navbar;
