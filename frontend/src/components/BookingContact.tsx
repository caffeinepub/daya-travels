import { useState } from "react";
import { Phone, MessageCircle, Clock, MapPin, Send } from "lucide-react";

const PHONE = "9122193663";
const WHATSAPP_NUMBER = "919122193663";

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    value: `+91 ${PHONE}`,
    href: `tel:+91${PHONE}`,
    cta: "Call Now",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: `+91 ${PHONE}`,
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Daya Travels! I'd like to book a self drive car in Ranchi.")}`,
    cta: "Chat Now",
    external: true,
  },
  {
    icon: Clock,
    title: "Business Hours",
    value: "Mon–Sun: 7:00 AM – 9:00 PM",
    href: null,
    cta: null,
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Ranchi, Jharkhand – 834001",
    href: "https://maps.google.com/?q=Ranchi+Jharkhand",
    cta: "View Map",
    external: true,
  },
];

const carTypes = ["Hatchback", "Sedan", "SUV", "Any / Not Sure"];

interface FormData {
  name: string;
  phone: string;
  pickupDate: string;
  dropDate: string;
  carType: string;
  message: string;
}

export default function BookingContact() {
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    pickupDate: "",
    dropDate: "",
    carType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hi Daya Travels! I'd like to book a self drive car.\n\n` +
        `Name: ${form.name}\n` +
        `Phone: ${form.phone}\n` +
        `Pickup Date: ${form.pickupDate}\n` +
        `Drop Date: ${form.dropDate}\n` +
        `Car Type: ${form.carType || "Any"}\n` +
        (form.message ? `Message: ${form.message}` : "")
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-dt-charcoal section-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-dt-gold/10 border border-dt-gold/30 text-dt-gold text-xs font-condensed font-600 uppercase tracking-widest px-4 py-1.5 rounded-pill mb-4">
            Book a Car
          </div>
          <h2 className="font-condensed font-800 text-4xl sm:text-5xl lg:text-6xl uppercase text-foreground mb-4">
            Book &amp; <span className="text-gradient-gold">Contact</span>
          </h2>
          <p className="font-sans text-dt-silver text-base sm:text-lg max-w-2xl mx-auto">
            Fill in the form below and we'll send your booking inquiry directly to our WhatsApp. Quick, easy, and instant.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Booking Form */}
          <div className="lg:col-span-3 bg-dt-black border border-border rounded-card p-6 sm:p-8">
            <h3 className="font-condensed font-700 text-2xl uppercase tracking-wide text-foreground mb-6">
              Booking Inquiry
            </h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-dt-gold/10 border border-dt-gold/30 rounded-full flex items-center justify-center mb-4">
                  <MessageCircle size={32} className="text-dt-gold" />
                </div>
                <p className="font-condensed font-700 text-xl text-foreground mb-2">WhatsApp Opened!</p>
                <p className="text-dt-silver font-sans text-sm">
                  Your booking details have been sent to WhatsApp. We'll confirm shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block font-condensed font-600 text-sm uppercase tracking-wider text-dt-silver mb-2">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Kumar"
                      className="w-full bg-dt-charcoal border border-border rounded-sharp px-4 py-3 text-foreground font-sans text-sm placeholder:text-muted-foreground focus:outline-none focus:border-dt-gold focus:ring-1 focus:ring-dt-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block font-condensed font-600 text-sm uppercase tracking-wider text-dt-silver mb-2">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. 9876543210"
                      className="w-full bg-dt-charcoal border border-border rounded-sharp px-4 py-3 text-foreground font-sans text-sm placeholder:text-muted-foreground focus:outline-none focus:border-dt-gold focus:ring-1 focus:ring-dt-gold transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="pickupDate" className="block font-condensed font-600 text-sm uppercase tracking-wider text-dt-silver mb-2">
                      Pickup Date *
                    </label>
                    <input
                      id="pickupDate"
                      name="pickupDate"
                      type="date"
                      required
                      min={today}
                      value={form.pickupDate}
                      onChange={handleChange}
                      className="w-full bg-dt-charcoal border border-border rounded-sharp px-4 py-3 text-foreground font-sans text-sm focus:outline-none focus:border-dt-gold focus:ring-1 focus:ring-dt-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="dropDate" className="block font-condensed font-600 text-sm uppercase tracking-wider text-dt-silver mb-2">
                      Drop Date *
                    </label>
                    <input
                      id="dropDate"
                      name="dropDate"
                      type="date"
                      required
                      min={form.pickupDate || today}
                      value={form.dropDate}
                      onChange={handleChange}
                      className="w-full bg-dt-charcoal border border-border rounded-sharp px-4 py-3 text-foreground font-sans text-sm focus:outline-none focus:border-dt-gold focus:ring-1 focus:ring-dt-gold transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="carType" className="block font-condensed font-600 text-sm uppercase tracking-wider text-dt-silver mb-2">
                    Car Type
                  </label>
                  <select
                    id="carType"
                    name="carType"
                    value={form.carType}
                    onChange={handleChange}
                    className="w-full bg-dt-charcoal border border-border rounded-sharp px-4 py-3 text-foreground font-sans text-sm focus:outline-none focus:border-dt-gold focus:ring-1 focus:ring-dt-gold transition-colors"
                  >
                    <option value="">Select car type</option>
                    {carTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-condensed font-600 text-sm uppercase tracking-wider text-dt-silver mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Any specific requirements, pickup location, etc."
                    className="w-full bg-dt-charcoal border border-border rounded-sharp px-4 py-3 text-foreground font-sans text-sm placeholder:text-muted-foreground focus:outline-none focus:border-dt-gold focus:ring-1 focus:ring-dt-gold transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-dt-gold hover:bg-dt-gold-light text-dt-black font-condensed font-700 text-base uppercase tracking-wider py-4 rounded-sharp shadow-gold-glow hover:shadow-gold-glow transition-all duration-200"
                >
                  <Send size={18} aria-hidden="true" />
                  Send Booking via WhatsApp
                </button>

                <p className="text-xs text-dt-silver text-center font-sans">
                  Clicking the button will open WhatsApp with your booking details pre-filled.
                </p>
              </form>
            )}
          </div>

          {/* Contact Cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-dt-black border border-border rounded-card p-5 flex items-start gap-4"
                >
                  <div className="flex items-center justify-center w-11 h-11 bg-dt-gold/10 border border-dt-gold/20 rounded-sharp shrink-0">
                    <Icon size={20} className="text-dt-gold" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-condensed font-600 text-sm uppercase tracking-wider text-dt-silver mb-1">
                      {card.title}
                    </p>
                    <p className="font-sans font-500 text-base text-foreground break-words">
                      {card.value}
                    </p>
                    {card.cta && card.href && (
                      <a
                        href={card.href}
                        target={card.external ? "_blank" : undefined}
                        rel={card.external ? "noopener noreferrer" : undefined}
                        className="inline-block mt-2 text-dt-gold font-condensed font-600 text-sm uppercase tracking-wider hover:text-dt-gold-light transition-colors"
                      >
                        {card.cta} →
                      </a>
                    )}
                  </div>
                </div>
              );
            })}

            {/* WhatsApp CTA Banner */}
            <div className="bg-gradient-to-br from-dt-gold/20 to-dt-gold/5 border border-dt-gold/30 rounded-card p-6 text-center mt-2">
              <MessageCircle size={32} className="text-dt-gold mx-auto mb-3" aria-hidden="true" />
              <p className="font-condensed font-700 text-lg uppercase tracking-wide text-foreground mb-1">
                Instant Booking
              </p>
              <p className="font-sans text-sm text-dt-silver mb-4">
                Get instant confirmation via WhatsApp. Available 7 days a week.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Daya Travels! I'd like to book a self drive car in Ranchi.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-dt-gold hover:bg-dt-gold-light text-dt-black font-condensed font-700 text-sm uppercase tracking-wider px-6 py-3 rounded-sharp shadow-gold-glow-sm hover:shadow-gold-glow transition-all duration-200"
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp Us Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
