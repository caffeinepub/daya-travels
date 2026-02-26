import { ChevronDown, MessageCircle, Car } from "lucide-react";

const WHATSAPP_NUMBER = "919122193663";
const WHATSAPP_MSG = encodeURIComponent(
  "Hi Daya Travels! I'd like to book a self drive car in Ranchi. Please share availability and rates."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;

export default function Hero() {
  const scrollToFleet = () => {
    document.getElementById("fleet")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Daya Travels – Self Drive Car Rental Ranchi"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/generated/hero-bg.dim_1440x800.png')" }}
        aria-hidden="true"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-dt-black/70" aria-hidden="true" />
      {/* Grid pattern */}
      <div className="absolute inset-0 hero-grid-pattern opacity-40" aria-hidden="true" />

      {/* Gold accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-dt-gold to-transparent" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-20">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="/assets/generated/daya-travels-logo.dim_400x400.png"
            alt="Daya Travels – Self Drive Car Rental Ranchi"
            className="h-24 w-24 sm:h-28 sm:w-28 rounded-card object-contain shadow-gold-glow"
          />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-dt-gold/10 border border-dt-gold/30 text-dt-gold text-xs font-condensed font-600 uppercase tracking-widest px-4 py-1.5 rounded-pill mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-dt-gold animate-pulse" aria-hidden="true" />
          Ranchi's #1 Self Drive Car Rental
        </div>

        {/* H1 */}
        <h1 className="font-condensed font-900 text-5xl sm:text-6xl lg:text-8xl uppercase tracking-tight text-foreground mb-4 leading-none">
          <span className="text-gradient-gold">Daya</span>{" "}
          <span>Travels</span>
        </h1>

        {/* Tagline */}
        <p className="font-condensed font-500 text-xl sm:text-2xl lg:text-3xl text-dt-silver-light uppercase tracking-widest mb-4">
          Drive on Your Terms · Ranchi, Jharkhand
        </p>

        <p className="font-sans text-base sm:text-lg text-dt-silver max-w-2xl mx-auto mb-10 leading-relaxed">
          Rent hatchbacks, sedans &amp; SUVs at unbeatable daily rates. No driver needed — just you, the road, and freedom. Available 7 days a week.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-dt-gold hover:bg-dt-gold-light text-dt-black font-condensed font-700 text-lg uppercase tracking-wider px-8 py-4 rounded-sharp shadow-gold-glow hover:shadow-gold-glow transition-all duration-200 w-full sm:w-auto justify-center"
          >
            <MessageCircle size={22} aria-hidden="true" />
            Book on WhatsApp
          </a>
          <button
            onClick={scrollToFleet}
            className="flex items-center gap-3 border-2 border-dt-gold text-dt-gold hover:bg-dt-gold hover:text-dt-black font-condensed font-700 text-lg uppercase tracking-wider px-8 py-4 rounded-sharp transition-all duration-200 w-full sm:w-auto justify-center"
          >
            <Car size={22} aria-hidden="true" />
            View Our Fleet
          </button>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            { value: "15+", label: "Cars Available" },
            { value: "24/7", label: "Support" },
            { value: "5★", label: "Rated Service" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-condensed font-800 text-3xl sm:text-4xl text-dt-gold">{stat.value}</div>
              <div className="font-sans text-xs sm:text-sm text-dt-silver uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToFleet}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-dt-gold/60 hover:text-dt-gold transition-colors animate-bounce"
        aria-label="Scroll down to view fleet"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
