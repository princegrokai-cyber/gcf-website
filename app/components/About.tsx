"use client";
import { Eye, Target, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div
                  className="rounded-2xl overflow-hidden h-48 md:h-64"
                  style={{ background: "linear-gradient(145deg, #1a2d55, #0a1628)" }}
                >
                  <div className="h-full flex items-center justify-center">
                    <svg viewBox="0 0 200 200" className="w-full h-full opacity-60">
                      <rect x="30" y="80" width="140" height="100" rx="8" fill="#C9922A" opacity="0.3"/>
                      <polygon points="100,20 20,80 180,80" fill="#C9922A" opacity="0.5"/>
                      <rect x="80" y="120" width="40" height="60" rx="4" fill="white" opacity="0.6"/>
                      <rect x="45" y="95" width="30" height="25" rx="3" fill="white" opacity="0.4"/>
                      <rect x="125" y="95" width="30" height="25" rx="3" fill="white" opacity="0.4"/>
                    </svg>
                  </div>
                </div>
                <div
                  className="rounded-2xl overflow-hidden h-36 md:h-44"
                  style={{ background: "linear-gradient(145deg, #C9922A, #E5B04A)" }}
                >
                  <div className="h-full flex items-center justify-center p-4">
                    <div className="text-center text-white">
                      <div className="font-black text-4xl">15+</div>
                      <div className="text-sm font-semibold opacity-90">Years of Housing<br/>Experience</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div
                  className="rounded-2xl overflow-hidden h-36 md:h-44"
                  style={{ background: "linear-gradient(145deg, #152040, #1a2d55)" }}
                >
                  <div className="h-full flex items-center justify-center p-4">
                    <div className="text-center text-white">
                      <div className="font-black text-4xl text-[#C9922A]">750+</div>
                      <div className="text-sm font-semibold opacity-80">Backpacks<br/>Distributed</div>
                    </div>
                  </div>
                </div>
                <div
                  className="rounded-2xl overflow-hidden h-48 md:h-64"
                  style={{ background: "linear-gradient(145deg, #1e3060, #2a4080)" }}
                >
                  <div className="h-full flex items-center justify-center">
                    <svg viewBox="0 0 200 200" className="w-full h-full opacity-60">
                      <circle cx="100" cy="60" r="35" fill="#C9922A" opacity="0.4"/>
                      <circle cx="55" cy="80" r="25" fill="#E5B04A" opacity="0.4"/>
                      <circle cx="145" cy="80" r="25" fill="#E5B04A" opacity="0.4"/>
                      <path d="M20 180 Q100 130 180 180" stroke="#C9922A" strokeWidth="3" fill="none" opacity="0.6"/>
                      <rect x="75" y="105" width="50" height="70" rx="6" fill="white" opacity="0.2"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            {/* Gold accent dot */}
            <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full bg-[#C9922A]/10 border-2 border-[#C9922A]/20" />
          </div>

          {/* Right — Text */}
          <div className="space-y-8">
            <div>
              <span className="text-[#C9922A] text-sm font-bold tracking-widest uppercase">About Us</span>
              <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-black text-[#0a1628] leading-tight">
                A Foundation Built on{" "}
                <span className="text-[#C9922A]">Experience.</span>{" "}
                Driven by Purpose.
              </h2>
            </div>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Good Collom Foundation (GCF) is a nonprofit committed to creating safe,
              affordable homes for multigenerational families. With over 15 years of
              hands-on housing experience, we keep families together and build stable
              environments where children are protected, empowered, and inspired to succeed.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  icon: <Eye size={22} />,
                  label: "Our Vision",
                  text: "Every multigenerational family in Chicago's 27th and 28th Wards has access to safe, stable, and affordable housing.",
                  color: "text-[#C9922A]",
                },
                {
                  icon: <Target size={22} />,
                  label: "Our Mission",
                  text: "Advancing housing justice by creating community homes that keep families together and empower children to build positive futures.",
                  color: "text-[#C9922A]",
                },
                {
                  icon: <Heart size={22} />,
                  label: "Our Values",
                  text: "Integrity · Compassion · Opportunity · Community · Empowerment",
                  color: "text-[#C9922A]",
                },
              ].map((item) => (
                <div key={item.label} className="space-y-2">
                  <div className={`${item.color} font-bold flex items-center gap-2`}>
                    {item.icon}
                    <span className="text-xs tracking-widest uppercase">{item.label}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
