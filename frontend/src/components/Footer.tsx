import { Phone, MessageCircle, MapPin, Clock, Heart } from "lucide-react";

const PHONE = "9122193663";
const WHATSAPP_NUMBER = "919122193663";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Fleet", href: "#fleet" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const scrollTo = (href: string) => {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "daya-travels-ranchi"
  );

  return (
    <footer className="bg-dt-black border-t border-border">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/generated/daya-travels-logo.dim_400x400.png"
                alt="Daya Travels logo"
                className="h-12 w-12 rounded-sharp object-contain"
              />
              <div>
                <div className="font-condensed font-800 text-xl text-dt-gold uppercase tracking-wide">
                  Daya Travels
                </div>
                <div className="text-xs text-dt-silver uppercase tracking-widest">
                  Self Drive · Ranchi
                </div>
              </div>
            </div>
            <p className="font-sans text-sm text-dt-silver leading-relaxed mb-5">
              Ranchi's trusted self drive car rental service. Offering hatchbacks, sedans, and SUVs at affordable daily rates across Jharkhand.
            </p>
            <div className="flex gap-3">
              <a
                href={`tel:+91${PHONE}`}
                className="flex items-center justify-center w-10 h-10 bg-dt-charcoal border border-border rounded-sharp text-dt-silver hover:text-dt-gold hover:border-dt-gold transition-colors"
                aria-label="Call Daya Travels"
              >
                <Phone size={16} aria-hidden="true" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 bg-dt-charcoal border border-border rounded-sharp text-dt-silver hover:text-dt-gold hover:border-dt-gold transition-colors"
                aria-label="WhatsApp Daya Travels"
              >
                <MessageCircle size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-condensed font-700 text-base uppercase tracking-widest text-foreground mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                    className="font-sans text-sm text-dt-silver hover:text-dt-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Fleet */}
          <div>
            <h4 className="font-condensed font-700 text-base uppercase tracking-widest text-foreground mb-5">
              Our Fleet
            </h4>
            <ul className="space-y-3">
              {["Hatchbacks", "Sedans", "SUVs", "7-Seater SUVs", "4x4 Off-Road"].map((item) => (
                <li key={item}>
                  <a
                    href="#fleet"
                    onClick={(e) => { e.preventDefault(); scrollTo("#fleet"); }}
                    className="font-sans text-sm text-dt-silver hover:text-dt-gold transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-condensed font-700 text-base uppercase tracking-widest text-foreground mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={15} className="text-dt-gold mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <a href={`tel:+91${PHONE}`} className="font-sans text-sm text-dt-silver hover:text-dt-gold transition-colors">
                    +91 {PHONE}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle size={15} className="text-dt-gold mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-sm text-dt-silver hover:text-dt-gold transition-colors"
                  >
                    WhatsApp: +91 {PHONE}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={15} className="text-dt-gold mt-0.5 shrink-0" aria-hidden="true" />
                <span className="font-sans text-sm text-dt-silver">Mon–Sun: 7 AM – 9 PM</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-dt-gold mt-0.5 shrink-0" aria-hidden="true" />
                <span className="font-sans text-sm text-dt-silver">Ranchi, Jharkhand – 834001</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="font-sans text-xs text-muted-foreground">
            © {year} Daya Travels, Ranchi. All rights reserved. | Self Drive Car Rental Ranchi, Jharkhand
          </p>
          <p className="font-sans text-xs text-muted-foreground flex items-center gap-1">
            Built with{" "}
            <Heart size={12} className="text-dt-gold fill-dt-gold" aria-hidden="true" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-dt-gold hover:text-dt-gold-light transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
