"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/results", label: "Results" },
  { href: "/markets", label: "Markets" },
  { href: "/recovery", label: "Recovery" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      setIsScrolled(window.scrollY > 20);
    });
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "glass border-b border-[#6366f1]/20" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-black text-lg animate-pulse-glow">
              TH
            </div>
            <span className="font-bold text-xl text-[#e0f2fe] hidden sm:block">Trade Hub</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#94a3b8] hover:text-[#3b82f6] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="hidden sm:block text-sm font-medium text-[#94a3b8] hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="hidden sm:block px-5 py-2.5 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all"
            >
              Get Started
            </Link>
            <Link
              href="/contact"
              className="hidden sm:block px-5 py-2.5 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all"
            >
              Get Started
            </Link>
            <button
              className="lg:hidden p-2 text-[#94a3b8] hover:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
        isMobileMenuOpen ? "max-h-screen" : "max-h-0"
      }`}>
        <div className="glass border-t border-[#6366f1]/20 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-4 py-3 text-[#94a3b8] hover:text-white hover:bg-[#1a1a24] rounded-xl transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="block px-4 py-3 text-[#94a3b8] hover:text-white hover:bg-[#1a1a24] rounded-xl transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Client Login
          </Link>
          <Link
            href="/contact"
            className="block mx-4 my-2 px-4 py-3 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-semibold text-center"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}