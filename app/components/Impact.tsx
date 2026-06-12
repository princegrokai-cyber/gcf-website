"use client";
import { useEffect, useRef, useState } from "react";
import { Backpack, Users, Calendar } from "lucide-react";

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = target / 60;
          const timer = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 20);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </div>
  );
}

export default function Impact() {
  const stats = [
    {
      icon: <Backpack size={32} />,
      value: 750,
      suffix: "+",
      label: "Backpacks Distributed",
    },
    {
      icon: <Users size={32} />,
      value: 1500,
      suffix: "+",
      label: "Guests Welcomed",
    },
    {
      icon: <Calendar size={32} />,
      value: 400,
      suffix: "+",
      label: "Events Participated",
    },
  ];

  return (
    <section className="py-20 md:py-28 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0a1628 0%, #152040 100%)" }}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <svg viewBox="0 0 800 400" className="w-full h-full">
          <circle cx="200" cy="200" r="200" fill="#C9922A"/>
          <circle cx="600" cy="200" r="150" fill="#C9922A"/>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#C9922A] text-sm font-bold tracking-widest uppercase">Our Impact So Far</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-black text-white">
            Stronger Homes.<br />Stronger Futures.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="text-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-[#C9922A] flex justify-center mb-4">{s.icon}</div>
              <div className="text-5xl md:text-6xl font-black text-white mb-2">
                <CountUp target={s.value} suffix={s.suffix} />
              </div>
              <div className="text-gray-400 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
