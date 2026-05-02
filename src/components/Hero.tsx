import { useEffect, useState } from "react";
import TyreSearchWidget from "./TyreSearchWidget";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { image: "/images/hero-tire.jpg", tag: "Premium Tires", title: "World-Class Tyres", sub: "Michelin • Pirelli • Continental & more" },
    { image: "/images/brakes.jpg", tag: "Brake Systems", title: "Stop With Confidence", sub: "Brembo • Bosch • TRW Performance" },
    { image: "/images/engine-parts.jpg", tag: "Engine Parts", title: "Heart of Your Car", sub: "NGK • Bosch • Denso Genuine Parts" },
    { image: "/images/bulbs-lights.jpg", tag: "Lighting", title: "See The Road Ahead", sub: "Philips • Osram LED/HID/Halogen" },
  ];

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(slideTimer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-auto-dark"
    >
      {/* Background Slideshow */}
      <div className="absolute inset-0">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.tag}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-auto-dark/75 backdrop-blur-[2px]" />
            <div className="absolute inset-0 bg-gradient-to-r from-auto-dark via-auto-dark/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-auto-dark via-transparent to-auto-dark/30" />
          </div>
        ))}

        {/* Slide indicators */}
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1 rounded-full transition-all duration-500 ${
                idx === currentSlide ? "w-8 bg-auto-red" : "w-2 bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-auto-red/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particle ${3 + Math.random() * 4}s linear ${Math.random() * 4}s infinite`,
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
            }}
          />
        ))}
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-auto-red/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-auto-gold/5 rounded-full blur-[120px]" />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-8 lg:py-20">
        {/* Text Header */}
        <div className="text-center lg:text-left mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-auto-red/30 bg-auto-red/5 mb-5 animate-slide-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-auto-red opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-auto-red" />
            </span>
            <span className="text-xs font-medium text-auto-red tracking-wider uppercase">
              {slides[currentSlide].tag}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black font-orbitron text-white leading-[1.1] tracking-tight mb-3 max-w-2xl mx-auto lg:mx-0">
            <span className="text-gradient">{slides[currentSlide].title.split(" ")[0]}</span>{" "}
            {slides[currentSlide].title.split(" ").slice(1).join(" ")}
          </h1>

          <p className="text-sm sm:text-base text-auto-silver/50 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Engineered for Bangladesh's roads — <span className="text-white font-semibold">Auto Studio</span> delivers world-class tyres & auto parts with nationwide shipping.
          </p>
        </div>

        {/* ── TYRE SEARCH WIDGET ── */}
        <TyreSearchWidget />

        {/* Trust Badges + CTA */}
        <div className="flex flex-wrap items-center gap-6 justify-center lg:justify-start mt-8">
          {[
            { value: "10K+", label: "Happy Customers" },
            { value: "50+", label: "Brand Partners" },
            { value: "64", label: "Districts Covered" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-white font-orbitron">{stat.value}</div>
              <div className="text-[10px] sm:text-xs text-auto-silver/50 mt-0.5">{stat.label}</div>
            </div>
          ))}
          <a href="#products" className="px-6 py-3 bg-gradient-to-r from-auto-red to-auto-red-dark text-white font-bold rounded-full hover:shadow-2xl hover:shadow-auto-red/30 hover:scale-105 active:scale-95 transition-all duration-300 text-sm flex items-center gap-2">
            View All Products
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float-slow z-10">
        <span className="text-[10px] text-auto-silver/40 tracking-widest uppercase">Scroll</span>
        <svg className="w-5 h-5 text-auto-red/50 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
