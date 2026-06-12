"use client";
import { useState, useEffect } from "react";
import { Menu, X, Heart } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", "Our Team", "Programs", "Events", "Contact"];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a1628] shadow-xl" : "bg-[#0a1628]/95"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-[#C9922A] flex items-center justify-center flex-shrink-0">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M14 4L4 10v14h20V10L14 4z" stroke="white" strokeWidth="2" fill="none"/>
                <path d="M10 24V16h8v8" stroke="white" strokeWidth="2"/>
                <circle cx="14" cy="12" r="2" fill="white"/>
              </svg>
            </div>
            <div>
              <div className="text-white font-bold text-sm md:text-base leading-tight">THE GOOD COLLOM</div>
              <div className="text-[#C9922A] text-[10px] md:text-xs tracking-widest uppercase">Foundation</div>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-gray-300 hover:text-[#C9922A] text-sm font-medium transition-colors duration-200 tracking-wide"
              >
                {link.toUpperCase()}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center">
            <a
              href="#donate"
              className="flex items-center gap-2 bg-[#C9922A] hover:bg-[#E5B04A] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-[#C9922A]/30"
            >
              DONATE NOW <Heart size={14} fill="white" />
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? "max-h-screen bg-[#0a1628] border-t border-white/10" : "max-h-0"
        }`}
      >
        <div className="px-4 py-4 space-y-3">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setOpen(false)}
              className="block text-gray-300 hover:text-[#C9922A] font-medium py-2 border-b border-white/5 transition-colors"
            >
              {link}
            </a>
          ))}
          <a
            href="#donate"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 bg-[#C9922A] text-white font-semibold py-3 rounded-full mt-4 transition-all hover:bg-[#E5B04A]"
          >
            DONATE NOW <Heart size={14} fill="white" />
          </a>
        </div>
      </div>
    </nav>
  );
}
