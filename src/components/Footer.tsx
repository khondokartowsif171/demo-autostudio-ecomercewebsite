const footerLinks = {
  Products: ["Performance Tires", "SUV Tires", "Engine Parts", "Brake Systems", "Batteries", "Accessories"],
  Services: ["Tire Installation", "Wheel Alignment", "Vehicle Inspection", "Mobile Service", "EMI Financing"],
  Company: ["About Auto Studio", "Our Partners", "Careers", "Blog", "Press"],
  Support: ["Contact Us", "FAQ", "Warranty Info", "Shipping Policy", "Returns"],
};

export default function Footer({ onOpenLogin }: { onOpenLogin?: () => void }) {
  return (
    <footer className="relative bg-auto-dark border-t border-white/5">
      {/* Newsletter */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="glass rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row items-center gap-6 justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">
                Stay in the <span className="text-auto-red">Fast Lane</span>
              </h3>
              <p className="text-auto-silver/50 text-sm">
                Get exclusive offers, new arrivals, and auto care tips.
              </p>
            </div>
            <form
              className="flex gap-2 w-full lg:w-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 lg:w-64 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-auto-silver/30 focus:outline-none focus:border-auto-red/50 transition-all duration-300"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-auto-red text-white font-semibold rounded-xl hover:bg-auto-red-dark transition-colors duration-300 whitespace-nowrap text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-gradient-to-br from-auto-red to-auto-gold rounded-xl rotate-6" />
                <div className="absolute inset-0 bg-auto-carbon rounded-xl flex items-center justify-center border border-white/10">
                  <span className="text-lg font-bold font-orbitron text-white">
                    A<span className="text-auto-red">S</span>
                  </span>
                </div>
              </div>
              <span className="text-lg font-bold font-orbitron text-white">
                AUTO<span className="text-auto-red">STUDIO</span>
              </span>
            </div>
            <p className="text-auto-silver/40 text-xs leading-relaxed mb-4">
              Bangladesh's #1 destination for premium tires and genuine automobile
              parts. Visit us at 11 Green Super Market, Dhaka, Bangladesh. Serving all 64 districts.
            </p>
            <div className="flex gap-2">
              {["📘", "📷", "💬", "▶️"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 glass-light rounded-lg flex items-center justify-center hover:bg-auto-red transition-all duration-300"
                  aria-label="Social"
                >
                  <span className="text-sm">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-auto-silver/40 text-xs hover:text-auto-red transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-auto-silver/30 text-xs">
            © {new Date().getFullYear()} Auto Studio BD. All rights reserved.
          </p>
          <div className="flex gap-4 text-auto-silver/30 text-xs">
            <a href="#" className="hover:text-auto-red transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-auto-red transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-auto-red transition-colors">
              Sitemap
            </a>
            {onOpenLogin && (
              <button
                onClick={onOpenLogin}
                className="text-auto-silver/30 hover:text-auto-red transition-colors flex items-center gap-1"
              >
                🔐 Admin
              </button>
            )}
          </div>
          <p className="text-auto-silver/20 text-xs">
            Made with ❤️ in Bangladesh 🇧🇩
          </p>
        </div>
      </div>
    </footer>
  );
}
