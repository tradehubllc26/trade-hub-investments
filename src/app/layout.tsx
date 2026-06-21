import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Trade Hub Investments - Elite Cryptocurrency Investment & Intelligence",
  description: "Access institutional-grade investment strategies, advanced market intelligence, and expert recovery services for the world's most promising digital assets.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-[#0a0a0f] text-[#f8fafc] antialiased">
        {/* Animated background orbs */}
        <div className="gradient-orb w-[600px] h-[600px] bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] -top-[300px] -right-[300px] animate-float" />
        <div className="gradient-orb w-[800px] h-[800px] bg-gradient-to-br from-[#60a5fa] to-[#14b8a6] -bottom-[400px] -left-[400px] animate-float" style={{animationDelay: '2s'}} />
        <div className="gradient-orb w-[400px] h-[400px] bg-gradient-to-br from-[#10b981] to-[#3b82f6] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-float" style={{animationDelay: '4s'}} />
        
        <Navbar />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}