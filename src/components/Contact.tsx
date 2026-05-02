import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [lang, setLang] = useState<"en" | "bn">("en");

  const t = (en: string, bn: string) => lang === "en" ? en : bn;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm({ name: "", phone: "", email: "", message: "" }); }, 4000);
  };

  return (
    <section id="contact" className="relative bg-auto-carbon py-24 lg:py-32">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-auto-red/20 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-auto-red text-sm font-semibold tracking-widest uppercase">{t("Get In Touch", "যোগাযোগ করুন")}</span>
              <button onClick={() => setLang(lang === "en" ? "bn" : "en")} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-auto-silver/40 hover:text-white border border-white/5 transition-all">
                {lang === "en" ? "বাংলা" : "English"}
              </button>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-orbitron text-white mb-6 leading-[1.1]">
              {t("Let's Talk", "চলুন কথা বলি")}{" "}
              <span className="text-gradient">{t("Auto", "অটো")}</span>
            </h2>
            <p className="text-auto-silver/50 text-sm sm:text-base leading-relaxed mb-8">
              {t(
                "Need a quote? Have a question? Our automotive experts are ready to help. Reach out and we'll get back within 2 hours.",
                "কোটেশন দরকার? কোন প্রশ্ন আছে? আমাদের অটোমোটিভ বিশেষজ্ঞরা সাহায্য করতে প্রস্তুত। যোগাযোগ করুন, ২ ঘন্টার মধ্যে উত্তর পাবেন।"
              )}
            </p>

            {/* Contact Cards */}
            <div className="space-y-4">
              {[
                { icon: "📞", label: t("Call Us Anytime", "যেকোনো সময় কল করুন"), value: "+88 01864-646767", sub: t("Sat-Thu, 9AM-9PM", "শনি-বৃহঃ, সকাল ৯টা-রাত ৯টা") },
                { icon: "💬", label: "WhatsApp", value: "+88 01864-646767", sub: t("Instant chat support", "তাৎক্ষণিক চ্যাট সাপোর্ট") },
                { icon: "📧", label: t("Email", "ইমেইল"), value: "hello@autostudiobd.com", sub: t("We reply within 2 hours", "২ ঘন্টার মধ্যে উত্তর") },
                { icon: "📍", label: t("Visit Our Location", "আমাদের অবস্থান"), value: "11 Green Super Market, Dhaka, Bangladesh", sub: t("Open all week", "সারাদিন খোলা") },
              ].map((item) => (
                <div key={item.label} className="glass-light rounded-xl p-4 flex items-center gap-4 hover:border-auto-red/20 transition-all duration-300">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-xs text-auto-silver/40 uppercase tracking-wider">{item.label}</p>
                    <p className="text-white font-semibold text-sm">{item.value}</p>
                    <p className="text-auto-silver/50 text-xs">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-3 mt-8">
              {[
                { label: "Facebook", icon: "📘" },
                { label: "Instagram", icon: "📷" },
                { label: "WhatsApp", icon: "💬" },
                { label: "YouTube", icon: "▶️" },
              ].map((social) => (
                <a key={social.label} href="#" className="w-10 h-10 glass-light rounded-full flex items-center justify-center hover:bg-auto-red hover:border-auto-red transition-all duration-300 hover:scale-110" aria-label={social.label}>
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3 mt-8">
              {[
                { value: "10K+", label: t("Customers", "গ্রাহক") },
                { value: "64", label: t("Districts", "জেলা") },
                { value: "50+", label: t("Brands", "ব্র্যান্ড") },
              ].map((s) => (
                <div key={s.label} className="glass-light rounded-xl p-3 text-center">
                  <div className="text-lg font-bold text-white font-orbitron">{s.value}</div>
                  <div className="text-[10px] text-auto-silver/40">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div className="glass rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center animate-scale-in">
                <span className="text-6xl mb-4">✅</span>
                <h3 className="text-xl font-bold text-white mb-2">{t("Message Sent!", "মেসেজ পাঠানো হয়েছে!")}</h3>
                <p className="text-auto-silver/50 text-sm">{t("We'll get back within 2 hours.", "২ ঘন্টার মধ্যে উত্তর দেব।")}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">
                    {t("Request a", "একটি")} <span className="text-auto-red">{t("Quote", "কোটেশন")}</span>
                  </h3>
                  <span className="text-[10px] text-auto-silver/30 bg-white/5 px-2 py-0.5 rounded-full">
                    {t("OR", "অথবা")} <a href="tel:+8801864646767" className="text-auto-red hover:underline">📞 {t("Call Now", "কল করুন")}</a>
                  </span>
                </div>

                <div>
                  <label className="block text-xs text-auto-silver/50 mb-1.5 uppercase tracking-wider">{t("Full Name *", "সম্পূর্ণ নাম *")}</label>
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t("Your full name", "আপনার পুরো নাম")}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-auto-silver/30 focus:outline-none focus:border-auto-red/50 focus:ring-1 focus:ring-auto-red/30 transition-all" />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-auto-silver/50 mb-1.5 uppercase tracking-wider">{t("Phone *", "ফোন *")}</label>
                    <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+880 1XXX-XXXXXX"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-auto-silver/30 focus:outline-none focus:border-auto-red/50 focus:ring-1 focus:ring-auto-red/30 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs text-auto-silver/50 mb-1.5 uppercase tracking-wider">{t("Email (Optional)", "ইমেইল (ঐচ্ছিক)")}</label>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@email.com"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-auto-silver/30 focus:outline-none focus:border-auto-red/50 focus:ring-1 focus:ring-auto-red/30 transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-auto-silver/50 mb-1.5 uppercase tracking-wider">{t("What do you need?", "আপনার কী প্রয়োজন?")}</label>
                  <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={t("Tell us what tires, parts, or services you're looking for...", "আপনার কী টায়ার, পার্টস বা সার্ভিস প্রয়োজন জানান...")}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-auto-silver/30 focus:outline-none focus:border-auto-red/50 focus:ring-1 focus:ring-auto-red/30 transition-all resize-none" />
                </div>

                <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-auto-red to-auto-red-dark text-white font-bold rounded-xl hover:shadow-xl hover:shadow-auto-red/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
                  {t("Send Message", "মেসেজ পাঠান")}
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                </button>

                <p className="text-center text-[10px] text-auto-silver/30">
                  {t("By submitting, you agree to our Privacy Policy.", "সাবমিট করলে আমাদের প্রাইভেসি পলিসিতে সম্মতি দিচ্ছেন।")}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
