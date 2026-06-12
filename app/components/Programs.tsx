"use client";
import { Home, Users, Megaphone, Star, BookOpen, ArrowRight } from "lucide-react";

const programs = [
  {
    icon: <Home size={28} />,
    title: "Affordable Housing Support",
    desc: "Safe, quality homes at affordable rates for multi-generational families.",
  },
  {
    icon: <Users size={28} />,
    title: "Family Stability Programs",
    desc: "Resources & support to promote stability, well-being, and long-term success.",
  },
  {
    icon: <Megaphone size={28} />,
    title: "Community Outreach",
    desc: "Engaging neighbors and building stronger, healthier communities together.",
  },
  {
    icon: <Star size={28} />,
    title: "Youth Empowerment",
    desc: "Inspiring, educating, and guiding youth toward positive life choices.",
  },
  {
    icon: <BookOpen size={28} />,
    title: "Housing Guidance Resources",
    desc: "Helping families navigate housing options and access essential resources.",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-20 md:py-28 bg-[#FBF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Left heading */}
          <div className="space-y-6 lg:sticky lg:top-28">
            <span className="text-[#C9922A] text-sm font-bold tracking-widest uppercase">Our Programs</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0a1628] leading-tight">
              Programs That Empower Families and Strengthen Communities
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We offer a variety of programs designed to help families reach
              their housing goals and build a better future.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#0a1628] hover:bg-[#152040] text-white font-bold px-7 py-3.5 rounded-full transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              View All Programs <ArrowRight size={16} />
            </a>
          </div>

          {/* Right — Program cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {programs.map((p, i) => (
              <div
                key={p.title}
                className={`group bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#C9922A]/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  i === 4 ? "sm:col-span-2 sm:max-w-sm" : ""
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-[#C9922A]/10 text-[#C9922A] flex items-center justify-center mb-4 group-hover:bg-[#C9922A] group-hover:text-white transition-all duration-300">
                  {p.icon}
                </div>
                <h3 className="font-bold text-[#0a1628] text-lg mb-2">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
