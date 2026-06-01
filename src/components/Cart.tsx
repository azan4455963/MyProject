/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { Trash2, Plus, Minus, ArrowRight, ArrowLeft, ShoppingBag } from "lucide-react";
import { CartItem } from "../types";

interface CartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: (discount: number) => void;
  onContinueShopping: () => void;
}

export default function Cart({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onContinueShopping
}: CartProps) {
  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);

  const subtotal = cartItems.reduce(
    (acc, curr) => acc + curr.product.price * curr.quantity,
    0
  );

  const tax = subtotal * 0.08; // 8% estimated tax
  const shipping = 0; // Free shipping
  const discountAmount = subtotal * (discountPercent / 100);
  const total = subtotal - discountAmount + tax;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === "NOVAPREMIUM") {
      setDiscountPercent(15);
      setPromoApplied(true);
      setPromoError(false);
    } else {
      setPromoError(true);
      setPromoApplied(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pb-36 pt-6"
    >
      <header className="mb-8 flex justify-between items-end">
        <div>
          <p className="font-label-caps text-[10px] tracking-widest text-[#828484] mb-2 font-black uppercase">
            YOUR SELECTION
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
            Shopping Cart
          </h2>
        </div>
        <p className="font-sans text-sm sm:text-base font-semibold text-neutral-500">
          {cartItems.length} {cartItems.length === 1 ? "Item" : "Items"}
        </p>
      </header>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-neutral-100 p-8 text-center shadow-sm">
          <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag className="w-6 h-6 text-neutral-400" />
          </div>
          <h3 className="font-display font-bold text-lg text-neutral-800 mb-2">
            Your bag is empty
          </h3>
          <p className="text-sm text-neutral-400 max-w-xs mb-8">
            Browse the shop and add items you like. Your selections will appear here.
          </p>
          <button
            onClick={onContinueShopping}
            className="px-8 py-3.5 bg-black hover:bg-neutral-800 text-white rounded-full font-label-caps text-xs tracking-widest flex items-center gap-2 shadow hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> CONTINUE SHOPPING
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Cart Items List */}
          <div className="lg:col-span-7 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-neutral-100 rounded-3xl p-4 flex gap-4 hover:shadow-sm transition-shadow relative overflow-hidden group"
              >
                {/* Thumbnail Image */}
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-neutral-50 flex-shrink-0 border border-neutral-100">
                  <img
                    alt={item.product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={item.product.image}
                  />
                </div>

                {/* Information block */}
                <div className="flex-grow flex flex-col justify-between py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-display font-bold text-neutral-900 text-sm sm:text-base">
                        {item.product.name}
                      </h3>
                      <p className="font-sans text-[11px] sm:text-xs text-neutral-500 mt-0.5">
                        {item.selectedColor ? "Selected Finish" : ""} {item.selectedSize ? ` / ${item.selectedSize}` : ""}
                      </p>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-neutral-400 hover:text-red-600 p-1 rounded-full transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex justify-between items-center mt-3">
                    {/* Quantity Selector */}
                    <div className="flex items-center bg-neutral-50 rounded-full px-2 py-1 gap-4 border border-neutral-100">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="w-6 h-6 flex items-center justify-center text-neutral-500 hover:text-black rounded-full hover:bg-neutral-100 active:scale-75 transition-all"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-sans font-bold text-xs text-neutral-900 min-w-[12px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-6 h-6 flex items-center justify-center text-neutral-500 hover:text-black rounded-full hover:bg-neutral-100 active:scale-75 transition-all"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="font-display font-extrabold text-sm sm:text-base text-neutral-900">
                      ${(item.product.price * item.quantity).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout pricing sum sidebar */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-neutral-100 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              <h3 className="font-display font-bold text-lg text-neutral-900 uppercase">
                Order Summary
              </h3>

              <div className="space-y-4 font-sans text-sm pb-6 border-b border-neutral-100">
                <div className="flex justify-between text-neutral-500">
                  <span>Subtotal</span>
                  <span className="font-semibold text-neutral-900">${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>

                {promoApplied && (
                  <div className="flex justify-between text-emerald-600 font-semibold text-xs py-1">
                    <span>15% Promo Discount</span>
                    <span>-${discountAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                )}

                <div className="flex justify-between text-neutral-500">
                  <span>Shipping</span>
                  <span className="text-blue-600 font-bold uppercase tracking-widest text-[11px]">
                    FREE
                  </span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Tax (Est. 8%)</span>
                  <span className="font-semibold text-neutral-900">${tax.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

              <div className="flex justify-between items-end">
                <p className="font-display font-black text-xl text-neutral-900">
                  Total
                </p>
                <p className="font-display font-black text-2xl text-neutral-900">
                  ${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
              </div>

              {/* Promo code block */}
              <div className="pt-4 pb-2">
                <div className="flex gap-2">
                  <input
                    className="flex-grow bg-[#fcfcfc] border border-neutral-200/60 rounded-xl px-4 py-2.5 font-sans text-xs text-neutral-900 placeholder:text-neutral-400 focus:ring-1 focus:ring-neutral-400 outline-none"
                    placeholder="Coupon code (try NOVAPREMIUM)"
                    type="text"
                    value={promoCode}
                    onChange={(e) => {
                      setPromoCode(e.target.value);
                      if (promoError) setPromoError(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleApplyPromo();
                      }
                    }}
                  />
                  <button
                    onClick={handleApplyPromo}
                    className="px-4 py-2.5 bg-neutral-100 hover:bg-neutral-200 rounded-xl font-sans text-[10px] tracking-wider font-bold transition-colors uppercase cursor-pointer"
                  >
                    APPLY
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-[10px] text-emerald-600 font-medium font-sans mt-1.5">
                    15% DISCOUNT Applied!
                  </p>
                )}
                {promoError && (
                  <p className="text-[10px] text-red-500 font-medium font-sans mt-1.5">
                    Invalid code. Try NOVAPREMIUM.
                  </p>
                )}
              </div>

              {/* Sophisticated Compact Secure Checkout Button */}
              <div className="pt-2 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() => onCheckout(discountPercent)}
                  className="w-full py-3 px-6 rounded-xl font-sans text-xs font-bold tracking-wider text-white uppercase flex justify-center items-center gap-2 transition-all cursor-pointer bg-[#1A1C1C] hover:bg-black hover:scale-[1.01] active:scale-[0.98] shadow-sm"
                >
                  SECURE CHECKOUT <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
