import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

const tyreBrands = ["Michelin", "Continental", "Pirelli", "Bridgestone", "Dunlop", "Yokohama", "Goodyear", "Cooper", "BFGoodrich"];

const megaMenu = {
  Tyres: {
    subCategories: [
      { name: "Car Tyres", href: "#products" },
      { name: "SUV Tyres", href: "#products" },
      { name: "By Brand", brands: tyreBrands },
      { name: "By Rim Size", sizes: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22] },
    ],
    image: "/images/hero-tire.jpg",
  },
  Brakes: {
    subCategories: [
      { name: "Brake Pads", href: "#products" },
      { name: "Brake Shoes", href: "#products" },
      { name: "Brake Fluid", href: "#products" },
      { name: "Brake Discs", href: "#products" },
    ],
    image: "/images/brakes.jpg",
  },
  "Bulbs & Lights": {
    subCategories: [
      { name: "LED Bulbs", href: "#products" },
      { name: "HID Xenon", href: "#products" },
      { name: "Halogen", href: "#products" },
      { name: "Headlight Sets", href: "#products" },
    ],
    image: "/images/bulbs-lights.jpg",
  },
  Electricals: {
    subCategories: [
      { name: "Ignition Coil", href: "#products" },
      { name: "AC Fuel Pump", href: "#products" },
      { name: "Head Light Set", href: "#products" },
      { name: "Sensors", href: "#products" },
    ],
    image: "/images/ignition-coil.jpg",
  },
  Engine: {
    subCategories: [
      { name: "Oil Filters", href: "#products" },
      { name: "Spark Plugs", href: "#products" },
      { name: "Air Filters", href: "#products" },
      { name: "Belts & Hoses", href: "#products" },
    ],
    image: "/images/engine-parts.jpg",
  },
  Battery: {
    subCategories: [
      { name: "65Ah Range", href: "#products" },
      { name: "80Ah Range", href: "#products" },
      { name: "55Ah Range", href: "#products" },
      { name: "Battery Accessories", href: "#products" },
    ],
    image: "/images/battery.jpg",
  },
};

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products", mega: true },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenDashboard }: { onOpenDashboard?: () => void }) {
  const { totalItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeMegaSection, setActiveMegaSection] = useState("Tyres");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-auto-dark/90 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group flex-shrink-0">
            <div className="relative w-10 h-10 lg:w-12 lg:h-12">
              <div className="absolute inset-0 bg-gradient-to-br from-auto-red to-auto-gold rounded-xl rotate-6 group-hover:rotate-12 transition-transform duration-300" />
              <div className="absolute inset-0 bg-auto-carbon rounded-xl flex items-center justify-center border border-white/10">
                <span className="text-lg lg:text-xl font-bold font-orbitron text-white tracking-tighter">
                  A<span className="text-auto-red">S</span>
                </span>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold font-orbitron text-white tracking-wider">
                AUTO<span className="text-auto-red">STUDIO</span>
              </span>
              <span className="block text-[10px] text-auto-silver/60 tracking-[0.2em] uppercase leading-none">
                Bangladesh
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.mega && setMegaOpen(true)}
                onMouseLeave={() => item.mega && setMegaOpen(false)}
              >
                <a
                  href={item.href}
                  className="relative px-4 py-2 text-sm font-medium text-auto-silver/70 hover:text-white transition-colors duration-300 group flex items-center gap-1"
                >
                  {item.label}
                  {item.mega && (
                    <svg className={`w-3 h-3 transition-transform ${megaOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-auto-red group-hover:w-3/4 transition-all duration-300 rounded-full" />
                </a>

                {/* Mega Menu */}
                {item.mega && megaOpen && (
                  <div className="absolute top-full left-0 mt-0 w-[700px] glass border border-white/10 rounded-2xl p-6 shadow-2xl shadow-black/50 animate-scale-in">
                    <div className="flex gap-6">
                      {/* Category Tabs */}
                      <div className="w-48 flex-shrink-0 border-r border-white/5 pr-4 space-y-1">
                        {Object.keys(megaMenu).map((cat) => (
                          <button
                            key={cat}
                            onMouseEnter={() => setActiveMegaSection(cat)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                              activeMegaSection === cat
                                ? "bg-auto-red/10 text-auto-red"
                                : "text-auto-silver/50 hover:text-white hover:bg-white/5"
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>

                      {/* Mega Content */}
                      <div className="flex-1">
                        <div className="flex gap-6">
                          <div className="flex-1">
                            <h4 className="text-white font-bold text-sm mb-3">{activeMegaSection}</h4>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                              {megaMenu[activeMegaSection as keyof typeof megaMenu].subCategories.map((sub: any) => (
                                <div key={sub.name}>
                                  <a
                                    href={sub.href || "#products"}
                                    className="text-auto-silver/50 text-xs hover:text-auto-red transition-colors duration-300"
                                  >
                                    {sub.name}
                                  </a>
                                  {sub.brands && (
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {sub.brands.slice(0, 6).map((b: string) => (
                                        <span key={b} className="text-[9px] text-auto-silver/30 bg-white/3 px-1.5 py-0.5 rounded">
                                          {b}
                                        </span>
                                      ))}
                                      <span className="text-[9px] text-auto-red">+{sub.brands.length - 6} more</span>
                                    </div>
                                  )}
                                  {sub.sizes && (
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {sub.sizes.map((s: number) => (
                                        <span key={s} className="text-[9px] text-auto-silver/40 bg-white/3 px-1.5 py-0.5 rounded">
                                          {s}"
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                          {/* Mega image */}
                          <div className="w-40 h-40 rounded-xl overflow-hidden flex-shrink-0 border border-white/5">
                            <img
                              src={megaMenu[activeMegaSection as keyof typeof megaMenu].image}
                              alt={activeMegaSection}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+8801864646767"
              className="text-auto-silver/40 hover:text-white text-xs font-medium transition-colors duration-300"
            >
              📞 +88 01864-646767
            </a>
            {totalItems > 0 && (
              <span className="bg-auto-red/10 text-auto-red text-xs font-bold px-3 py-1 rounded-full border border-auto-red/20">
                🛒 {totalItems}
              </span>
            )}
            {onOpenDashboard && (
              <button
                onClick={onOpenDashboard}
                className="px-3 py-1.5 rounded-full text-[10px] font-semibold bg-white/5 text-auto-silver/40 hover:text-white border border-white/5 hover:border-white/20 transition-all duration-300"
              >
                📊 Admin
              </button>
            )}
            <a
              href="#contact"
              className="px-5 py-2.5 bg-gradient-to-r from-auto-red to-auto-red-dark text-white text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-auto-red/25 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Get Quote
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg border border-white/10 hover:border-white/20 transition-colors"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={`block w-5 h-0.5 bg-white transition-all duration-300 ${
                  isOpen ? "rotate-45 translate-y-1" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-white transition-all duration-300 ${
                  isOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-white transition-all duration-300 ${
                  isOpen ? "-rotate-45 -translate-y-1" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="glass border-t border-white/5 px-4 py-4 space-y-1 overflow-y-auto max-h-[500px]">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-sm font-medium text-auto-silver/80 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300"
            >
              {item.label}
            </a>
          ))}
          <div className="border-t border-white/5 my-3 pt-3">
            <p className="px-4 text-[10px] text-auto-silver/30 uppercase tracking-widest mb-2">Categories</p>
            {Object.keys(megaMenu).map((cat) => (
              <a
                key={cat}
                href="#products"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-sm text-auto-silver/60 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300"
              >
                {cat}
              </a>
            ))}
          </div>
          <div className="border-t border-white/5 my-3 pt-3 space-y-2">
            <a href="tel:+8801864646767" className="flex items-center gap-2 px-4 text-sm text-auto-silver/60 hover:text-white transition-colors">
              📞 +88 01864-646767
            </a>
            <p className="flex items-start gap-2 px-4 text-xs text-auto-silver/40">
              📍 11 Green Super Market, Dhaka, Bangladesh
            </p>
          </div>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block mt-2 px-4 py-3 text-center bg-gradient-to-r from-auto-red to-auto-red-dark text-white text-sm font-semibold rounded-xl"
          >
            Get Quote
          </a>
        </div>
      </div>
    </nav>
  );
}
