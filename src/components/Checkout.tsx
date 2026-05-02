import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAdmin } from "../context/AdminContext";
import { districts } from "../data/bangladesh";

function generateOrderNumber(): string {
  const now = new Date();
  const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const timeStr = `${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}${String(now.getSeconds()).padStart(2, "0")}`;
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `AS-${dateStr}-${timeStr}-${rand}`;
}

type PaymentMethod = "cod" | "online";
type Step = 1 | 2 | 3;

export default function Checkout({ onClose }: { onClose: () => void }) {
  const { items, totalPrice, clearCart } = useCart();
  const { addOrder } = useAdmin();
  const [step, setStep] = useState<Step>(1);
  const [districtIdx, setDistrictIdx] = useState<number | null>(null);
  const [upazilaIdx, setUpazilaIdx] = useState<number | null>(null);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [orderNumber] = useState(generateOrderNumber());

  const selectedDistrict = districtIdx !== null ? districts[districtIdx] : null;
  const selectedUpazila = selectedDistrict && upazilaIdx !== null ? selectedDistrict.upazilas[upazilaIdx] : null;
  const deliveryFee = totalPrice >= 10000 ? 0 : 150;
  const grandTotal = totalPrice + deliveryFee;
  const whatsappNumber = "8801864646767";

  const canProceed = districtIdx !== null && upazilaIdx !== null && phone.trim().length >= 10 && name.trim().length > 0;

  const addressFull = [address, selectedUpazila?.name, selectedDistrict?.name, "Bangladesh"].filter(Boolean).join(", ");

  const buildWhatsAppMsg = () => {
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" });
    const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
    const itemRows = items.map((i, idx) =>
      `${idx + 1}. ${i.name}\n   Qty: ${i.quantity} | Price: ৳${(i.price * i.quantity).toLocaleString()}`
    ).join("\n\n");
    const paymentLabel = paymentMethod === "cod" ? "Cash on Delivery" : "Online Payment (bKash/Card/Mobile Banking)";
    return `🛞 *AUTO STUDIO BD — ORDER CONFIRMATION* 🛞%0A%0A📋 *Order #:* ${orderNumber}%0A📅 *Date:* ${dateStr} ${timeStr}%0A%0A👤 *Customer Details*%0A━━━━━━━━━━━━━━━%0A📛 Name: ${name}%0A📞 Phone: ${phone}%0A${email ? `📧 Email: ${email}%0A` : ""}📍 Address: ${addressFull}%0A%0A🛒 *Order Items*%0A━━━━━━━━━━━━━━━%0A%0A${itemRows}%0A%0A💳 *Payment Method*%0A━━━━━━━━━━━━━━━%0A${paymentLabel}%0A%0A💰 *Payment Summary*%0A━━━━━━━━━━━━━━━%0ASubtotal: ৳${totalPrice.toLocaleString()}%0ADelivery: ${deliveryFee === 0 ? "FREE" : "৳" + deliveryFee}%0A*Grand Total: ৳${grandTotal.toLocaleString()}*%0A%0A📌 Please confirm this order by replying YES.`;
  };

  const handlePlaceOrder = () => {
    addOrder({
      id: orderNumber,
      customerName: name,
      phone,
      email: email || undefined,
      address,
      district: selectedDistrict?.name || "",
      upazila: selectedUpazila?.name || "",
      items: items.map((i) => ({ name: i.name, qty: i.quantity, price: i.price })),
      subtotal: totalPrice,
      delivery: deliveryFee,
      total: grandTotal,
      status: "pending",
      date: new Date().toISOString().split("T")[0],
    });
    setStep(3);
  };

  const handleFinalConfirm = () => {
    clearCart();
    setTimeout(onClose, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-auto-carbon border border-white/10 rounded-2xl shadow-2xl animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-auto-carbon/95 backdrop-blur-xl border-b border-white/5 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div>
            <h3 className="text-white font-bold font-orbitron text-base sm:text-lg">Checkout</h3>
            <p className="text-auto-silver/40 text-[10px]">Order # {orderNumber}</p>
          </div>
          <div className="flex items-center gap-1">
            {step === 1 && <span className="text-auto-silver/30 text-[10px]">Step 1 of 3</span>}
            {step === 2 && <span className="text-auto-silver/30 text-[10px]">Step 2 of 3</span>}
            {step === 3 && <span className="text-auto-silver/30 text-[10px]">Step 3 of 3</span>}
            <button onClick={onClose} className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-auto-silver/50 hover:text-white transition-all ml-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="px-4 sm:px-6 pt-4">
          <div className="flex gap-1">
            <div className={`h-1 rounded-full flex-1 transition-all duration-500 ${step >= 1 ? "bg-auto-red" : "bg-white/5"}`} />
            <div className={`h-1 rounded-full flex-1 transition-all duration-500 ${step >= 2 ? "bg-auto-red" : "bg-white/5"}`} />
            <div className={`h-1 rounded-full flex-1 transition-all duration-500 ${step >= 3 ? "bg-auto-red" : "bg-white/5"}`} />
          </div>
          <div className="flex justify-between text-[9px] text-auto-silver/40 mt-1.5 mb-2">
            <span className={step >= 1 ? "text-auto-red" : ""}>Details</span>
            <span className={step >= 2 ? "text-auto-red" : ""}>Payment</span>
            <span className={step >= 3 ? "text-auto-red" : ""}>Confirm</span>
          </div>
        </div>

        {/* ═══════ STEP 1: SHIPPING DETAILS ═══════ */}
        {step === 1 && (
          <div className="p-4 sm:p-6 space-y-4">
            {/* Order Summary */}
            <div className="glass-light rounded-xl p-4 space-y-2">
              <h4 className="text-white font-semibold text-sm">Order Summary</h4>
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-xs">
                  <span className="text-auto-silver/60 truncate max-w-[200px]">{item.name} x{item.quantity}</span>
                  <span className="text-white font-semibold">৳{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t border-white/5 pt-2 flex justify-between text-xs">
                <span className="text-auto-silver/40">Delivery</span>
                <span className={deliveryFee === 0 ? "text-auto-teal font-semibold" : "text-white"}>
                  {deliveryFee === 0 ? "FREE" : "৳" + deliveryFee.toLocaleString()}
                </span>
              </div>
              {totalPrice < 10000 && (
                <p className="text-[10px] text-auto-silver/30 text-center">Add ৳{(10000 - totalPrice).toLocaleString()} more for free delivery</p>
              )}
              <div className="flex justify-between font-bold text-sm pt-1 border-t border-white/5">
                <span className="text-white">Total</span>
                <span className="text-auto-red font-orbitron">৳{grandTotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-[10px] text-auto-silver/40 uppercase tracking-wider mb-1.5">Full Name *</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-auto-silver/30 focus:outline-none focus:border-auto-red/50 focus:ring-1 focus:ring-auto-red/30 transition-all" />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-[10px] text-auto-silver/40 uppercase tracking-wider mb-1.5">Phone Number *</label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                placeholder="+880 1XXX-XXXXXX"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-auto-silver/30 focus:outline-none focus:border-auto-red/50 focus:ring-1 focus:ring-auto-red/30 transition-all" />
            </div>

            {/* Email */}
            <div>
              <label className="block text-[10px] text-auto-silver/40 uppercase tracking-wider mb-1.5">Email Address (Optional)</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-auto-silver/30 focus:outline-none focus:border-auto-red/50 focus:ring-1 focus:ring-auto-red/30 transition-all" />
            </div>

            {/* District */}
            <div>
              <label className="block text-[10px] text-auto-silver/40 uppercase tracking-wider mb-1.5">District *</label>
              <select value={districtIdx ?? ""} onChange={(e) => { setDistrictIdx(e.target.value ? Number(e.target.value) : null); setUpazilaIdx(null); }}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-auto-red/50 transition-all appearance-none cursor-pointer"
                style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23666' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center" }}>
                <option value="" className="bg-auto-carbon text-auto-silver/40">Select District</option>
                {districts.map((d, i) => (
                  <option key={d.name} value={i} className="bg-auto-carbon text-white">{d.name}</option>
                ))}
              </select>
            </div>

            {/* Upazila */}
            {selectedDistrict && (
              <div className="animate-scale-in">
                <label className="block text-[10px] text-auto-silver/40 uppercase tracking-wider mb-1.5">Upazila / Area *</label>
                <select value={upazilaIdx ?? ""} onChange={(e) => setUpazilaIdx(e.target.value ? Number(e.target.value) : null)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-auto-red/50 transition-all appearance-none cursor-pointer"
                  style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23666' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center" }}>
                  <option value="" className="bg-auto-carbon text-auto-silver/40">Select Upazila</option>
                  {selectedDistrict.upazilas.map((u, i) => (
                    <option key={u.name} value={i} className="bg-auto-carbon text-white">{u.name}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Address */}
            <div>
              <label className="block text-[10px] text-auto-silver/40 uppercase tracking-wider mb-1.5">Address Details (Optional)</label>
              <textarea value={address} onChange={(e) => setAddress(e.target.value)} rows={2}
                placeholder="House / Road / Village details..."
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-auto-silver/30 focus:outline-none focus:border-auto-red/50 focus:ring-1 focus:ring-auto-red/30 transition-all resize-none" />
            </div>

            {/* Continue to Payment */}
            <button onClick={() => setStep(2)} disabled={!canProceed}
              className="w-full py-3.5 bg-gradient-to-r from-auto-red to-auto-red-dark text-white font-bold rounded-xl hover:shadow-xl hover:shadow-auto-red/25 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              Continue to Payment
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>

            {!canProceed && (
              <p className="text-center text-[10px] text-auto-silver/30">Fill all required fields (*) to continue</p>
            )}
          </div>
        )}

        {/* ═══════ STEP 2: PAYMENT METHOD ═══════ */}
        {step === 2 && (
          <div className="p-4 sm:p-6 space-y-4">
            <h4 className="text-white font-bold text-sm mb-1">Select Payment Method</h4>

            {/* COD Option */}
            <button
              onClick={() => setPaymentMethod("cod")}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                paymentMethod === "cod"
                  ? "border-auto-red/50 bg-auto-red/5 shadow-lg shadow-auto-red/10"
                  : "border-white/5 bg-white/2 hover:border-white/15"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  paymentMethod === "cod" ? "border-auto-red" : "border-white/15"
                }`}>
                  {paymentMethod === "cod" && <div className="w-2.5 h-2.5 rounded-full bg-auto-red" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-white font-semibold text-sm">Cash on Delivery</span>
                    <span className="text-[9px] text-auto-silver/30 bg-white/5 px-2 py-0.5 rounded-full">COD</span>
                  </div>
                  <p className="text-auto-silver/50 text-xs leading-relaxed">
                    Pay with cash upon delivery. Available across all 64 districts of Bangladesh.
                  </p>
                </div>
                <span className="text-3xl flex-shrink-0">💵</span>
              </div>
            </button>

            {/* Online Payment Option */}
            <button
              onClick={() => setPaymentMethod("online")}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                paymentMethod === "online"
                  ? "border-auto-red/50 bg-auto-red/5 shadow-lg shadow-auto-red/10"
                  : "border-white/5 bg-white/2 hover:border-white/15"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  paymentMethod === "online" ? "border-auto-red" : "border-white/15"
                }`}>
                  {paymentMethod === "online" && <div className="w-2.5 h-2.5 rounded-full bg-auto-red" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-white font-semibold text-sm">Pay Online</span>
                    <span className="text-[9px] text-auto-silver/30 bg-white/5 px-2 py-0.5 rounded-full">bKash / Card / Net Banking</span>
                  </div>
                  <p className="text-auto-silver/50 text-xs leading-relaxed mb-2">
                    Credit/Debit Card · Mobile Banking · Net Banking · bKash · Nagad · Rocket
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-white/5 rounded-md text-[10px] text-auto-silver/50 border border-white/5">💳 Card</span>
                    <span className="px-2 py-1 bg-white/5 rounded-md text-[10px] text-auto-silver/50 border border-white/5">📱 bKash</span>
                    <span className="px-2 py-1 bg-white/5 rounded-md text-[10px] text-auto-silver/50 border border-white/5">📱 Nagad</span>
                    <span className="px-2 py-1 bg-white/5 rounded-md text-[10px] text-auto-silver/50 border border-white/5">📱 Rocket</span>
                    <span className="px-2 py-1 bg-white/5 rounded-md text-[10px] text-auto-silver/50 border border-white/5">🏦 Net Banking</span>
                  </div>
                </div>
                <span className="text-3xl flex-shrink-0">💳</span>
              </div>
            </button>

            {/* Order Summary Mini */}
            <div className="glass-light rounded-xl p-4 space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-auto-silver/40">Subtotal ({items.length} item{items.length > 1 ? "s" : ""})</span>
                <span className="text-white">৳{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-auto-silver/40">Delivery</span>
                <span className={deliveryFee === 0 ? "text-auto-teal font-semibold" : "text-white"}>{deliveryFee === 0 ? "FREE" : "৳" + deliveryFee}</span>
              </div>
              <div className="flex justify-between font-bold text-sm border-t border-white/5 pt-1.5">
                <span className="text-white">Total</span>
                <span className="text-auto-red font-orbitron">৳{grandTotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Privacy notice */}
            <div className="text-center">
              <p className="text-[10px] text-auto-silver/30 leading-relaxed">
                Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our{" "}
                <a href="#" className="text-auto-red hover:underline">privacy policy</a>.
              </p>
            </div>

            {/* Place Order */}
            <button onClick={handlePlaceOrder}
              className="w-full py-3.5 bg-gradient-to-r from-auto-red to-auto-red-dark text-white font-bold rounded-xl hover:shadow-xl hover:shadow-auto-red/25 transition-all duration-300 flex items-center justify-center gap-2">
              Place Order
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </button>

            <button onClick={() => setStep(1)} className="w-full py-2.5 text-auto-silver/40 text-xs hover:text-white transition-colors">
              ← Back to shipping details
            </button>
          </div>
        )}

        {/* ═══════ STEP 3: ORDER CONFIRMED ═══════ */}
        {step === 3 && (
          <div className="p-4 sm:p-6 space-y-4">
            {/* Success */}
            <div className="text-center py-3">
              <span className="text-5xl block mb-3">✅</span>
              <h3 className="text-white font-bold text-xl font-orbitron">Order Confirmed!</h3>
              <p className="text-auto-silver/50 text-xs mt-1 max-w-xs mx-auto">
                Your order has been placed successfully. Send the confirmation via WhatsApp to complete the process.
              </p>
            </div>

            {/* Order Detail Card */}
            <div className="glass-light rounded-xl p-4 space-y-3 border border-white/5">
              <div className="flex justify-between items-center">
                <span className="text-white font-bold text-xs font-orbitron">Order #{orderNumber}</span>
                <span className="text-auto-gold text-[10px] font-semibold">Pending Confirmation</span>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex gap-2"><span className="text-auto-silver/30 w-16">Name:</span><span className="text-white">{name}</span></div>
                <div className="flex gap-2"><span className="text-auto-silver/30 w-16">Phone:</span><span className="text-white">{phone}</span></div>
                {email && <div className="flex gap-2"><span className="text-auto-silver/30 w-16">Email:</span><span className="text-white">{email}</span></div>}
                <div className="flex gap-2"><span className="text-auto-silver/30 w-16">Address:</span><span className="text-white">{addressFull}</span></div>
                <div className="flex gap-2">
                  <span className="text-auto-silver/30 w-16">Payment:</span>
                  <span className="text-white">{paymentMethod === "cod" ? "Cash on Delivery" : "Online Payment (bKash/Card/Mobile Banking)"}</span>
                </div>
              </div>
              <div className="border-t border-white/5 pt-3 space-y-2">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-xs">
                    <span className="text-auto-silver/50">{item.name} x{item.quantity}</span>
                    <span className="text-white">৳{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/5 pt-3 flex justify-between text-sm font-bold">
                <span className="text-white">Total</span>
                <span className="text-auto-red font-orbitron">৳{grandTotal.toLocaleString()}</span>
              </div>
            </div>

            {/* WhatsApp Send Button */}
            <a
              href={`https://wa.me/${whatsappNumber}?text=${buildWhatsAppMsg()}`}
              target="_blank" rel="noopener noreferrer"
              onClick={handleFinalConfirm}
              className="w-full py-3.5 bg-[#25D366] text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-[#1ebe57] transition-all duration-300 hover:shadow-xl hover:shadow-[#25D366]/30"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
              </svg>
              Send via WhatsApp to Confirm
            </a>

            <div className="text-center">
              <p className="text-[10px] text-auto-silver/30 leading-relaxed">
                Please send the WhatsApp message to confirm your order. Our team will confirm within 2 hours.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
