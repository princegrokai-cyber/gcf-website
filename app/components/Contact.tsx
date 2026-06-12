"use client";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#C9922A] text-sm font-bold tracking-widest uppercase">Get In Touch</span>
          <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-black text-[#0a1628]">
            We're Here to Help
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left — Contact info */}
          <div className="space-y-8">
            <div className="space-y-6">
              {[
                {
                  icon: <Phone size={20} />,
                  label: "Phone",
                  value: "(773) 215-0505",
                  href: "tel:7732150505",
                },
                {
                  icon: <Mail size={20} />,
                  label: "Email",
                  value: "info@goodcollomfoundation.org",
                  href: "mailto:info@goodcollomfoundation.org",
                },
                {
                  icon: <MapPin size={20} />,
                  label: "Address",
                  value: "2532 W Warren Blvd, Chicago, IL 60612",
                  href: "https://maps.google.com/?q=2532+W+Warren+Blvd+Chicago+IL+60612",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("https") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 p-5 rounded-2xl border border-gray-100 hover:border-[#C9922A]/30 hover:bg-[#FBF8F3] transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#C9922A]/10 text-[#C9922A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#C9922A] group-hover:text-white transition-all duration-200">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-0.5">{item.label}</div>
                    <div className="text-[#0a1628] font-semibold group-hover:text-[#C9922A] transition-colors">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Map placeholder */}
            <div
              className="rounded-2xl overflow-hidden h-48 relative"
              style={{ background: "linear-gradient(135deg, #e8f0fe, #d2e3fc)" }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={32} className="text-[#C9922A] mx-auto mb-2" />
                  <div className="font-bold text-[#0a1628]">2532 W Warren Blvd</div>
                  <div className="text-gray-500 text-sm">Chicago, IL 60612</div>
                  <a
                    href="https://maps.google.com/?q=2532+W+Warren+Blvd+Chicago+IL+60612"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-xs font-bold text-[#C9922A] underline hover:no-underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full border-2 border-gray-200 focus:border-[#C9922A] rounded-xl px-4 py-3 text-[#0a1628] placeholder-gray-300 outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="(773) 000-0000"
                  className="w-full border-2 border-gray-200 focus:border-[#C9922A] rounded-xl px-4 py-3 text-[#0a1628] placeholder-gray-300 outline-none transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full border-2 border-gray-200 focus:border-[#C9922A] rounded-xl px-4 py-3 text-[#0a1628] placeholder-gray-300 outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                How Can We Help You?
              </label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us how we can support you or your family..."
                className="w-full border-2 border-gray-200 focus:border-[#C9922A] rounded-xl px-4 py-3 text-[#0a1628] placeholder-gray-300 outline-none transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#C9922A] hover:bg-[#E5B04A] text-white font-bold py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-[#C9922A]/30 hover:-translate-y-0.5"
            >
              {sent ? "Message Sent! ✓" : <>Send Message <Send size={16} /></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
