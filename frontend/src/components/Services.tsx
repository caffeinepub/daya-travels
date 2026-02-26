import { Car, Clock, Shield, Truck, Headphones, Sparkles } from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Self Drive Rental",
    description:
      "Drive yourself with complete freedom. No driver, no restrictions — just pick up the keys and hit the road across Ranchi and Jharkhand.",
  },
  {
    icon: Clock,
    title: "Flexible Durations",
    description:
      "Rent by the hour, day, week, or month. Our flexible plans fit every need — from a quick city errand to a long Jharkhand road trip.",
  },
  {
    icon: Shield,
    title: "Insurance Covered",
    description:
      "All our vehicles come with comprehensive insurance coverage so you can drive with complete peace of mind.",
  },
  {
    icon: Truck,
    title: "Home Delivery",
    description:
      "We deliver the car right to your doorstep anywhere in Ranchi. No need to visit our office — we come to you.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Our team is available round the clock via phone and WhatsApp to assist you with bookings, queries, and roadside help.",
  },
  {
    icon: Sparkles,
    title: "Clean & Maintained Fleet",
    description:
      "Every vehicle is thoroughly cleaned, sanitized, and serviced before your rental. We ensure a safe and comfortable drive.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-dt-charcoal section-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-dt-gold/10 border border-dt-gold/30 text-dt-gold text-xs font-condensed font-600 uppercase tracking-widest px-4 py-1.5 rounded-pill mb-4">
            Why Choose Us
          </div>
          <h2 className="font-condensed font-800 text-4xl sm:text-5xl lg:text-6xl uppercase text-foreground mb-4">
            Our <span className="text-gradient-gold">Services</span>
          </h2>
          <p className="font-sans text-dt-silver text-base sm:text-lg max-w-2xl mx-auto">
            Daya Travels offers a complete self drive car rental experience in Ranchi — from booking to drop-off, we've got you covered.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-dt-black border border-border rounded-card p-6 card-hover group"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-dt-gold/10 border border-dt-gold/20 rounded-sharp mb-5 group-hover:bg-dt-gold/20 transition-colors">
                  <Icon size={24} className="text-dt-gold" aria-hidden="true" />
                </div>
                <h3 className="font-condensed font-700 text-xl uppercase tracking-wide text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="font-sans text-sm text-dt-silver leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
