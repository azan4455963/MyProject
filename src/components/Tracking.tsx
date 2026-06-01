/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  Clock,
  CheckCircle,
  Truck,
  Box,
  Gift,
  HelpCircle,
  Settings2,
  ChevronRight,
  User,
  Bolt,
  Smartphone
} from "lucide-react";

interface TrackingProps {
  finalAddress?: string;
  billingName?: string;
  purchasedItemName?: string;
  purchasedItemImage?: string;
  purchasedItemPrice?: number;
  onGoHome?: () => void;
}

export default function Tracking({
  finalAddress = "SHIBUYA SCRAMBLE SQUARE, 15F",
  billingName = "JULIAN AETHER",
  purchasedItemName = "Aether Chronos",
  purchasedItemImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuAnlyRhTlt_0_ONe6e554jQaeXWCzo64dkAISEcg3VpjUBW5z4DgpL11KosBRkGxd2LHgVrAUGcVUe-W62aPRR74JOOBZbdNjv6PEfOX6GIpmfqppStpf-z_-lGgk5T-W5eCLVSmbu-8Inn5qkUCuZKgZEZY88A2y7L77yx5j-ZxMC0j8SXZXCAcukqsLz3-40-W8LhSaeLjTmR0n_-8VOIq_e6RnqsNgY1QnLttRNNWglD6YDFplVp8zq0_iLYEBy9CdKNNCF6QJA",
  purchasedItemPrice = 1299.00,
  onGoHome
}: TrackingProps) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const showStatus = (message: string) => {
    setStatusMessage(message);
    window.setTimeout(() => setStatusMessage(null), 3200);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-32 max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pt-4"
    >
      <AnimatePresence>
        {statusMessage && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            role="status"
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 glass-card-dark text-white px-5 py-2.5 rounded-full text-xs font-semibold shadow-lg"
          >
            {statusMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={onGoHome}
        className="flex items-center gap-2 text-sm font-semibold text-neutral-700 hover:text-black mb-4 p-2 -ml-2 rounded-full hover:bg-neutral-100 transition-all cursor-pointer"
      >
        Continue shopping
      </button>

      <main>
        {/* High Contrast map section */}
        <section className="relative h-[380px] w-full overflow-hidden bg-neutral-900">
          <img
            className="w-full h-full object-cover opacity-45 grayscale"
            alt="High-contrast satellite delivery tracking map"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1De3lROAmmA6C7E2wbmh9x_-F0NVDgY0yuCfbWL9aCBhI_eSGWPYeVYcZdqKQtqfnZRIxMDKg-DT1e-QJNrF2Lupg_hAlibBYZIRA4dvmPD2hSP9aGzZS--awqcSoxhKDVAWny0lrgd_jwSH-GXNvU63-3mR2xm1ZngFuSFP9tIV8MQQptuTdnuT1cRjwUGH3jeR8iUlbAZFdlaIw3COj0WF6Vs4vukL8ALxWNyON422jdYHJj3C9wMmZoSl9cMtwIIvaSikTMJw"
          />

          {/* Map Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#fdf8f8] via-[#fdf8f8]/0 to-black/30 pointer-events-none" />

          {/* Map Marker glows */}
          <div className="absolute top-1/2 left-[40%] -translate-y-1/2 -translate-x-1/2">
            <div className="relative">
              <div className="w-4 h-4 bg-blue-500 rounded-full ring-8 ring-blue-500/20 animate-pulse"></div>
              {/* Floating transit label */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white border border-neutral-100 px-3 py-1 rounded-lg shadow-xl whitespace-nowrap">
                <span className="font-label-caps text-[9px] font-black text-blue-500 uppercase tracking-widest">
                  IN TRANSIT
                </span>
              </div>
            </div>
          </div>
          <div className="absolute top-1/3 right-[30%]">
            <div className="w-3 h-3 bg-neutral-300 rounded-full border border-white"></div>
          </div>
        </section>

        {/* Arriving Today card container sheet */}
        <section className="px-5 -mt-20 relative z-10">
          <div className="bg-white border border-neutral-100 rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="font-label-caps text-[10px] text-neutral-400 font-extrabold uppercase mb-1 tracking-widest leading-none">
                  ORDER #NM-99210
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-black text-neutral-900">
                  Arriving Today
                </h2>
              </div>
              <div className="bg-blue-500/10 border border-blue-200 px-3.5 py-1.5 rounded-full flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-600" />
                <span className="font-label-caps text-[10px] font-extrabold text-blue-600 tracking-wider">
                  12:45 PM
                </span>
              </div>
            </div>

            {/* Timeline Progress Bar */}
            <div className="relative h-1 w-full bg-neutral-100 rounded-full mb-8 overflow-hidden">
               <motion.div
                 initial={{ width: "0%" }}
                 animate={{ width: "70%" }}
                 transition={{ duration: 1.5, ease: "easeInOut" }}
                 className="absolute top-0 left-0 h-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"
               />
            </div>

            {/* Progression indicator checkpoints */}
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="flex flex-col items-center">
                <CheckCircle className="text-blue-500 w-5 h-5 mb-1" />
                <span className="font-label-caps text-[8px] sm:text-[9px] tracking-wider text-neutral-900 font-bold uppercase">
                  Confirmed
                </span>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="text-blue-500 w-5 h-5 mb-1" />
                <span className="font-label-caps text-[8px] sm:text-[9px] tracking-wider text-neutral-900 font-bold uppercase">
                  Packed
                </span>
              </div>
              <div className="flex flex-col items-center relative">
                <div className="relative">
                  <Truck className="text-blue-500 w-5 h-5 mb-1" />
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                </div>
                <span className="font-label-caps text-[8px] sm:text-[9px] tracking-wider text-blue-600 font-black uppercase">
                  Transit
                </span>
              </div>
              <div className="flex flex-col items-center opacity-30">
                <Gift className="text-neutral-400 w-5 h-5 mb-1" />
                <span className="font-label-caps text-[8px] sm:text-[9px] tracking-wider text-neutral-400 font-bold uppercase">
                  Delivered
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Historical entries / Bento specifics */}
        <section className="mt-12 px-5 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* History log stream */}
          <div className="space-y-6 bg-white rounded-3xl p-6 border border-neutral-100">
            <h3 className="font-display font-extrabold text-sm sm:text-base text-neutral-900 mb-6 uppercase tracking-wider block">
              Shipment History
            </h3>
            {/* Timeline connectors */}
            <div className="space-y-0 border-l border-neutral-200 ml-4">
              <div className="relative pl-8 pb-8">
                <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 bg-blue-500 rounded-full border border-white"></div>
                <p className="font-label-caps text-[10px] text-blue-500 leading-none">11:30 AM</p>
                <p className="font-display text-sm font-bold text-neutral-900 mt-1">Departed Sorting Center</p>
                <p className="text-xs text-neutral-500 mt-0.5">Tokyo Metropolitan Hub</p>
              </div>
              <div className="relative pl-8 pb-8">
                <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 bg-neutral-300 rounded-full border border-white"></div>
                <p className="font-label-caps text-[10px] text-neutral-400 leading-none">09:15 AM</p>
                <p className="font-display text-sm font-bold text-neutral-900 mt-1">Package Processed</p>
                <p className="text-xs text-neutral-500 mt-0.5">Scanning complete at Yokohama Facility</p>
              </div>
              <div className="relative pl-8">
                <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 bg-neutral-300 rounded-full border border-white"></div>
                <p className="font-label-caps text-[10px] text-neutral-400 leading-none">Yesterday</p>
                <p className="font-display text-sm font-bold text-neutral-900 mt-1">Order Received</p>
                <p className="text-xs text-neutral-500 mt-0.5">NOVAMART online transaction secured.</p>
              </div>
            </div>
          </div>

          {/* Details metadata cards */}
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-white border border-neutral-100 p-5 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-neutral-50 border border-neutral-100 rounded-xl flex items-center justify-center text-neutral-800">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-label-caps text-[9px] text-neutral-400 uppercase tracking-widest font-black leading-none">
                  DELIVERY ADDRESS
                </p>
                <p className="font-display font-extrabold text-xs sm:text-sm text-neutral-800 uppercase mt-1">
                  {finalAddress}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border border-neutral-100 p-5 rounded-2xl">
                <p className="font-label-caps text-[9px] text-neutral-400 uppercase tracking-widest font-black mb-2">
                  COURIER
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="font-display text-xs sm:text-sm font-extrabold text-neutral-900">
                    Kenji S.
                  </span>
                </div>
              </div>

              <div className="bg-white border border-neutral-100 p-5 rounded-2xl">
                <p className="font-label-caps text-[9px] text-neutral-400 uppercase tracking-widest font-black mb-2">
                  METHOD
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
                    <Bolt className="w-4 h-4" />
                  </div>
                  <span className="font-display text-xs sm:text-sm font-extrabold text-neutral-900">
                    Nova Express
                  </span>
                </div>
              </div>
            </div>

            {/* Product Mini card purchased */}
            <div className="bg-neutral-900 text-white p-4 rounded-2xl flex items-center gap-4 border border-black/5 hover:bg-neutral-950 transition-colors">
              <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-neutral-800 border border-neutral-800">
                <img
                  className="w-full h-full object-cover"
                  src={purchasedItemImage}
                  alt={purchasedItemName}
                />
              </div>
              <div className="flex-grow">
                <p className="font-display font-bold text-xs sm:text-sm text-white truncate">
                  {purchasedItemName}
                </p>
                <p className="font-sans text-[10px] text-neutral-400 mt-0.5 truncate uppercase">
                  Stellar White / {billingName}
                </p>
              </div>
              <div className="text-right">
                <p className="font-display text-xs sm:text-sm font-extrabold text-white">
                  ${purchasedItemPrice.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Delivery Adjustment footer actions */}
        <section className="mt-12 px-5 flex gap-4">
          <button
            type="button"
            onClick={() => showStatus("Support will contact you within 24 hours.")}
            className="flex-1 bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-200 h-14 rounded-full font-label-caps text-[10px] tracking-widest font-black uppercase transition-all shadow-sm cursor-pointer"
          >
            SUPPORT
          </button>
          <button
            type="button"
            onClick={() => showStatus("Delivery updates are on the way to your email.")}
            className="flex-[2] text-white h-14 rounded-full font-label-caps text-[10px] tracking-widest font-black uppercase transition-all shadow-md cursor-pointer"
            style={{
              background: "linear-gradient(90deg, #3b82f6 0%, #c026d3 100%)"
            }}
          >
            MODIFY DELIVERY
          </button>
        </section>
      </main>
    </motion.div>
  );
}
