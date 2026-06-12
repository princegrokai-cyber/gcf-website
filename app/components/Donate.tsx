"use client";
import { GraduationCap, Home, Bath, UtensilsCrossed, Heart } from "lucide-react";

const tiers = [
  {
    amount: "$20",
    icon: <GraduationCap size={24} />,
    label: "GCF's Homebuyer Education Class",
  },
  {
    amount: "$500",
    icon: <Home size={24} />,
    label: "Supplies Materials for Home Improvement",
  },
  {
    amount: "$2,000",
    icon: <Bath size={24} />,
    label: "Provides Fixtures for a Renovated Bathroom",
  },
  {
    amount: "$4,000",
    icon: <UtensilsCrossed size={24} />,
    label: "Providing Appliances for Kitchen",
  },
];

export default function Donate() {
  return (
    <section id="donate" className="py-20 md:py-28 bg-[#FBF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <span className="text-[#C9922A] text-sm font-bold tracking-widest uppercase">Get Involved</span>
            <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-black text-[#0a1628] leading-tight">
              Donate to Good Collom Foundation
            </h2>
          </div>
          <div>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Your financial support of GCF enables us to provide affordable housing to
              our neighbors through emergency shelter, affordable rentals, and
              homeownership opportunities. Thank you!
            </p>
          </div>
        </div>

        {/* Donation tiers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
          {tiers.map((t, i) => (
            <div
              key={t.amount}
              className={`group cursor-pointer rounded-2xl p-6 text-center border-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                i === 1
                  ? "border-[#C9922A] bg-[#C9922A]/5"
                  : "border-gray-200 bg-white hover:border-[#C9922A]/50"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 ${
                  i === 1
                    ? "bg-[#C9922A] text-white"
                    : "bg-gray-100 text-[#C9922A] group-hover:bg-[#C9922A] group-hover:text-white"
                }`}
              >
                {t.icon}
              </div>
              <div className="font-black text-3xl text-[#0a1628] mb-2">{t.amount}</div>
              <p className="text-gray-500 text-xs leading-relaxed">{t.label}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div
          className="relative rounded-3xl overflow-hidden text-white p-8 md:p-12"
          style={{ background: "linear-gradient(135deg, #0a1628 0%, #152040 60%, #1a2d55 100%)" }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <circle cx="100" cy="100" r="80" fill="#C9922A"/>
              <circle cx="160" cy="40" r="50" fill="#C9922A"/>
            </svg>
          </div>
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-lg text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-black mb-3">
                A safe home today creates{" "}
                <span className="text-[#C9922A]">endless possibilities</span> for tomorrow.
              </h3>
              <p className="text-gray-300 text-sm md:text-base">
                Your support helps families stay together and children thrive.
              </p>
            </div>
            <a
              href="mailto:info@goodcollomfoundation.org"
              className="flex-shrink-0 flex items-center gap-2 bg-[#C9922A] hover:bg-[#E5B04A] text-white font-bold px-8 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-[#C9922A]/30 hover:-translate-y-0.5"
            >
              Make a Difference <Heart size={16} fill="white" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
