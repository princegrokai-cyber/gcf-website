"use client";
import { Calendar, Users, MapPin, ArrowRight } from "lucide-react";

const events = [
  {
    date: { month: "JUN", day: "21" },
    title: "Summer Kickoff Block Party",
    partner: "A&L Youth & Family Services",
    attendees: "400+ Attendees",
    desc: "Our first community event, held in partnership with AGL Youth and Family Services, brought over 400 attendees together for a fun-filled day of activities, free resources, and youth-focused programs.",
    tag: "Community Event",
    color: "from-[#0a1628] to-[#152040]",
  },
  {
    date: { month: "AUG", day: "05" },
    title: "Back to School Block Party",
    partner: "Good Collom Foundation",
    attendees: "1500+ Guests",
    desc: "We distributed over 750 backpacks filled with school supplies and welcomed 1500 guests to our back to school block party.",
    tag: "Back to School",
    color: "from-[#C9922A] to-[#E5B04A]",
  },
];

export default function Events() {
  return (
    <section id="events" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="text-[#C9922A] text-sm font-bold tracking-widest uppercase">Recent Events</span>
            <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-black text-[#0a1628] leading-tight">
              Building Community.<br />Creating Memories.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border-2 border-[#0a1628] text-[#0a1628] hover:bg-[#0a1628] hover:text-white font-bold px-6 py-3 rounded-full transition-all duration-200 whitespace-nowrap self-start md:self-auto"
          >
            View All Events <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((ev) => (
            <div
              key={ev.title}
              className="group rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image area */}
              <div className={`relative h-52 bg-gradient-to-br ${ev.color} flex items-end p-6`}>
                {/* Date badge */}
                <div className="absolute top-5 left-5 bg-white rounded-xl px-3 py-2 text-center shadow-lg">
                  <div className="text-[#C9922A] text-xs font-black tracking-widest uppercase">{ev.date.month}</div>
                  <div className="text-[#0a1628] font-black text-2xl leading-none">{ev.date.day}</div>
                </div>

                {/* Tag */}
                <span className="absolute top-5 right-5 bg-[#C9922A] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  {ev.tag}
                </span>

                {/* Decorative graphic */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <svg viewBox="0 0 300 200" className="w-full h-full">
                    <circle cx="150" cy="80" r="60" fill="white"/>
                    <circle cx="80" cy="110" r="40" fill="white"/>
                    <circle cx="220" cy="110" r="40" fill="white"/>
                    <path d="M40 180 Q150 130 260 180" stroke="white" strokeWidth="4" fill="none"/>
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4 bg-white">
                <h3 className="text-xl font-black text-[#0a1628] group-hover:text-[#C9922A] transition-colors">
                  {ev.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{ev.desc}</p>

                <div className="flex flex-wrap gap-4 pt-2 text-sm text-gray-500 border-t border-gray-100">
                  <span className="flex items-center gap-1.5">
                    <Users size={14} className="text-[#C9922A]" />
                    {ev.attendees}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-[#C9922A]" />
                    {ev.partner}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
