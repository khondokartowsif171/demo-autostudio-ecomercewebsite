import { useState, useRef, useEffect } from "react";

type Message = {
  role: "user" | "assistant";
  text: string;
};

const autoResponses: Record<string, string> = {
  hello: "Hello! Welcome to Auto Studio BD! 🚗 I can help with tires, brakes, bulbs, batteries, engine parts, and electricals. What are you looking for?",
  hi: "Hi there! 👋 I'm the Auto Studio assistant. Looking for tires, brakes, bulbs, or any auto parts? Just ask!",
  tire: "We stock premium tires from Michelin, Continental, Pirelli, Bridgestone, Dunlop, Yokohama, Goodyear, Cooper & BFGoodrich! Prices start from ৳15,800. Filter by brand or rim size (13\"-22\"). Which car do you drive?",
  tires: "We carry 9 world-class tire brands: Michelin, Pirelli, Continental, Bridgestone, Yokohama, Goodyear, Dunlop, Cooper & BFGoodrich. Available in all rim sizes from 13\" to 22\". Prices from ৳15,800 to ৳31,200. Free installation included!",
  brake: "🛑 We have complete brake solutions: Brembo Ceramic Pads (৳8,500), Bosch QuietCast (৳6,200), TRW Brake Shoes (৳3,400), ATE DOT 4 Fluid (৳1,200), and Bosch DOT 5.1 Fluid (৳1,800). What's your car model?",
  brakes: "Our brake range includes: Brake Pads (Brembo, Bosch from ৳6,200), Brake Shoes (TRW, ATE from ৳2,800), Brake Fluid (ATE DOT4 ৳1,200, Bosch DOT5.1 ৳1,800). All genuine with warranty!",
  bulb: "💡 We stock Philips & Osram bulbs: LED (H4/H7 from ৳5,500), HID Xenon (D1S/D2S from ৳8,500), Halogen (+200% brightness from ৳1,800). What type and socket do you need?",
  bulbs: "Our lighting range: Philips Ultinon Pro LED (৳6,500), Osram Night Breaker LED (৳5,500), Philips Xenon HID (৳8,500), Osram Halogen (from ৳1,800). Full headlight sets also available!",
  battery: "🔋 We offer Exide 65Ah (৳9,500), Amaron Pro 80Ah (৳12,500), and Bosch Silver 55Ah (৳8,500). All maintenance-free with up to 60-month warranty. Free installation in Dhaka & Chittagong!",
  engine: "⚙️ Engine parts: Bosch Oil Filter (৳1,250), NGK Iridium Spark Plugs (৳3,200/set), Mann Air Filter Combo (৳2,100). All genuine OEM-quality parts with warranty.",
  electrical: "⚡ Electrical parts: NGK Ignition Coil (৳4,200), Bosch Coil Pack 4-set (৳15,800), Denso AC Compressor (৳28,500), Bosch Fuel Pump (৳9,500), Depo Headlight Set (৳18,500), TYC LED Assembly (৳22,500).",
  coil: "NGK Ignition Coil (৳4,200 single) or Bosch Coil Pack set of 4 (৳15,800). 100,000 km lifespan. Direct fit for most Japanese and European cars.",
  price: "Our prices: Tires ৳15,800-31,200 | Brake Pads ৳6,200-8,500 | Brake Fluid ৳1,200-1,800 | LED Bulbs ৳5,500-6,500 | HID ৳8,500-9,200 | Halogen ৳1,800-2,200 | Battery ৳8,500-12,500 | Engine Parts ৳1,250-3,200 | Electricals ৳4,200-28,500. 0% EMI available over ৳20,000!",
  delivery: "🚚 We deliver to all 64 districts in Bangladesh! 2-3 day delivery. FREE shipping on orders over ৳10,000. Cash on delivery available. Order tracking provided.",
  warranty: "🛡️ All products come with manufacturer warranty — tires up to 70,000km, batteries up to 60 months, parts up to 5 years. Claims processed within 48 hours.",
  install: "🔧 Free professional installation at our Gulshan center for tires, batteries & bulbs. Same-day service. Mobile service van covers Dhaka & Chittagong metro areas!",
  contact: "📞 Call/WhatsApp: +88 01864-646767 | 📧 hello@autostudiobd.com | 📍 11 Green Super Market, Dhaka, Bangladesh | Open Sat-Thu, 9AM-9PM.",
  brand: "We stock 9 premium brands: Michelin, Pirelli, Continental, Bridgestone, Yokohama, Goodyear, Dunlop, Cooper & BFGoodrich. Plus Brembo, Bosch, NGK, Denso, Philips, Osram, Exide, Amaron, TRW, ATE, Depo & TYC.",
  michelin: "Michelin Primacy 4+ (৳22,500) and Pilot Sport 5 (৳25,800) in stock! World's #1 tire brand. 70,000km warranty. Available in various sizes.",
  pirelli: "Pirelli Scorpion ATR SUV tire (৳28,500) and Cinturato P7 car tire (৳19,200). Italian performance. 60,000km warranty.",
  help: "I can help with:\n• 🚗 Tires by brand (9 brands) & rim size (13\"-22\")\n• 🛑 Brakes: Pads, Shoes, Fluid\n• 💡 Bulbs: LED, HID, Halogen\n• ⚡ Electrical: Coils, AC Pump, Headlights\n• 🔋 Batteries: 55-80Ah range\n• ⚙️ Engine parts & filters\n• 🚚 Nationwide delivery\n• 💰 0% EMI & pricing\n\nJust ask!",
  default:
    "Great question! 🚗 I can help you with:\n\n• Tires (9 brands, all rim sizes)\n• Brakes (Pads, Shoes, Fluid)\n• Bulbs (LED, HID, Halogen)\n• Electrical Parts\n• Batteries\n• Engine Parts\n\nOr call/WhatsApp us at +88 01864-646767. What product are you looking for?",
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const [key, response] of Object.entries(autoResponses)) {
    if (lower.includes(key)) return response;
  }
  return autoResponses.default;
}

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "👋 Hello! I'm your Auto Studio assistant. Ask me about tires (9 brands, all sizes), brakes, bulbs, batteries, or any auto parts!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Message = { role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(trimmed);
      setMessages((prev) => [...prev, { role: "assistant", text: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSend();
  };

  const quickReplies = [
    "Tire prices?",
    "Brake pads?",
    "LED bulbs?",
    "Battery price?",
    "Delivery info",
    "Michelin tires",
  ];

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-24 left-6 z-50 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl ${
          isOpen
            ? "bg-auto-carbon border border-white/10 rotate-90"
            : "bg-gradient-to-br from-auto-blue to-auto-teal hover:scale-110 animate-pulse-glow"
        }`}
        style={isOpen ? {} : { animationDuration: "4s" }}
        aria-label="AI Chat Assistant"
      >
        {isOpen ? (
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 00 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
          </svg>
        )}
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-40 left-6 z-50 w-[340px] sm:w-[380px] transition-all duration-500 origin-bottom-left ${
          isOpen
            ? "scale-100 opacity-100 translate-y-0"
            : "scale-95 opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <div className="glass rounded-2xl overflow-hidden shadow-2xl border border-white/10">
          {/* Header */}
          <div className="bg-gradient-to-r from-auto-blue to-auto-teal px-5 py-4 flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-xl">🤖</span>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-auto-blue" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Auto Studio AI</h4>
              <p className="text-white/60 text-[10px] flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                Online now
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="h-[350px] overflow-y-auto p-4 space-y-3 bg-auto-dark/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed animate-scale-in ${
                    msg.role === "user"
                      ? "bg-auto-red text-white rounded-br-md"
                      : "bg-white/5 text-auto-silver/80 rounded-bl-md border border-white/5"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 px-5 py-3 rounded-2xl rounded-bl-md border border-white/5 flex gap-1.5">
                  <span className="w-2 h-2 bg-auto-silver/40 rounded-full bounce-dot" />
                  <span className="w-2 h-2 bg-auto-silver/40 rounded-full bounce-dot" />
                  <span className="w-2 h-2 bg-auto-silver/40 rounded-full bounce-dot" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {messages.length <= 1 && (
            <div className="px-4 py-2 flex flex-wrap gap-1.5 bg-auto-dark/30 border-t border-white/5">
              {quickReplies.map((qr) => (
                <button
                  key={qr}
                  onClick={() => {
                    setMessages((prev) => [...prev, { role: "user", text: qr }]);
                    setIsTyping(true);
                    setTimeout(() => {
                      setMessages((prev) => [...prev, { role: "assistant", text: getResponse(qr) }]);
                      setIsTyping(false);
                    }, 800);
                  }}
                  className="px-3 py-1.5 bg-white/5 hover:bg-auto-red/20 text-auto-silver/60 hover:text-white text-[11px] rounded-full border border-white/5 hover:border-auto-red/30 transition-all duration-300"
                >
                  {qr}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-3 border-t border-white/5 bg-auto-dark/30 flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about tires, brakes, bulbs..."
              className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-auto-silver/30 focus:outline-none focus:border-auto-red/50 transition-all duration-300"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="px-4 py-2.5 bg-auto-red text-white rounded-xl hover:bg-auto-red-dark transition-colors duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
