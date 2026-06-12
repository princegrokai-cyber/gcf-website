import { Heart, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a1628] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#C9922A] flex items-center justify-center flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                  <path d="M14 4L4 10v14h20V10L14 4z" stroke="white" strokeWidth="2" fill="none"/>
                  <path d="M10 24V16h8v8" stroke="white" strokeWidth="2"/>
                  <circle cx="14" cy="12" r="2" fill="white"/>
                </svg>
              </div>
              <div>
                <div className="font-bold text-sm leading-tight">THE GOOD COLLOM</div>
                <div className="text-[#C9922A] text-[10px] tracking-widest uppercase">Foundation</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Creating safe, affordable homes for multigenerational families in Chicago's 27th and 28th Wards.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-[#C9922A] mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Our Team", "Programs", "Events", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-gray-400 hover:text-[#C9922A] text-sm transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-[#C9922A] mb-5">Programs</h4>
            <ul className="space-y-3">
              {[
                "Affordable Housing",
                "Family Stability",
                "Community Outreach",
                "Youth Empowerment",
                "Housing Guidance",
              ].map((p) => (
                <li key={p}>
                  <a href="#programs" className="text-gray-400 hover:text-[#C9922A] text-sm transition-colors">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-[#C9922A] mb-5">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:7732150505" className="flex items-start gap-3 text-gray-400 hover:text-[#C9922A] text-sm transition-colors">
                  <Phone size={14} className="mt-0.5 flex-shrink-0" />
                  (773) 215-0505
                </a>
              </li>
              <li>
                <a href="mailto:info@goodcollomfoundation.org" className="flex items-start gap-3 text-gray-400 hover:text-[#C9922A] text-sm transition-colors">
                  <Mail size={14} className="mt-0.5 flex-shrink-0" />
                  info@goodcollomfoundation.org
                </a>
              </li>
              <li>
                <span className="flex items-start gap-3 text-gray-400 text-sm">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                  2532 W Warren Blvd,<br />Chicago, IL 60612
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Good Collom Foundation. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Made with <Heart size={12} className="text-[#C9922A]" fill="#C9922A" /> for the community
          </p>
        </div>
      </div>
    </footer>
  );
}
