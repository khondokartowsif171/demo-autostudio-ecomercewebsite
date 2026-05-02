import { useState } from "react";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { AdminProvider } from "./context/AdminContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Services from "./components/Services";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import AIChat from "./components/AIChat";
import FloatingCart from "./components/FloatingCart";
import Dashboard from "./components/Dashboard";
import AdminLogin from "./components/AdminLogin";
import BackgroundAnimation from "./components/BackgroundAnimation";

function AppContent() {
  const [showDashboard, setShowDashboard] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const handleLoginSuccess = () => {
    setShowLogin(false);
    setShowDashboard(true);
  };

  return (
    <div className="relative bg-auto-dark min-h-screen font-inter selection:bg-auto-red/30 selection:text-white">
      <BackgroundAnimation />
      <Navbar onOpenDashboard={() => setShowLogin(true)} />
      <main>
        <Hero />
        <Products />
        <Services />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer onOpenLogin={() => setShowLogin(true)} />
      <WhatsAppButton />
      <AIChat />
      <FloatingCart />
      {showLogin && (
        <AdminLogin onClose={() => setShowLogin(false)} onSuccess={handleLoginSuccess} />
      )}
      {showDashboard && (
        <Dashboard onClose={() => setShowDashboard(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AdminProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </AdminProvider>
    </AuthProvider>
  );
}
