import { useState } from "react";
import { useCart } from "../context/CartContext";
import Checkout from "./Checkout";

export default function FloatingCart() {
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const deliveryFee = totalPrice >= 10000 ? 0 : 150;
  const grandTotal = totalPrice + deliveryFee;

  return (
    <>
      {/* Cart Toggle Button - Middle Right */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed right-0 top-1/2 -translate-y-1/2 z-40 flex items-center gap-2 px-3 py-4 rounded-l-2xl transition-all duration-500 shadow-2xl ${
          isOpen
            ? "translate-x-[320px] sm:translate-x-[380px]"
            : "translate-x-0"
        } ${
          totalItems > 0
            ? "bg-auto-red hover:bg-auto-red-dark"
            : "bg-auto-gray/80 backdrop-blur-sm hover:bg-auto-gray border border-white/5 border-r-0"
        }`}
        aria-label="Open cart"
      >
        <div className="flex flex-col items-center gap-1">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
          </svg>
          {totalItems > 0 && (
            <span className="bg-white text-auto-red text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-scale-in">
              {totalItems}
            </span>
          )}
          <span className="text-white text-[9px] font-semibold tracking-wider [writing-mode:vertical-lr] hidden sm:block">
            CART
          </span>
        </div>
      </button>

      {/* Cart Panel */}
      <div
        className={`fixed right-0 top-0 h-full z-40 w-[320px] sm:w-[380px] transition-all duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full bg-auto-carbon border-l border-white/10 shadow-2xl shadow-black/50 flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-white/5 flex items-center justify-between">
            <div>
              <h3 className="text-white font-bold font-orbitron text-lg">
                Your <span className="text-auto-red">Cart</span>
              </h3>
              <p className="text-auto-silver/40 text-xs">
                {totalItems} item{totalItems !== 1 ? "s" : ""} • ৳{totalPrice.toLocaleString()}
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-auto-silver/50 hover:text-white hover:border-white/20 transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16">
                <span className="text-5xl mb-4">🛒</span>
                <p className="text-white font-semibold mb-1">Your cart is empty</p>
                <p className="text-auto-silver/40 text-xs">
                  Browse products and add items to your cart
                </p>
                <button
                  onClick={() => setIsOpen(false)}
                  className="mt-4 px-6 py-2 bg-auto-red text-white text-sm font-semibold rounded-full"
                >
                  Browse Products
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="glass-light rounded-xl p-3 flex gap-3 animate-scale-in"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-white/5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white text-xs font-semibold line-clamp-1">{item.name}</h4>
                    <p className="text-auto-red font-bold font-orbitron text-sm mt-0.5">
                      ৳{(item.price * item.quantity).toLocaleString()}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-md bg-white/5 border border-white/10 text-white text-xs flex items-center justify-center hover:bg-auto-red hover:border-auto-red transition-all"
                      >
                        −
                      </button>
                      <span className="text-white text-xs font-semibold w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-md bg-white/5 border border-white/10 text-white text-xs flex items-center justify-center hover:bg-auto-red hover:border-auto-red transition-all"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto text-auto-silver/30 hover:text-auto-red transition-colors"
                        aria-label="Remove item"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-4 border-t border-white/5 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-auto-silver/50">Subtotal</span>
                <span className="text-white font-bold font-orbitron">৳{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-auto-silver/40">Delivery</span>
                <span className={deliveryFee === 0 ? "text-auto-teal font-semibold" : "text-white"}>
                  {deliveryFee === 0 ? "FREE" : "৳" + deliveryFee}
                </span>
              </div>
              {totalPrice < 10000 && (
                <p className="text-[10px] text-auto-silver/30 text-center">
                  Add ৳{(10000 - totalPrice).toLocaleString()} more for free delivery
                </p>
              )}

              {/* Total grand */}
              <div className="flex justify-between text-sm font-bold border-t border-white/5 pt-3">
                <span className="text-white">Total</span>
                <span className="text-auto-red font-orbitron">৳{grandTotal.toLocaleString()}</span>
              </div>

              {/* Proceed to Checkout */}
              <button
                onClick={() => { setIsOpen(false); setShowCheckout(true); }}
                className="w-full py-3 bg-gradient-to-r from-auto-red to-auto-red-dark text-white font-bold rounded-xl hover:shadow-xl hover:shadow-auto-red/25 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Proceed to Checkout
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              <button
                onClick={clearCart}
                className="w-full py-2 text-auto-silver/40 text-xs hover:text-auto-red transition-colors"
              >
                Clear Cart
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setIsOpen(false)} />
      )}

      {/* Checkout Modal */}
      {showCheckout && <Checkout onClose={() => setShowCheckout(false)} />}
    </>
  );
}
