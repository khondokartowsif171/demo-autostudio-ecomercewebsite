import { useState } from "react";

const testimonials = [
  {
    name: "Rafiq Hasan",
    location: "Gulshan, Dhaka",
    car: "Toyota Land Cruiser Prado",
    text: "Auto Studio's tire recommendation was spot-on. The Pirelli Scorpion ATR handles Dhaka's roads incredibly well — even during monsoon. Professional installation and fair pricing. My go-to for all auto needs!",
    rating: 5,
    avatar: "👨",
  },
  {
    name: "Tahmina Akhter",
    location: "Chittagong",
    car: "Honda Civic",
    text: "Ordered Brembo brake pads online — delivered to Chittagong in 2 days! Genuine parts at competitive prices. The free inspection caught a rotor issue I didn't know about. Highly recommended for all car owners!",
    rating: 5,
    avatar: "👩",
  },
  {
    name: "Kazi Mahmud",
    location: "Sylhet",
    car: "Mitsubishi Pajero Sport",
    text: "Best tire shop in Bangladesh, hands down. Got Yokohama Geolandar tires with 0% EMI. Knowledgeable staff, genuine products, and the mobile service van is a lifesaver. Worth the drive from Sylhet!",
    rating: 5,
    avatar: "👨‍🦱",
  },
  {
    name: "Farhana Rahman",
    location: "Banani, Dhaka",
    car: "Suzuki Swift",
    text: "As a first-time car owner, I was nervous about maintenance. Auto Studio's team explained everything clearly. Got Philips LED bulbs and a new Exide battery with free installation — excellent service!",
    rating: 4,
    avatar: "👩‍🦰",
  },
  {
    name: "Md. Shahadat",
    location: "Rajshahi",
    car: "Toyota Hilux",
    text: "Ordered 4 Michelin Primacy tires for my Hilux with 12-month EMI. Smooth process, genuine warranty card, and the tires arrived perfectly balanced. Auto Studio is setting the standard for Bangladesh's auto industry.",
    rating: 5,
    avatar: "👨‍🦲",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative bg-auto-dark py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(244,162,97,0.03),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-auto-gold text-sm font-semibold tracking-widest uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-orbitron text-white mb-4">
            Loved by{" "}
            <span className="text-gradient">Bangladeshi</span> Drivers
          </h2>
          <p className="text-auto-silver/50 max-w-xl mx-auto text-sm sm:text-base">
            Hear from thousands of satisfied customers across all 64 districts.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="glass rounded-3xl p-8 sm:p-10 relative overflow-hidden">
            <svg
              className="absolute top-6 right-6 w-20 h-20 text-auto-red/5"
              fill="currentColor"
              viewBox="0 0 100 100"
            >
              <path d="M20 20h25v30H30c0 15 5 25 15 30v10C25 85 20 70 20 50V20zm40 0h25v30H70c0 15 5 25 15 30v10C65 85 60 70 60 50V20z" />
            </svg>

            <div className="relative">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl">{testimonials[active].avatar}</span>
                <div>
                  <h4 className="text-white font-bold">{testimonials[active].name}</h4>
                  <p className="text-auto-silver/40 text-xs">
                    {testimonials[active].location} • {testimonials[active].car}
                  </p>
                </div>
                <div className="ml-auto flex gap-0.5 text-auto-gold text-lg">
                  {"★".repeat(testimonials[active].rating)}
                </div>
              </div>
              <p className="text-auto-silver/70 text-sm sm:text-base leading-relaxed italic">
                "{testimonials[active].text}"
              </p>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActive(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === active
                    ? "bg-auto-red w-8"
                    : "w-2.5 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.slice(0, 3).map((t, idx) => (
            <div
              key={idx}
              onClick={() => setActive(idx)}
              className={`glass-light rounded-2xl p-5 cursor-pointer transition-all duration-300 ${
                idx === active
                  ? "border-auto-red/40 scale-[1.02]"
                  : "hover:border-white/10 hover:scale-[1.01]"
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{t.avatar}</span>
                <div>
                  <h4 className="text-white text-sm font-semibold">{t.name}</h4>
                  <p className="text-auto-silver/40 text-[10px]">{t.location}</p>
                </div>
                <div className="ml-auto flex text-auto-gold text-xs">
                  {"★".repeat(t.rating)}
                </div>
              </div>
              <p className="text-auto-silver/50 text-xs leading-relaxed line-clamp-3">
                "{t.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
