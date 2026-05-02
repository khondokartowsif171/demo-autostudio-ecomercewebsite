const services = [
  {
    img: "/images/hero-tire.jpg",
    icon: "🔧",
    title: "Professional Installation",
    desc: "Expert technicians install tires, batteries, and parts with precision using calibrated equipment at our Gulshan service center.",
    features: ["Same-day service", "Torque-calibrated tools", "Free alignment check"],
  },
  {
    img: "/images/suv-tire.jpg",
    icon: "🚚",
    title: "Nationwide Delivery",
    desc: "Fast, reliable shipping to all 64 districts in Bangladesh. Free delivery on orders over ৳10,000 with real-time tracking.",
    features: ["2-3 day delivery", "Real-time tracking", "Cash on delivery"],
  },
  {
    img: "/images/brakes.jpg",
    icon: "🔍",
    title: "Free Vehicle Inspection",
    desc: "Comprehensive 42-point vehicle health check with digital report. Identify brake wear, tire tread depth, and battery health.",
    features: ["Digital report", "Tread depth analysis", "Battery load test"],
  },
  {
    img: "/images/battery.jpg",
    icon: "🛡️",
    title: "Extended Warranty",
    desc: "Up to 5-year warranty on all products. Hassle-free claims process with 48-hour resolution. Transferable coverage.",
    features: ["5-year coverage", "48hr claim resolution", "Transferable warranty"],
  },
  {
    img: "/images/engine-parts.jpg",
    icon: "💰",
    title: "Easy Financing",
    desc: "0% EMI for up to 12 months on purchases over ৳20,000. Partnership with leading Bangladeshi banks and mobile payment platforms.",
    features: ["0% interest EMI", "Instant approval", "bKash/Nagad payment"],
  },
  {
    img: "/images/headlight-set.jpg",
    icon: "🏠",
    title: "Mobile Service Van",
    desc: "Can't come to us? Our mobile service van comes to you — anywhere in Dhaka and Chittagong metro areas with full equipment.",
    features: ["Doorstep service", "Fully equipped van", "Weekend availability"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-auto-dark py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(230,57,70,0.03),transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-auto-gold text-sm font-semibold tracking-widest uppercase mb-4 block">Why Choose Us</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-orbitron text-white mb-4">
            World-Class{" "}
            <span className="text-gradient">Auto Services</span>
          </h2>
          <p className="text-auto-silver/50 max-w-xl mx-auto text-sm sm:text-base">
            From tire installation to complete vehicle maintenance — we provide end-to-end automotive care across Bangladesh.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, idx) => (
            <div
              key={service.title}
              className="group relative glass-light rounded-2xl overflow-hidden hover:border-auto-red/20 transition-all duration-500 hover:-translate-y-1"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Service image */}
              <div className="h-40 overflow-hidden">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-auto-dark via-auto-dark/50 to-transparent" />
                {/* Icon overlay */}
                <span className="absolute top-3 left-3 text-2xl bg-black/50 backdrop-blur-sm w-10 h-10 rounded-xl flex items-center justify-center">
                  {service.icon}
                </span>
              </div>

              {/* Content */}
              <div className="relative p-5 sm:p-6">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-auto-red/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="relative">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-auto-red transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-auto-silver/50 text-sm leading-relaxed mb-4">
                    {service.desc}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-auto-silver/60">
                        <svg className="w-4 h-4 text-auto-red flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
