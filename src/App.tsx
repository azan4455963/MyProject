/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Compass, Home, Heart, ShoppingBag, User, Sparkles, Clock, Search, LogOut } from "lucide-react";
import { Product, CartItem } from "./types";
import { PRODUCTS } from "./data";

// Sub-components import
import Splash from "./components/Splash";
import Dashboard from "./components/Dashboard";
import ProductDetails from "./components/ProductDetails";
import CategoriesOverview from "./components/CategoriesOverview";
import Wishlist from "./components/Wishlist";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Tracking from "./components/Tracking";
import Profile from "./components/Profile";
import Auth from "./components/Auth";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "explore" | "wishlist" | "cart" | "profile" | "checkout" | "tracking"
  >("dashboard");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // pre-populate favorites wish list for a richer first experience out of the box!
  const [favorites, setFavorites] = useState<string[]>([
    "aether-chronos",
    "orbit-lounge-chair",
    "aether-step-ultra"
  ]);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Currently logged-in user
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(() => {
    try {
      const stored = localStorage.getItem("novamart_current_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  // Premium atmosphere/ambience mode
  const [atmosphere, setAtmosphere] = useState<"champagne-silk" | "midnight-velvet" | "aurora-emerald">(() => {
    try {
      const stored = localStorage.getItem("novamart_atmosphere");
      return (stored as "champagne-silk" | "midnight-velvet" | "aurora-emerald") || "champagne-silk";
    } catch {
      return "champagne-silk";
    }
  });

  const handleAtmosphereChange = (mode: "champagne-silk" | "midnight-velvet" | "aurora-emerald") => {
    setAtmosphere(mode);
    try {
      localStorage.setItem("novamart_atmosphere", mode);
    } catch (e) {
      console.error(e);
    }
  };

  // Shipping details state
  const [shippingAddress, setShippingAddress] = useState("SHIBUYA SCRAMBLE SQUARE, 15F");
  const [billingName, setBillingName] = useState(() => {
    try {
      const stored = localStorage.getItem("novamart_current_user");
      return stored ? JSON.parse(stored).name : "JULIAN AETHER";
    } catch {
      return "JULIAN AETHER";
    }
  });
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  // Time dynamic ticker
  const [currentTime, setCurrentTime] = useState("2026-05-25 14:42:00 UTC");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const stringified = now.toISOString().replace("T", " ").substring(0, 19) + " UTC";
      setCurrentTime(stringified);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToBag = (product: Product, quantity: number, color?: string, size?: string) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === color &&
          item.selectedSize === size
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id &&
          item.selectedColor === color &&
          item.selectedSize === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: `${product.id}-${color || ""}-${size || ""}-${Date.now()}`,
          product,
          quantity,
          selectedColor: color,
          selectedSize: size
        }
      ];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Switch tabs cleanly resetting secondary product views
  const handleSwitchTab = (tab: any) => {
    setSelectedProduct(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalCartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  // Render the proper screen based on active tab & sub-selections
  const renderScreenContent = () => {
    if (selectedProduct) {
      return (
        <ProductDetails
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
          onAddToBag={handleAddToBag}
          onExpressCheckout={(prod, color, size) => {
            handleAddToBag(prod, 1, color, size);
            setSelectedProduct(null);
            setAppliedDiscount(0);
            setActiveTab("checkout");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onToggleFavorite={handleToggleFavorite}
          favorites={favorites}
        />
      );
    }

    switch (activeTab) {
      case "dashboard":
        return (
          <Dashboard
            onSelectProduct={setSelectedProduct}
            onSwitchTab={handleSwitchTab}
            onToggleFavorite={handleToggleFavorite}
            favorites={favorites}
          />
        );
      case "explore":
        return <CategoriesOverview onSelectProduct={setSelectedProduct} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />;
      case "wishlist":
        return (
          <Wishlist
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onAddToBag={handleAddToBag}
            onExploreProduct={setSelectedProduct}
            onBrowse={() => handleSwitchTab("explore")}
          />
        );
      case "cart":
        return (
          <Cart
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onContinueShopping={() => handleSwitchTab("dashboard")}
            onCheckout={(discount) => {
              setAppliedDiscount(discount);
              setActiveTab("checkout");
            }}
          />
        );
      case "checkout":
        if (cartItems.length === 0) {
          return (
            <div className="max-w-md mx-auto text-center py-24 px-6">
              <p className="text-neutral-600 mb-6">Your bag is empty. Add items before checkout.</p>
              <button
                type="button"
                onClick={() => handleSwitchTab("explore")}
                className="px-8 py-3 bg-black text-white rounded-full text-xs font-bold tracking-widest uppercase hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Browse shop
              </button>
            </div>
          );
        }
        return (
          <Checkout
            cartItems={cartItems}
            discountPercent={appliedDiscount}
            onBack={() => setActiveTab("cart")}
            onPlaceOrder={(address, name) => {
              setShippingAddress(address);
              setBillingName(name);
              setCartItems([]);
              setActiveTab("tracking");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        );
      case "tracking":
        return (
          <Tracking
            finalAddress={shippingAddress}
            billingName={billingName}
            onGoHome={() => handleSwitchTab("dashboard")}
          />
        );
      case "profile":
        return (
          <Profile
            userName={currentUser?.name}
            userEmail={currentUser?.email}
            onLogout={() => {
              localStorage.removeItem("novamart_current_user");
              setCurrentUser(null);
              setCartItems([]);
              setFavorites([]);
              setShowSplash(true);
            }}
            onSwitchTab={handleSwitchTab}
          />
        );
      default:
        return <div className="text-center py-20 text-neutral-400">Under construction</div>;
    }
  };

  if (showSplash) {
    return <Splash onEnter={() => setShowSplash(false)} />;
  }

  if (!currentUser) {
    return (
      <Auth
        onAuthSuccess={(user) => {
          localStorage.setItem("novamart_current_user", JSON.stringify(user));
          setCurrentUser(user);
          setBillingName(user.name);
        }}
      />
    );
  }

  return (
    <div data-atmosphere={atmosphere} className={`min-h-screen transition-all duration-1000 selection:bg-black selection:text-white font-sans flex flex-col relative overflow-hidden ${
      atmosphere === "midnight-velvet"
        ? "bg-[#08070B] text-white"
        : atmosphere === "champagne-silk"
        ? "bg-[#FAF6F2] text-[#1a1c1c]"
        : "bg-[#FAFBF9] text-[#1a1c1c]"
    }`}>
      
      {/* Decorative Premium Ambient Background (Behind everything, pointer-events protected) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {atmosphere === "champagne-silk" && (
          <>
            {/* Elegant luxury champagne gold silk dynamic flow */}
            <div className="absolute top-[-10%] right-[-10%] w-[70vw] h-[70vw] max-w-[700px] rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] bg-gradient-to-tr from-amber-200/20 via-rose-200/15 to-orange-100/10 blur-[120px] mix-blend-multiply animate-wave-flow" />
            <div className="absolute top-[40%] left-[-15%] w-[65vw] h-[65vw] max-w-[650px] rounded-full bg-gradient-to-tr from-zinc-300/15 via-amber-100/15 to-white/0 blur-[140px] mix-blend-multiply animate-drift-slow" />
            <div className="absolute bottom-[-10%] right-[10%] w-[55vw] h-[55vw] max-w-[550px] rounded-[50%_60%_35%_65%_/_50%_40%_60%_40%] bg-gradient-to-br from-orange-200/15 via-rose-100/15 to-yellow-50/10 blur-[100px] mix-blend-multiply animate-wave-flow" />
            
            {/* Shimmering Golden Floating Dust Elements */}
            <div className="absolute top-[20%] left-[30%] w-1.5 h-1.5 bg-amber-400 rounded-full blur-[0.5px] animate-sparkle-1" />
            <div className="absolute top-[60%] right-[15%] w-1 h-1 bg-amber-300 rounded-full blur-[0.5px] animate-sparkle-2" />
            <div className="absolute bottom-[25%] left-[10%] w-2 h-2 bg-orange-300 rounded-full opacity-60 blur-[1px] animate-sparkle-3" />
            <div className="absolute top-[45%] right-[40%] w-1 h-1 bg-amber-400 rounded-full blur-[0.5px] animate-sparkle-2" />

            {/* Custom Luxury Thin-Line Architecture Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#b4530906_1px,transparent_1px),linear-gradient(to_bottom,#b4530906_1px,transparent_1px)] bg-[size:40px_40px] opacity-80" />
            <div className="absolute inset-0 bg-[radial-gradient(#b4530909_1.2px,transparent_1.2px)] bg-[size:120px_120px]" />
          </>
        )}

        {atmosphere === "midnight-velvet" && (
          <>
            {/* Dark premium velvet astronomical space cloud */}
            <div className="absolute top-[5%] left-[-10%] w-[68vw] h-[68vw] max-w-[680px] rounded-full bg-gradient-to-tr from-purple-800/15 via-indigo-900/12 to-blue-900/0 blur-[130px] opacity-90 animate-drift-slow" />
            <div className="absolute top-[35%] right-[-15%] w-[65vw] h-[65vw] max-w-[650px] rounded-full bg-gradient-to-br from-violet-600/15 via-rose-800/10 to-amber-500/8 blur-[140px] opacity-90 animate-wave-flow" />
            <div className="absolute bottom-[5%] left-[5%] w-[55vw] h-[55vw] max-w-[550px] rounded-full bg-gradient-to-tr from-indigo-900/20 via-fuchsia-800/8 to-cyan-500/5 blur-[120px] opacity-95 animate-drift-reverse" />
            
            {/* Luminous Pulsing Stardust & Constellations */}
            <div className="absolute top-[15%] left-[25%] w-1 h-1 bg-white rounded-full animate-sparkle-1 shadow-[0_0_8px_#fff]" />
            <div className="absolute top-[50%] left-[80%] w-1.5 h-1.5 bg-amber-200 rounded-full animate-sparkle-2 shadow-[0_0_10px_#f59e0b]" />
            <div className="absolute bottom-[30%] left-[15%] w-1 h-1 bg-cyan-300 rounded-full animate-sparkle-3 shadow-[0_0_8px_#06b6d4]" />
            <div className="absolute top-[75%] right-[25%] w-1.5 h-1.5 bg-fuchsia-400 rounded-full animate-sparkle-2 shadow-[0_0_10px_#d946ef]" />
            <div className="absolute top-[35%] left-[65%] w-1.5 h-1.5 bg-white rounded-full opacity-40 animate-sparkle-1" />

            {/* Matrix Vector Aesthetic Wirelines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:36px_36px]" />
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:108px_108px]" />
          </>
        )}

        {atmosphere === "aurora-emerald" && (
          <>
            {/* Arctic Aurora majestic glowing streams */}
            <div className="absolute top-[-5%] left-[-10%] w-[70vw] h-[70vw] max-w-[700px] rounded-[45%_55%_65%_35%_/_45%_45%_55%_55%] bg-gradient-to-tr from-emerald-600/12 via-teal-500/10 to-cyan-400/5 blur-[120px] mix-blend-multiply animate-wave-flow" />
            <div className="absolute top-[35%] right-[-15%] w-[68vw] h-[68vw] max-w-[680px] rounded-full bg-gradient-to-br from-teal-600/10 via-emerald-500/8 to-amber-200/6 blur-[130px] mix-blend-multiply animate-drift-slow" />
            <div className="absolute bottom-[-10%] left-[10%] w-[60vw] h-[60vw] max-w-[600px] rounded-[55%_45%_35%_65%_/_55%_35%_65%_45%] bg-gradient-to-tr from-emerald-700/8 via-cyan-600/8 to-lime-200/4 blur-[110px] mix-blend-multiply animate-drift-reverse" />
            
            {/* Sparkling Green & Champagne Dust */}
            <div className="absolute top-[30%] left-[20%] w-1 h-1 bg-emerald-400 rounded-full blur-[0.5px] animate-sparkle-1" />
            <div className="absolute top-[55%] right-[20%] w-1.5 h-1.5 bg-teal-300 rounded-full blur-[0.5px] animate-sparkle-3" />
            <div className="absolute bottom-[40%] right-[45%] w-1 h-1 bg-orange-300 rounded-full blur-[0.5px] animate-sparkle-2" />

            {/* Architectural structural grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f766e06_1px,transparent_1px),linear-gradient(to_bottom,#0f766e06_1px,transparent_1px)] bg-[size:45px_45px] opacity-90" />
            <div className="absolute inset-0 bg-[radial-gradient(#0f766e09_1.2px,transparent_1.2px)] bg-[size:135px_135px]" />
          </>
        )}
        
        {/* Subtle Luxury Architecture Thin-Line Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1c1b1b05_1px,transparent_1px),linear-gradient(to_bottom,#1c1b1b05_1px,transparent_1px)] bg-[size:36px_36px] opacity-85" />
        
        {/* Elegant dotted tech intersections grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#1c1b1b09_1px,transparent_1px)] bg-[size:108px_108px]" />
        
        {/* Thin vertical side architectural lines (hidden on small responsive blocks) */}
        <div className="absolute top-0 bottom-0 left-12 w-[1px] bg-neutral-900/[0.015] hidden xl:block" />
        <div className="absolute top-0 bottom-0 right-12 w-[1px] bg-neutral-900/[0.015] hidden xl:block" />
      </div>

      {/* Dynamic top header info bar */}
      <header className={`w-full border-b transition-all duration-1000 z-30 sticky top-0 ${
        atmosphere === "midnight-velvet" 
          ? "bg-[#08070B]/75 border-neutral-800/40 backdrop-blur-2xl text-white" 
          : "bg-white/75 border-neutral-200/30 backdrop-blur-2xl text-[#1a1c1c]"
      }`}>
        {/* ROW 1: Status Block - Ambience Selection & Live UTC Clock */}
        <div className={`w-full border-b py-2 text-xs transition-colors duration-1000 ${
          atmosphere === "midnight-velvet" ? "border-neutral-800/30" : "border-neutral-200/20"
        }`}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-2 w-full">
            {/* Left label matching high-end design pattern */}
            <div className="flex items-center gap-1.5 select-none opacity-60">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-wider">
                STUDIO STATUS: LIVE
              </span>
            </div>

            {/* Ambience & Clock actions (kept at the absolute top of the header) */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {/* Dynamic Atmosphere Customizer Selector */}
              <div className={`flex items-center gap-1 p-0.5 rounded-full border transition-all ${
                atmosphere === "midnight-velvet" 
                  ? "bg-white/5 border-white/10" 
                  : "bg-neutral-100/60 border-neutral-200/30"
              }`}>
                <span className="text-[8px] font-black uppercase tracking-widest text-[#a1a1aa] mr-1 pl-2 select-none">
                  AMBIENCE
                </span>
                <button
                  type="button"
                  onClick={() => handleAtmosphereChange("champagne-silk")}
                  className={`px-2 py-0.5 text-[8px] uppercase tracking-widest font-black rounded-full transition-all cursor-pointer ${
                    atmosphere === "champagne-silk" 
                      ? "bg-white text-rose-600 shadow-sm border border-rose-100/50" 
                      : "text-neutral-500 hover:text-black hover:bg-white/45"
                  }`}
                >
                  CHAMPAGNE
                </button>
                <button
                  type="button"
                  onClick={() => handleAtmosphereChange("midnight-velvet")}
                  className={`px-2 py-0.5 text-[8px] uppercase tracking-widest font-black rounded-full transition-all cursor-pointer ${
                    atmosphere === "midnight-velvet" 
                      ? "bg-[#1e1b4b] text-cyan-400 shadow-sm" 
                      : "text-neutral-500 hover:text-indigo-600 hover:bg-white/45"
                  }`}
                >
                  COSMIC
                </button>
                <button
                  type="button"
                  onClick={() => handleAtmosphereChange("aurora-emerald")}
                  className={`px-2 py-0.5 text-[8px] uppercase tracking-widest font-black rounded-full transition-all cursor-pointer ${
                    atmosphere === "aurora-emerald" 
                      ? "bg-neutral-800 text-white shadow-sm" 
                      : "text-neutral-500 hover:text-black hover:bg-white/45"
                  }`}
                >
                  AURORA
                </button>
              </div>

              {/* Dynamic UTC Live Clock Indicator */}
              <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border transition-all shrink-0 ${
                atmosphere === "midnight-velvet" 
                  ? "bg-white/5 border-white/10 text-neutral-300" 
                  : "bg-neutral-100/60 border-neutral-200/30 text-neutral-700"
              }`}>
                <Clock className="w-3" />
                <span className="font-mono text-[9px] font-bold whitespace-nowrap">
                  {currentTime}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ROW 2: Awwwards-styled Navigation & Search Row */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-3.5 flex justify-between items-center gap-4 w-full">
          {/* Logo element */}
          <div className="flex items-center gap-1.5 cursor-pointer select-none" onClick={() => handleSwitchTab("dashboard")}>
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
              atmosphere === "midnight-velvet" ? "bg-white text-black" : "bg-[#1a1c1c] text-white"
            } shadow-sm transition-all`}>
              <Sparkles className="w-2.5 h-2.5 fill-current" />
            </div>
            <span className="font-sans font-bold text-xs tracking-[0.15em] uppercase">
              NOVAMART
            </span>
          </div>

          {/* Inline desktop navigation links & search (Desktop ONLY) */}
          <div className="hidden md:flex items-center justify-between flex-1 max-w-2xl px-4">
            {/* Links styled precisely like the Awwwards screen */}
            <nav className="flex items-center gap-5 mr-4">
              <button
                onClick={() => handleSwitchTab("dashboard")}
                className={`font-sans text-xs font-semibold tracking-wide transition-all relative py-1 cursor-pointer ${
                  activeTab === "dashboard" 
                    ? atmosphere === "midnight-velvet" ? "text-cyan-400" : "text-black font-bold" 
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                Home
              </button>
              
              <button
                onClick={() => handleSwitchTab("explore")}
                className={`flex items-center gap-1 font-sans text-xs font-semibold tracking-wide transition-all relative py-1 cursor-pointer ${
                  activeTab === "explore" 
                    ? atmosphere === "midnight-velvet" ? "text-cyan-400" : "text-black font-bold" 
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                Explore
              </button>

              <button
                onClick={() => handleSwitchTab("wishlist")}
                className={`flex items-center gap-1.5 font-sans text-xs font-semibold tracking-wide transition-all relative py-1 cursor-pointer ${
                  activeTab === "wishlist" 
                    ? atmosphere === "midnight-velvet" ? "text-cyan-400" : "text-black font-bold" 
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                Saved
                {favorites.length > 0 && (
                  <span className="min-w-[16px] h-4 px-1 text-[8px] tracking-normal font-bold bg-amber-500 text-white rounded-full flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => handleSwitchTab("cart")}
                className={`flex items-center gap-1.5 font-sans text-xs font-semibold tracking-wide transition-all relative py-1 cursor-pointer ${
                  activeTab === "cart" 
                    ? atmosphere === "midnight-velvet" ? "text-cyan-400" : "text-black font-bold" 
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                Bag
                {totalCartCount > 0 ? (
                  <span className="bg-orange-500 text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-full flex items-center justify-center animate-pulse">
                    {totalCartCount}
                  </span>
                ) : (
                  <span className="bg-neutral-200 text-neutral-500 text-[8px] px-1 rounded-full">
                    0
                  </span>
                )}
              </button>

              <button
                onClick={() => handleSwitchTab("profile")}
                className={`font-sans text-xs font-semibold tracking-wide transition-all relative py-1 cursor-pointer ${
                  activeTab === "profile" 
                    ? atmosphere === "midnight-velvet" ? "text-cyan-400" : "text-black font-bold" 
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                Profile
              </button>
            </nav>

            {/* Awwwards Search Input Box */}
            <div className="relative flex-1 max-w-xs transition-all duration-300">
              <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-neutral-400">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                className={`w-full h-8 pl-8 pr-3 rounded-md text-xs font-sans outline-none focus:ring-1 transition-all ${
                  atmosphere === "midnight-velvet"
                    ? "bg-white/5 border border-white/10 text-white placeholder:text-neutral-500 focus:border-cyan-400 focus:ring-cyan-400/20"
                    : "bg-neutral-100/80 border border-neutral-200/50 text-[#1A1A1A] placeholder:text-neutral-400 focus:border-black focus:ring-black/10"
                }`}
                placeholder="Search by products..."
                type="text"
                value={searchQuery}
                onFocus={() => {
                  if (activeTab !== "explore") {
                    handleSwitchTab("explore");
                  }
                }}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== "explore") {
                    handleSwitchTab("explore");
                  }
                }}
              />
            </div>
          </div>

          {/* Desktop Right Hand Side Premium Buttons or Mobile Hamburger fallback indicators */}
          <div className="flex items-center gap-2 select-none">
            {/* Hi User name / Login button (Desktop ONLY) */}
            <div className="hidden md:block">
              {currentUser ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold font-sans tracking-wide">
                    {currentUser.name.toUpperCase()}
                  </span>
                  <button 
                    onClick={() => {
                      localStorage.removeItem("novamart_current_user");
                      setCurrentUser(null);
                    }}
                    title="Sign Out"
                    className="p-1.5 hover:bg-neutral-100 dark:hover:bg-white/5 rounded-full transition-all cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5 opacity-60" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleSwitchTab("profile")}
                  className="font-sans text-xs font-bold text-neutral-600 hover:text-black cursor-pointer mr-2.5 transition-all"
                >
                  Log In
                </button>
              )}
            </div>

            {/* Be Pro CTA Capsule widget (Sits perfectly as premium label) */}
            <button
              type="button"
              onClick={() => {
                handleAtmosphereChange("midnight-velvet");
                setToastMessage("Cosmic theme applied");
                window.setTimeout(() => setToastMessage(null), 2800);
              }}
              className="px-3.5 py-1.5 bg-neutral-900 text-white hover:bg-black font-display font-black text-[9px] uppercase tracking-widest rounded-md transition-all shadow-sm cursor-pointer border border-neutral-800"
              aria-label="Switch to cosmic theme"
            >
              Be Pro
            </button>

            {/* Mobile / Tablet search icon (allows mobile users to quickly tap to category explorer) */}
            <button
              onClick={() => handleSwitchTab("explore")}
              className="md:hidden flex items-center justify-center w-8 h-8 rounded-full hover:bg-neutral-100 dark:hover:bg-white/5 cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main viewport area */}
      <main className="flex-1 w-full pb-20 relative z-10">
        {renderScreenContent()}
      </main>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-24 left-1/2 -translate-x-1/2 z-50 glass-card-dark text-white px-5 py-2.5 rounded-full text-xs font-semibold shadow-lg pointer-events-none"
        >
          {toastMessage}
        </div>
      )}

      {/* Centered Glassmorphic Nav Rail */}
      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-lg w-[90%] select-none md:hidden">
        <nav className="glass-card-dark rounded-full px-6 py-4 flex justify-between items-center shadow-2xl relative border border-white/15">
          {/* Dashboard Tab */}
          <button
            onClick={() => handleSwitchTab("dashboard")}
            className={`flex flex-col items-center gap-1 transition-all relative ${
              activeTab === "dashboard" ? "text-cyan-400 scale-105" : "text-white/60 hover:text-white"
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[9px] uppercase tracking-widest font-black leading-none">Home</span>
            {activeTab === "dashboard" && (
              <span className="absolute -bottom-1 w-1 h-1 bg-cyan-400 rounded-full" />
            )}
          </button>

          {/* Explore Tab */}
          <button
            onClick={() => handleSwitchTab("explore")}
            className={`flex flex-col items-center gap-1 transition-all relative ${
              activeTab === "explore" ? "text-cyan-400 scale-105" : "text-white/60 hover:text-white"
            }`}
          >
            <Compass className="w-5 h-5" />
            <span className="text-[9px] uppercase tracking-widest font-black leading-none font-label-caps">Explore</span>
            {activeTab === "explore" && (
              <span className="absolute -bottom-1 w-1 h-1 bg-cyan-400 rounded-full" />
            )}
          </button>

          {/* Wishlist Tab */}
          <button
            onClick={() => handleSwitchTab("wishlist")}
            className={`flex flex-col items-center gap-1 transition-all relative ${
              activeTab === "wishlist" ? "text-cyan-400 scale-105" : "text-white/60 hover:text-white"
            }`}
          >
            <div className="relative">
              <Heart className="w-5 h-5" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              )}
            </div>
            <span className="text-[9px] uppercase tracking-widest font-black leading-none">Saved</span>
            {activeTab === "wishlist" && (
              <span className="absolute -bottom-1 w-1 h-1 bg-cyan-400 rounded-full" />
            )}
          </button>

          {/* Cart Tab */}
          <button
            onClick={() => handleSwitchTab("cart")}
            className={`flex flex-col items-center gap-1 transition-all relative ${
              activeTab === "cart" ? "text-cyan-400 scale-105" : "text-white/60 hover:text-white"
            }`}
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-purple-500 text-white font-mono text-[9px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-[#1a1c1c] scale-90">
                  {totalCartCount}
                </span>
              )}
            </div>
            <span className="text-[9px] uppercase tracking-widest font-black leading-none">Bag</span>
            {activeTab === "cart" && (
              <span className="absolute -bottom-1 w-1 h-1 bg-cyan-400 rounded-full" />
            )}
          </button>

          {/* Profile Tab */}
          <button
            onClick={() => handleSwitchTab("profile")}
            className={`flex flex-col items-center gap-1 transition-all relative ${
              activeTab === "profile" ? "text-cyan-400 scale-105" : "text-white/60 hover:text-white"
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[9px] uppercase tracking-widest font-black leading-none">Profile</span>
            {activeTab === "profile" && (
              <span className="absolute -bottom-1 w-1 h-1 bg-cyan-400 rounded-full" />
            )}
          </button>
        </nav>
      </footer>
    </div>
  );
}
