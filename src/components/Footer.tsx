"use client";

import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { href: "/services", label: "Investment Plans" },
      { href: "/recovery", label: "Recovery Services" },
      { href: "/markets", label: "Market Intelligence" },
      { href: "/contact", label: "Consultation" },
    ],
    company: [
      { href: "/about", label: "About Us" },
      { href: "/results", label: "Client Results" },
      { href: "/blog", label: "Market Blog" },
      { href: "/faq", label: "FAQ" },
    ],
    legal: [
      { href: "#", label: "Terms of Service" },
      { href: "#", label: "Privacy Policy" },
      { href: "#", label: "Risk Disclosure" },
      { href: "#", label: "Cookie Policy" },
    ],
  };

  return (
    <footer className="bg-[#0a0a0f] border-t border-[#6366f1]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-black text-lg">
                TH
              </div>
              <span className="font-bold text-2xl text-[#e0f2fe]">Trade Hub Investments</span>
            </Link>
            <p className="text-[#94a3b8] mb-6 max-w-md">
              Elite cryptocurrency investment management with institutional-grade strategies and proven results. Trusted by 2,500+ investors worldwide.
            </p>
            <div className="flex gap-4">
              {["twitter", "linkedin", "telegram", "youtube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3b82f6]/20 to-[#06b6d4]/20 flex items-center justify-center text-[#94a3b8] hover:text-white hover:from-[#3b82f6] hover:to-[#06b6d4] transition-all"
                >
                  <span className="text-xs uppercase">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[#94a3b8] hover:text-[#3b82f6] transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[#94a3b8] hover:text-[#3b82f6] transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[#94a3b8] hover:text-[#3b82f6] transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 p-8 card">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold mb-2">Stay Updated with Market Insights</h3>
              <p className="text-[#94a3b8]">Get weekly crypto market analysis and investment tips delivered to your inbox.</p>
            </div>
            <form className="flex gap-3 w-full md:w-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white placeholder-[#94a3b8] focus:outline-none focus:border-[#3b82f6] w-full md:w-64"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-semibold whitespace-nowrap hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[#6366f1]/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#94a3b8] text-sm">
            &copy; {currentYear} Trade Hub Investments. All rights reserved.
          </p>
          <p className="text-[#94a3b8] text-xs max-w-2xl text-center md:text-right">
            Disclaimer: Cryptocurrency investments carry risk. Past performance does not guarantee future results.
          </p>
        </div>
      </div>
    </footer>
  );
}