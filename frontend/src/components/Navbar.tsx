import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const PHONE = "9122193663";
const PHONE_HREF = `tel:+91${PHONE}`;

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Fleet", href: "#fleet" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-dt-black/95 backdrop-blur-md shadow-card-dark border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo + Brand */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
            className="flex items-center gap-3 group"
            aria-label="Daya Travels – Home"
          >
            <img
              src="/assets/generated/daya-travels-logo.dim_400x400.png"
              alt="Daya Travels logo"
              className="h-10 w-10 lg:h-12 lg:w-12 rounded-sharp object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className="font-condensed font-800 text-xl lg:text-2xl text-dt-gold tracking-wide uppercase">
                Daya Travels
              </span>
              <span className="text-xs text-dt-silver font-sans font-400 tracking-widest uppercase hidden sm:block">
                Self Drive Car Rental · Ranchi
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="font-condensed font-600 text-base uppercase tracking-wider text-dt-silver-light hover:text-dt-gold transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 bg-dt-gold hover:bg-dt-gold-light text-dt-black font-condensed font-700 text-sm uppercase tracking-wider px-5 py-2.5 rounded-sharp transition-all duration-200 shadow-gold-glow-sm hover:shadow-gold-glow"
            >
              <Phone size={16} aria-hidden="true" />
              {PHONE}
            </a>
          </div>

          {/* Mobile: Phone icon + Hamburger */}
          <div className="flex lg:hidden items-center gap-3">
            <a
              href={PHONE_HREF}
              className="flex items-center justify-center w-10 h-10 bg-dt-gold rounded-sharp text-dt-black"
              aria-label="Call Daya Travels"
            >
              <Phone size={18} aria-hidden="true" />
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center justify-center w-10 h-10 border border-border rounded-sharp text-foreground hover:text-dt-gold hover:border-dt-gold transition-colors"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-dt-charcoal border-t border-border py-4 px-2 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="block font-condensed font-600 text-lg uppercase tracking-wider text-dt-silver-light hover:text-dt-gold hover:bg-dt-charcoal-light px-4 py-3 rounded-sharp transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 px-4">
              <a
                href={PHONE_HREF}
                className="flex items-center justify-center gap-2 w-full bg-dt-gold text-dt-black font-condensed font-700 text-base uppercase tracking-wider py-3 rounded-sharp"
              >
                <Phone size={18} aria-hidden="true" />
                Call {PHONE}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
