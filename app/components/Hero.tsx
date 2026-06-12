"use client";
import { ArrowRight, Home, Backpack, Users } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0a1628 0%, #152040 50%, #1a2d55 100%)",
      }}
    >
      {/* Background subtle pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 50%, #C9922A 0%, transparent 50%), radial-gradient(circle at 75% 20%, #C9922A 0%, transparent 40%)",
          }}
        />
      </div>

      {/* Decorative arc */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-white" style={{ borderRadius: "60% 60% 0 0 / 100% 100% 0 0", opacity: 0.03 }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — Text */}
          <div className="text-white space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#C9922A]/20 border border-[#C9922A]/30 text-[#C9922A] text-xs font-semibold px-4 py-2 rounded-full tracking-widest uppercase">
              Chicago's 27th & 28th Wards
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-none tracking-tight">
              <span className="block">Safe Homes.</span>
              <span className="block">Stronger Families.</span>
              <span className="block text-[#C9922A]">Brighter Futures.</span>
            </h1>

            <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-xl">
              Providing safe, affordable housing where multigenerational families
              stay together and children have the foundation to grow, succeed,
              and choose a better path.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#programs"
                className="inline-flex items-center justify-center gap-2 bg-[#C9922A] hover:bg-[#E5B04A] text-white font-bold px-8 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-[#C9922A]/30 hover:-translate-y-0.5"
              >
                Get Support <ArrowRight size={16} />
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-[#C9922A] text-white font-bold px-8 py-4 rounded-full transition-all duration-200 hover:text-[#C9922A]"
              >
                Partner with Us
              </a>
            </div>
          </div>

          {/* Right — Stats card */}
          <div className="flex flex-col gap-4 lg:pl-8">
            {/* Family image placeholder with overlay */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                background: "linear-gradient(145deg, #152040, #1e3060)",
                border: "1px solid rgba(201,146,42,0.2)",
                minHeight: "320px",
              }}
            >
              {/* Abstract family illustration */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <svg viewBox="0 0 400 300" className="w-full h-full">
                  <circle cx="200" cy="80" r="40" fill="#C9922A" />
                  <rect x="165" y="130" width="70" height="90" rx="10" fill="#C9922A" />
                  <circle cx="120" cy="100" r="30" fill="#E5B04A" />
                  <rect x="92" y="140" width="56" height="80" rx="8" fill="#E5B04A" />
                  <circle cx="280" cy="100" r="30" fill="#E5B04A" />
                  <rect x="252" y="140" width="56" height="80" rx="8" fill="#E5B04A" />
                  <circle cx="160" cy="160" r="20" fill="#F0C060" />
                  <rect x="145" y="185" width="30" height="50" rx="6" fill="#F0C060" />
                  <circle cx="240" cy="160" r="20" fill="#F0C060" />
                  <rect x="225" y="185" width="30" height="50" rx="6" fill="#F0C060" />
                  <path d="M60 280 Q200 220 340 280" stroke="#C9922A" strokeWidth="2" fill="none" opacity="0.4" />
                </svg>
              </div>
              <div className="relative p-8 text-center">
                <div className="text-[#C9922A] font-black text-6xl mb-2">GCF</div>
                <div className="text-white text-lg font-semibold">Good Collom Foundation</div>
                <div className="text-gray-400 text-sm mt-2">Empowering families since 2008</div>
              </div>

              {/* Stats overlay */}
              <div className="absolute bottom-0 left-0 right-0 grid grid-cols-3 divide-x divide-white/10 bg-[#0a1628]/80 backdrop-blur-sm">
                {[
                  { icon: <Home size={18} />, val: "15+", label: "Years Experience" },
                  { icon: <Backpack size={18} />, val: "750+", label: "Backpacks Given" },
                  { icon: <Users size={18} />, val: "400+", label: "Event Attendees" },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col items-center py-4 px-2">
                    <div className="text-[#C9922A] mb-1">{s.icon}</div>
                    <div className="text-white font-black text-xl">{s.val}</div>
                    <div className="text-gray-400 text-xs text-center leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12 md:h-16">
          <path d="M0 80L60 72C120 64 240 48 360 42.7C480 37 600 43 720 48C840 53 960 59 1080 56C1200 53 1320 43 1380 37.3L1440 32V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
