import { useState } from "react";
import { MessageCircle, Fuel, Users, Gauge, Tag } from "lucide-react";

const WHATSAPP_NUMBER = "919122193663";

function getWhatsAppUrl(carName: string) {
  const msg = encodeURIComponent(
    `Hi Daya Travels! I'm interested in renting the ${carName} for self drive in Ranchi. Please share availability and pricing.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

function getPriceInquiryUrl(carName: string) {
  const msg = encodeURIComponent(
    `Hi Daya Travels! Could you please share the price for the ${carName} self drive rental in Ranchi?`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

interface Car {
  name: string;
  image: string;
  category: string;
  fuel: string;
  seats: number;
  transmission: string;
  tag?: string;
}

const cars: Car[] = [
  // Hatchbacks
  {
    name: "Maruti Alto / Amaze",
    image: "/assets/generated/amaze.dim_600x400.png",
    category: "Hatchback",
    fuel: "Petrol",
    seats: 5,
    transmission: "Manual",
    tag: "Best Value",
  },
  {
    name: "Maruti Baleno",
    image: "/assets/generated/baleno.dim_600x400.png",
    category: "Hatchback",
    fuel: "Petrol",
    seats: 5,
    transmission: "Manual / AMT",
  },
  {
    name: "Maruti Fronx",
    image: "/assets/generated/fronx.dim_600x400.png",
    category: "Hatchback",
    fuel: "Petrol",
    seats: 5,
    transmission: "Manual / AMT",
    tag: "New",
  },
  // Sedans
  {
    name: "Maruti Dzire",
    image: "/assets/generated/dzire.dim_600x400.png",
    category: "Sedan",
    fuel: "Petrol / CNG",
    seats: 5,
    transmission: "Manual / AMT",
    tag: "Popular",
  },
  {
    name: "Tata Tigor",
    image: "/assets/generated/tigor.dim_600x400.png",
    category: "Sedan",
    fuel: "Petrol",
    seats: 5,
    transmission: "Manual",
  },
  {
    name: "Hyundai Verna",
    image: "/assets/generated/verna.dim_600x400.png",
    category: "Sedan",
    fuel: "Petrol",
    seats: 5,
    transmission: "Manual / Auto",
    tag: "Premium",
  },
  // SUVs
  {
    name: "Maruti Brezza",
    image: "/assets/generated/brezza.dim_600x400.png",
    category: "SUV",
    fuel: "Petrol",
    seats: 5,
    transmission: "Manual / AMT",
    tag: "Popular",
  },
  {
    name: "Tata Nexon",
    image: "/assets/generated/nexon.dim_600x400.png",
    category: "SUV",
    fuel: "Petrol / EV",
    seats: 5,
    transmission: "Manual / Auto",
  },
  {
    name: "Kia Carens",
    image: "/assets/generated/kia-carens.dim_600x400.png",
    category: "SUV",
    fuel: "Petrol / Diesel",
    seats: 7,
    transmission: "Manual / Auto",
  },
  {
    name: "Kia Carens Sunroof",
    image: "/assets/generated/kia-carens-sunroof.dim_600x400.png",
    category: "SUV",
    fuel: "Petrol / Diesel",
    seats: 7,
    transmission: "Manual / Auto",
    tag: "Sunroof",
  },
  {
    name: "Maruti Ertiga",
    image: "/assets/generated/ertiga.dim_600x400.png",
    category: "SUV",
    fuel: "Petrol / CNG",
    seats: 7,
    transmission: "Manual / Auto",
  },
  {
    name: "Mahindra Scorpio N",
    image: "/assets/generated/scorpio-n.dim_600x400.png",
    category: "SUV",
    fuel: "Diesel",
    seats: 7,
    transmission: "Manual / Auto",
    tag: "Premium",
  },
  {
    name: "Mahindra Scorpio S11",
    image: "/assets/generated/scorpio-s11.dim_600x400.png",
    category: "SUV",
    fuel: "Diesel",
    seats: 7,
    transmission: "Manual",
  },
  {
    name: "Mahindra Thar",
    image: "/assets/generated/thar.dim_600x400.png",
    category: "SUV",
    fuel: "Diesel / Petrol",
    seats: 4,
    transmission: "Manual / Auto",
    tag: "Adventure",
  },
  {
    name: "Mahindra Thar Roxx",
    image: "/assets/generated/thar-rox.dim_600x400.png",
    category: "SUV",
    fuel: "Diesel / Petrol",
    seats: 5,
    transmission: "Manual / Auto",
    tag: "New",
  },
];

const categories = ["All", "Hatchback", "Sedan", "SUV"];

export default function Fleet() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? cars : cars.filter((c) => c.category === activeCategory);

  return (
    <section id="fleet" className="py-20 lg:py-28 bg-dt-black section-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-dt-gold/10 border border-dt-gold/30 text-dt-gold text-xs font-condensed font-600 uppercase tracking-widest px-4 py-1.5 rounded-pill mb-4">
            Self Drive Fleet
          </div>
          <h2 className="font-condensed font-800 text-4xl sm:text-5xl lg:text-6xl uppercase text-foreground mb-4">
            Our <span className="text-gradient-gold">Cars</span>
          </h2>
          <p className="font-sans text-dt-silver text-base sm:text-lg max-w-2xl mx-auto">
            Choose from our well-maintained fleet of hatchbacks, sedans, and SUVs. All cars available for self drive in Ranchi.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-condensed font-600 text-sm uppercase tracking-wider px-5 py-2 rounded-sharp border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-dt-gold text-dt-black border-dt-gold shadow-gold-glow-sm"
                  : "bg-transparent text-dt-silver border-border hover:border-dt-gold hover:text-dt-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((car) => (
            <article
              key={car.name}
              className="bg-dt-charcoal border border-border rounded-card overflow-hidden card-hover group flex flex-col"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[3/2]">
                <img
                  src={car.image}
                  alt={`${car.name} – Self Drive Car Rental Ranchi`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                {car.tag && (
                  <span className="absolute top-3 left-3 bg-dt-gold text-dt-black font-condensed font-700 text-xs uppercase tracking-wider px-2.5 py-1 rounded-sharp">
                    {car.tag}
                  </span>
                )}
                <span className="absolute top-3 right-3 bg-dt-black/70 text-dt-silver font-condensed text-xs uppercase tracking-wider px-2.5 py-1 rounded-sharp border border-border">
                  {car.category}
                </span>
              </div>

              {/* Info */}
              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-condensed font-700 text-lg uppercase tracking-wide text-foreground mb-3">
                  {car.name}
                </h3>

                {/* Specs */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="flex flex-col items-center bg-dt-black rounded-sharp p-2 text-center">
                    <Fuel size={14} className="text-dt-gold mb-1" aria-hidden="true" />
                    <span className="text-xs text-dt-silver font-sans leading-tight">{car.fuel}</span>
                  </div>
                  <div className="flex flex-col items-center bg-dt-black rounded-sharp p-2 text-center">
                    <Users size={14} className="text-dt-gold mb-1" aria-hidden="true" />
                    <span className="text-xs text-dt-silver font-sans leading-tight">{car.seats} Seats</span>
                  </div>
                  <div className="flex flex-col items-center bg-dt-black rounded-sharp p-2 text-center">
                    <Gauge size={14} className="text-dt-gold mb-1" aria-hidden="true" />
                    <span className="text-xs text-dt-silver font-sans leading-tight">{car.transmission.split(" / ")[0]}</span>
                  </div>
                </div>

                {/* Price Inquiry + Book CTA */}
                <div className="mt-auto flex items-center justify-between gap-3">
                  {/* Contact for Price */}
                  <a
                    href={getPriceInquiryUrl(car.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-dt-gold hover:text-dt-gold-light font-condensed font-700 text-xs uppercase tracking-wider transition-colors duration-200"
                    aria-label={`Ask price for ${car.name} on WhatsApp`}
                  >
                    <Tag size={13} aria-hidden="true" />
                    Contact for Price
                  </a>
                  <a
                    href={getWhatsAppUrl(car.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 bg-dt-gold hover:bg-dt-gold-light text-dt-black font-condensed font-700 text-xs uppercase tracking-wider px-3 py-2 rounded-sharp transition-all duration-200 shrink-0"
                    aria-label={`Book ${car.name} on WhatsApp`}
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    Book Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-dt-silver font-sans mb-4">
            Don't see what you're looking for? Contact us for custom requirements.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Daya Travels! I need a custom car rental in Ranchi. Please help.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-dt-gold text-dt-gold hover:bg-dt-gold hover:text-dt-black font-condensed font-700 text-base uppercase tracking-wider px-8 py-3 rounded-sharp transition-all duration-200"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Chat with Us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
