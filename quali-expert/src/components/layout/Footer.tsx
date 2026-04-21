import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="relative w-10 h-10 flex-shrink-0">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <circle cx="20" cy="32" r="3" fill="white" />
                  <rect x="18.5" y="18" width="3" height="14" fill="white" rx="1.5" />
                  <circle cx="20" cy="16" r="2" fill="#22C55E" />
                  <ellipse cx="12" cy="20" rx="5" ry="7" fill="#22C55E" opacity="0.85" transform="rotate(-20 12 20)" />
                  <ellipse cx="28" cy="20" rx="5" ry="7" fill="#22C55E" opacity="0.85" transform="rotate(20 28 20)" />
                  <ellipse cx="15" cy="11" rx="4" ry="6" fill="#16A34A" opacity="0.9" transform="rotate(-35 15 11)" />
                  <ellipse cx="25" cy="11" rx="4" ry="6" fill="#16A34A" opacity="0.9" transform="rotate(35 25 11)" />
                  <ellipse cx="20" cy="8" rx="3.5" ry="5" fill="#22C55E" />
                  <circle cx="14" cy="6" r="2" fill="#86EFAC" opacity="0.8" />
                  <circle cx="26" cy="6" r="2" fill="#86EFAC" opacity="0.8" />
                  <circle cx="20" cy="3" r="2.5" fill="#4ADE80" />
                </svg>
              </div>
              <span className="text-xl font-bold">Quali-Expert</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
              Des systèmes qualité conçus pour être utilisés, pas pour être ignorés. Nous structurons votre organisation pour libérer sa performance.
            </p>
            <div className="flex items-center gap-3">
              {[Linkedin, Twitter, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-green-500 flex items-center justify-center transition-all duration-200 hover:scale-105"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase text-green-500 mb-5">Navigation</h4>
            <ul className="space-y-3">
              {["Accueil", "Services", "Normes ISO", "À propos", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/\s/g, "").replace("àpropos", "apropos")}`}
                    className="text-sm text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase text-green-500 mb-5">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:contact@quali-expert.ma" className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors group">
                  <Mail size={15} className="text-green-500 flex-shrink-0" />
                  contact@quali-expert.ma
                </a>
              </li>
              <li>
                <a href="tel:+212600000000" className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors">
                  <Phone size={15} className="text-green-500 flex-shrink-0" />
                  +212 6 00 00 00 00
                </a>
              </li>
              <li>
                <span className="flex items-start gap-2.5 text-sm text-gray-400">
                  <MapPin size={15} className="text-green-500 flex-shrink-0 mt-0.5" />
                  Casablanca, Maroc
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {currentYear} Quali-Expert. Tous droits réservés.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Mentions légales</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
