/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, CheckCircle, CreditCard, Lock, Cpu, ArrowRight, ShieldCheck } from "lucide-react";
import { CartItem } from "../types";

interface CheckoutProps {
  cartItems: CartItem[];
  discountPercent: number;
  onBack: () => void;
  onPlaceOrder: (address: string, billingName: string) => void;
}

export default function Checkout({
  cartItems,
  discountPercent,
  onBack,
  onPlaceOrder
}: CheckoutProps) {
  const [firstName, setFirstName] = useState("ALEXANDER");
  const [lastName, setLastName] = useState("VAUGHN");
  const [streetAddress, setStreetAddress] = useState("242 SKYLINE PLAZA, NEON DISTRICT");
  const [city, setCity] = useState("METROPOLIS");
  const [zipCode, setZipCode] = useState("10022-X");

  // Credit card details with dynamic visual binding
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  // Transactional loading states
  const [orderProcessing, setOrderProcessing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const subtotal = cartItems.reduce(
    (acc, curr) => acc + curr.product.price * curr.quantity,
    0
  );

  const discountAmount = subtotal * (discountPercent / 100);
  const tax = (subtotal - discountAmount) * 0.08;
  const total = subtotal - discountAmount + tax;

  const handlePlaceOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullAddress = `${streetAddress}, ${city}, ${zipCode}`;
    const billingName = `${firstName} ${lastName}`;
    setOrderProcessing(true);
    // Simulate processing then success
    setTimeout(() => {
      setOrderProcessing(false);
      setOrderSuccess(true);
      // After showing success, trigger parent callback
      setTimeout(() => {
        onPlaceOrder(fullAddress, billingName);
      }, 1800);
    }, 2200);
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    let formatted = value.match(/.{1,4}/g)?.join(" ") || "";
    setCardNumber(formatted.substring(0, 19));
  };


  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pb-32 pt-4"
    >
      <button
        type="button"
        onClick={onBack}
        aria-label="Back to cart"
        className="flex items-center gap-2 text-sm font-semibold text-neutral-700 hover:text-black mb-6 p-2 -ml-2 rounded-full hover:bg-neutral-100 transition-all cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to cart
      </button>
      {/* Premium Transactional Processing Overlay */}
      <AnimatePresence>
        {(orderProcessing || orderSuccess) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#08070B]/80 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: "spring", damping: 20, stiffness: 280 }}
              className="bg-[#111013] border border-white/10 rounded-[36px] p-10 max-w-sm w-full mx-4 flex flex-col items-center text-center relative overflow-hidden shadow-2xl"
            >
              {/* Ambient glow */}
              <div className="absolute top-[-40%] left-1/2 -translate-x-1/2 w-[60%] h-[60%] bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-[-30%] right-[-20%] w-[50%] h-[50%] bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

              {orderProcessing && (
                <>
                  {/* Spinning loader */}
                  <div className="relative w-16 h-16 mb-6">
                    <div className="absolute inset-0 rounded-full border-2 border-white/10" />
                    <div className="absolute inset-0 rounded-full border-t-2 border-blue-400 animate-spin" />
                    <div className="absolute inset-2 rounded-full border-t-2 border-purple-400 animate-spin [animation-duration:0.8s] [animation-direction:reverse]" />
                  </div>
                  <h3 className="font-display font-black text-white text-lg uppercase tracking-wider mb-2">
                    Processing Order
                  </h3>
                  <div className="space-y-2 mt-3">
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-[10px] font-mono font-bold tracking-widest text-blue-400 uppercase"
                    >
                      ▶ ENCRYPTING PAYMENT TOKEN...
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      className="text-[10px] font-mono font-bold tracking-widest text-purple-400 uppercase"
                    >
                      ▶ SECURING TRANSACTION LEDGER...
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.4 }}
                      className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase"
                    >
                      ▶ CONFIRMING WITH NOVA NETWORK...
                    </motion.p>
                  </div>
                </>
              )}

              {orderSuccess && (
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", damping: 15, stiffness: 300 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-20 h-20 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-emerald-400" />
                  </div>
                  <h3 className="font-display font-black text-white text-xl uppercase tracking-wider mb-2">
                    Order Confirmed!
                  </h3>
                  <p className="text-neutral-400 text-xs font-medium leading-relaxed mb-4">
                    Your order has been placed and encrypted on the Nova ledger.
                  </p>
                  <div className="py-2.5 px-5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 font-mono text-[10px] uppercase tracking-wider">
                    STATUS: DISPATCHED // NOVA EXPRESS
                  </div>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="mb-8">
        <p className="font-label-caps text-[10px] tracking-widest text-[#828484] mb-2 font-black uppercase">
          Checkout
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
          Shipping & payment
        </h1>
        <p className="text-sm text-neutral-500 mt-2">
          Complete your details below. Order summary is on the right.
        </p>
      </header>

      <form onSubmit={handlePlaceOrderSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left column forms */}
        <div className="lg:col-span-7 space-y-6">
          {/* Shipping Info Card */}
          <section className="bg-white border border-neutral-100 p-6 sm:p-8 rounded-3xl space-y-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-black text-lg text-neutral-900 uppercase tracking-wide">
                Shipping Address
              </h2>
              <CheckCircle className="text-blue-500 w-5 h-5" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-label-caps text-[10px] text-neutral-400 uppercase font-black tracking-widest block">
                  First Name
                </label>
                <input
                  required
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl p-3 text-neutral-900 font-display text-sm font-bold focus:ring-1 focus:ring-black outline-none"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value.toUpperCase())}
                />
              </div>
              <div className="space-y-1">
                <label className="font-label-caps text-[10px] text-neutral-400 uppercase font-black tracking-widest block">
                  Last Name
                </label>
                <input
                  required
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl p-3 text-neutral-900 font-display text-sm font-bold focus:ring-1 focus:ring-black outline-none"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value.toUpperCase())}
                />
              </div>
              <div className="md:col-span-2 space-y-1">
                <label className="font-label-caps text-[10px] text-neutral-400 uppercase font-black tracking-widest block">
                  Street Address
                </label>
                <input
                  required
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl p-3 text-neutral-900 font-display text-sm font-bold focus:ring-1 focus:ring-black outline-none"
                  type="text"
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value.toUpperCase())}
                />
              </div>
              <div className="space-y-1">
                <label className="font-label-caps text-[10px] text-neutral-400 uppercase font-black tracking-widest block">
                  City
                </label>
                <input
                  required
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl p-3 text-neutral-900 font-display text-sm font-bold focus:ring-1 focus:ring-black outline-none"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value.toUpperCase())}
                />
              </div>
              <div className="space-y-1">
                <label className="font-label-caps text-[10px] text-neutral-400 uppercase font-black tracking-widest block">
                  Zip Code
                </label>
                <input
                  required
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl p-3 text-neutral-900 font-display text-sm font-bold focus:ring-1 focus:ring-black outline-none"
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value.toUpperCase())}
                />
              </div>
            </div>
          </section>

          {/* Payment Method selection card container */}
          <section className="bg-white border border-neutral-100 p-6 sm:p-8 rounded-3xl space-y-6 shadow-sm">
            <h2 className="font-display font-black text-lg text-neutral-900 uppercase tracking-wide">
              Payment Method
            </h2>

            {/* Virtual Credit Card Display */}
            <div
              className="p-6 md:p-8 rounded-2xl aspect-[1.58/1] max-w-sm mx-auto shadow-xl flex flex-col justify-between relative overflow-hidden text-white"
              style={{
                background: "linear-gradient(135deg, #1c1b1b 0%, #2b2a2a 100%)"
              }}
            >
              <div className="flex justify-between items-start z-10">
                <Cpu className="text-neutral-400 w-8 h-8 rotate-90" />
                <div className="font-label-caps text-[9px] text-[#3b82f6] bg-[#3b82f6]/10 px-2 py-0.5 rounded font-black tracking-widest">
                  PREMIUM
                </div>
              </div>

              <div className="space-y-4 z-10">
                <p className="font-display text-sm sm:text-base tracking-[0.2em] font-bold text-white/90">
                  {cardNumber || "**** **** **** 8842"}
                </p>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="font-label-caps text-[8px] text-neutral-400 opacity-60 tracking-wider">
                      CARD HOLDER
                    </p>
                    <p className="font-display text-xs tracking-wider uppercase font-semibold text-white/95">
                      {firstName || lastName ? `${firstName} ${lastName}` : "ALEXANDER VAUGHN"}
                    </p>
                  </div>
                  <div>
                    <p className="font-label-caps text-[8px] text-neutral-400 opacity-60 tracking-wider">
                      EXPIRES
                    </p>
                    <p className="font-display text-xs tracking-wider font-semibold text-white/95">
                      {expiry || "12/28"}
                    </p>
                  </div>
                </div>
              </div>

               {/* Geometric atmospheric circle */}
               <div className="absolute top-[-30%] right-[-10%] w-[55%] h-[55%] bg-neutral-800/10 rounded-full blur-xl pointer-events-none" />
            </div>

            {/* Credit Card text fields */}
            <div className="space-y-4 pt-4">
              <div className="space-y-1">
                <label className="font-label-caps text-[10px] text-neutral-400 uppercase font-black tracking-widest block">
                  Card Number
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3.5 text-neutral-400">
                    <CreditCard className="w-5 h-5" />
                  </span>
                  <input
                    required
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl p-3 pl-12 text-neutral-900 font-display text-sm font-bold focus:ring-1 focus:ring-black outline-none"
                    placeholder="0000 0000 0000 0000"
                    type="text"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-label-caps text-[10px] text-neutral-400 uppercase font-black tracking-widest block">
                    Expiry Date
                  </label>
                  <input
                    required
                    maxLength={5}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl p-3 text-neutral-900 font-display text-sm font-bold focus:ring-1 focus:ring-black outline-none"
                    placeholder="MM/YY"
                    type="text"
                    value={expiry}
                    onChange={(e) => {
                      let val = e.target.value.replace(/\D/g, "");
                      if (val.length > 2) {
                        val = val.substring(0, 2) + "/" + val.substring(2, 4);
                      }
                      setExpiry(val.substring(0, 5));
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-caps text-[10px] text-neutral-400 uppercase font-black tracking-widest block">
                    CVV
                  </label>
                  <input
                    required
                    maxLength={4}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl p-3 text-neutral-900 font-display text-sm font-bold focus:ring-1 focus:ring-black outline-none"
                    placeholder="***"
                    type="password"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                  />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Columns Summary sidebar */}
        <aside className="lg:col-span-5">
          <div className="bg-white border border-neutral-100 p-6 sm:p-8 rounded-3xl sticky top-24 space-y-6 shadow-sm">
            <h2 className="font-display font-black text-lg text-neutral-900 uppercase">
              Order Review
            </h2>

            {/* List mini products from checkout purchase */}
            <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-14 h-14 bg-neutral-50 border border-neutral-100 rounded-xl overflow-hidden flex-shrink-0">
                    <img className="w-full h-full object-cover" src={item.product.image} alt={item.product.name} />
                  </div>
                  <div className="flex-grow flex flex-col justify-center min-w-0">
                    <h4 className="font-display font-bold text-xs sm:text-sm text-neutral-900 truncate">
                      {item.product.name}
                    </h4>
                    <p className="font-sans text-[10px] text-neutral-500 mt-0.5 truncate uppercase">
                      Qty: {item.quantity} / {item.selectedSize || "OS"}
                    </p>
                  </div>
                  <p className="font-display font-extrabold text-xs sm:text-sm text-neutral-900 whitespace-nowrap">
                    ${(item.product.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            <div className="h-px w-full bg-neutral-100"></div>

            {/* Totals */}
            <div className="space-y-3 font-sans text-xs sm:text-sm text-neutral-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-neutral-900">${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount ({discountPercent}%)</span>
                  <span>-${discountAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-blue-600 font-bold uppercase tracking-widest text-[10px]">
                  FREE
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax (Est. 8%)</span>
                <span className="font-semibold text-neutral-900">${tax.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-neutral-100 items-end">
                <span className="font-display font-extrabold text-neutral-900 text-sm uppercase">Total</span>
                <span className="font-display font-black text-neutral-900 text-lg">
                  ${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {/* Secure payment cues */}
            <button
              type="submit"
              className="w-full py-4 rounded-full font-display font-black text-xs tracking-widest text-white uppercase flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shadow-lg"
              style={{
                background: "linear-gradient(135deg, #3b82f6 0%, #c026d3 100%)"
              }}
            >
              PLACE SECURE ORDER <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-6 text-neutral-400 pt-2 text-[10px] font-bold tracking-wider">
              <div className="flex items-center gap-1.5 uppercase">
                <Lock className="w-3.5 h-3.5 text-neutral-400" />
                <span>Encrypted</span>
              </div>
              <div className="flex items-center gap-1.5 uppercase">
                <CheckCircle className="w-3.5 h-3.5 text-neutral-400" />
                <span>3D Secure</span>
              </div>
            </div>
          </div>
        </aside>
      </form>
    </motion.div>
  );
}
