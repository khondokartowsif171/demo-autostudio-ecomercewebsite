import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 15000, suffix: "+", label: "Products Sold" },
  { value: 98, suffix: "%", label: "Customer Satisfaction" },
  { value: 64, suffix: "", label: "Districts Served" },
  { value: 12, suffix: "", label: "Years Experience" },
];

function AnimatedCounter({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const counted = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = end / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= end) { setCount(end); clearInterval(timer); }
            else { setCount(Math.floor(current)); }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-orbitron text-white">
        {count.toLocaleString()}<span className="text-auto-red">{suffix}</span>
      </div>
      <div className="text-xs sm:text-sm text-auto-silver/40 mt-2">{label}</div>
    </div>
  );
}

const brandLogos = [
  { name: "MICHELIN", img: "/images/hero-tire.jpg" },
  { name: "PIRELLI", img: "/images/suv-tire.jpg" },
  { name: "BREMBO", img: "/images/brakes.jpg" },
  { name: "BOSCH", img: "/images/engine-parts.jpg" },
  { name: "PHILIPS", img: "/images/bulbs-lights.jpg" },
  { name: "EXIDE", img: "/images/battery.jpg" },
];

const featuredImages = [
  { src: "/images/hero-tire.jpg", label: "Premium Tires" },
  { src: "/images/brakes.jpg", label: "Brake Systems" },
  { src: "/images/bulbs-lights.jpg", label: "Lighting" },
  { src: "/images/battery.jpg", label: "Batteries" },
];

export default function About() {
  return (
    <section id="about" className="relative bg-auto-carbon py-24 lg:py-32 overflow-hidden">
      {/* Animated road line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-0 right-0 h-px opacity-10"
          style={{
            background: "repeating-linear-gradient(90deg, transparent, transparent 30px, rgba(230,57,70,0.5) 30px, rgba(230,57,70,0.5) 60px)",
            animation: "dash 1s linear infinite",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <div>
            <span className="text-auto-red text-sm font-semibold tracking-widest uppercase mb-4 block">About Us</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-orbitron text-white mb-6 leading-[1.1]">
              Driving Bangladesh's{" "}
              <span className="text-gradient">Automotive</span> Future
            </h2>
            <div className="space-y-4 text-auto-silver/50 text-sm sm:text-base leading-relaxed">
              <p>
                Founded in 2013, <span className="text-white font-semibold">Auto Studio</span>{" "}
                has grown from a small tire shop in Gulshan to Bangladesh's most trusted
                automotive parts destination.
              </p>
              <p>
                We partner with 50+ global brands including Michelin, Pirelli, Brembo,
                Bosch, Philips, NGK and Denso to bring world-class quality to Bangladeshi
                drivers. Every product undergoes rigorous quality checks.
              </p>
              <p>
                Our mission is simple: <span className="text-white">keep Bangladesh moving safely</span>{" "}
                with genuine parts, expert service, and fair prices.
              </p>
            </div>

            {/* Brand Partner Images */}
            <div className="mt-8">
              <p className="text-xs text-auto-silver/30 uppercase tracking-widest mb-4">Trusted Global Partners</p>
              <div className="grid grid-cols-3 gap-3">
                {brandLogos.map((brand) => (
                  <div key={brand.name} className="glass-light rounded-xl p-3 flex items-center gap-3 hover:border-auto-red/20 transition-all duration-300">
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={brand.img} alt={brand.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-xs font-bold text-auto-silver/40 tracking-wider">{brand.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Stats & Gallery */}
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-light rounded-2xl p-5 sm:p-6 hover:border-auto-red/20 transition-all duration-300">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} label={stat.label} />
                </div>
              ))}
            </div>

            {/* Image Gallery */}
            <div className="grid grid-cols-4 gap-3">
              {featuredImages.map((img) => (
                <div key={img.label} className="relative rounded-xl overflow-hidden aspect-square group cursor-pointer border border-white/5 hover:border-auto-red/20 transition-all duration-300">
                  <img src={img.src} alt={img.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-auto-dark/80 to-transparent" />
                  <span className="absolute bottom-2 left-2 text-[9px] text-white font-semibold">{img.label}</span>
                </div>
              ))}
            </div>

            {/* Bangladesh Badge */}
            <div className="glass-light rounded-2xl p-5 flex items-center gap-4">
              <span className="text-4xl">🇧🇩</span>
              <div>
                <p className="text-white font-bold text-sm">Proudly Bangladeshi</p>
                <p className="text-auto-silver/40 text-xs">Serving all 64 districts with nationwide delivery</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
