/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Heart,
  Briefcase,
  Layers,
  ShoppingBag,
  Cpu,
  Battery,
  Droplet,
  Eye,
  CheckCircle,
  Plus,
  Compass
} from "lucide-react";
import { Product } from "../types";
import { RELATED_ACCESSORIES } from "../data";

interface ProductDetailsProps {
  product: Product;
  onBack: () => void;
  onAddToBag: (product: Product, quantity: number, color?: string, size?: string) => void;
  onExpressCheckout: (product: Product, color?: string, size?: string) => void;
  onToggleFavorite: (id: string) => void;
  favorites: string[];
}

export default function ProductDetails({
  product,
  onBack,
  onAddToBag,
  onExpressCheckout,
  onToggleFavorite,
  favorites
}: ProductDetailsProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "#1c1b1b");
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "42MM");
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [activeAngle, setActiveAngle] = useState<"original" | "zoom" | "grayscale">("original");

  const isFav = favorites.includes(product.id);

  const handleAdd = () => {
    onAddToBag(product, 1, selectedColor, selectedSize);
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
    }, 2000);
  };

  const accessoryItems = RELATED_ACCESSORIES;

  // Render proper design icons for horizontal specification panel
  const renderSpecIcon = (iconName: string) => {
    switch (iconName) {
      case "Cpu":
        return <Cpu className="w-5 h-5 text-neutral-800" />;
      case "Battery":
        return <Battery className="w-5 h-5 text-neutral-800" />;
      case "Droplets":
        return <Droplet className="w-5 h-5 text-neutral-800" />;
      case "Eye":
        return <Eye className="w-5 h-5 text-neutral-800" />;
      default:
        return <Compass className="w-5 h-5 text-neutral-800" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5 }}
      className="pb-32 max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pt-4"
    >
      <AnimatePresence>
        {addedAnimation && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 glass-card-dark text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-lg"
            role="status"
          >
            <CheckCircle className="text-emerald-400 w-5 h-5" />
            <span className="font-sans text-sm font-medium">Added to bag</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between mb-6">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="flex items-center gap-2 text-sm font-semibold text-neutral-700 hover:text-black active:scale-95 transition-all p-2 -ml-2 rounded-full hover:bg-neutral-100 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">Back</span>
        </button>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-label={isFav ? "Remove from saved" : "Save item"}
          className="p-2.5 rounded-full hover:bg-neutral-100 active:scale-95 transition-all cursor-pointer"
        >
          <Heart className={`w-5 h-5 ${isFav ? "fill-[#ba1a1a] text-[#ba1a1a]" : "text-neutral-800"}`} />
        </button>
      </div>

      <div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Hero Product Image Column (Slightly smaller, beautifully framed, luxury style) */}
          <section className="lg:col-span-5 w-full max-w-[420px] mx-auto lg:sticky lg:top-24">
            <div className="relative w-full aspect-[4/5] sm:aspect-square lg:aspect-[4/5] bg-neutral-100/50 rounded-3xl overflow-hidden shadow-sm border border-neutral-200/40">
              {/* Dynamic Curated badge, matching top Awwwards-inspired curator aesthetic */}
              <div className="absolute top-4 left-4 z-20 bg-black/85 text-white backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1 shadow-sm select-none">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
                STUDIO RATED 9.9
              </div>

              {/* Dynamic main photo angle depending on active selection */}
              <img
                alt={product.name}
                className={`w-full h-full object-cover transition-all duration-700 ease-out ${
                  activeAngle === "zoom" 
                    ? "scale-125 origin-center" 
                    : activeAngle === "grayscale"
                    ? "grayscale contrast-115 brightness-95"
                    : ""
                }`}
                src={product.image}
              />
            </div>

            {/* Micro angles / Gallery Thumbnails bar, exactly mimicking luxury boutique layouts */}
            <div className="flex gap-2.5 mt-3 select-none justify-center">
              <button
                type="button"
                onClick={() => setActiveAngle("original")}
                title="Default Angle"
                className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  activeAngle === "original" ? "border-black scale-105" : "border-neutral-200 opacity-60 hover:opacity-100"
                }`}
              >
                <img src={product.image} className="w-full h-full object-cover" alt="Default" />
              </button>
              <button
                type="button"
                onClick={() => setActiveAngle("zoom")}
                title="Macro Zoom Mode"
                className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  activeAngle === "zoom" ? "border-black scale-105" : "border-neutral-200 opacity-60 hover:opacity-100"
                }`}
              >
                <img src={product.image} className="w-full h-full object-cover scale-150 origin-center" alt="Macro Zoom" />
              </button>
              <button
                type="button"
                onClick={() => setActiveAngle("grayscale")}
                title="Nordic Monocomb Studio Contrast"
                className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  activeAngle === "grayscale" ? "border-black scale-105" : "border-neutral-200 opacity-60 hover:opacity-100"
                }`}
              >
                <img src={product.image} className="w-full h-full object-cover grayscale contrast-120" alt="Mono Contrast" />
              </button>
            </div>
          </section>

          {/* Product Info container sheet */}
          <section className="lg:col-span-7 bg-white rounded-[32px] p-6 sm:p-10 border border-neutral-100 shadow-sm relative z-10 lg:mt-0 -mt-12">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-8">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 mb-1">
                  {product.name}
                </h1>
                <p className="font-label-caps text-[10px] tracking-widest text-[#828484] uppercase font-bold">
                  {product.categoryLabel || product.category}
                </p>
              </div>
              <div className="text-left md:text-right">
                <span className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-900">
                  ${product.price.toLocaleString()}
                </span>
              </div>
            </div>

            <p className="text-neutral-600 font-sans text-sm leading-relaxed mb-8 max-w-3xl">
              {product.description || "A pristine technical artifact that redefines digital materiality through precise modern craftsmanship and exclusive aesthetic cues."}
            </p>

            {/* Configuration Selection clusters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              {product.colors && product.colors.length > 0 && (
                <div>
                  <h3 className="font-label-caps text-xs tracking-wider text-neutral-400 uppercase font-black mb-3">
                    SELECT FINISH
                  </h3>
                  <div className="flex gap-3">
                    {product.colors.map((colorVal) => (
                      <button
                        key={colorVal}
                        onClick={() => setSelectedColor(colorVal)}
                        className={`w-10 h-10 rounded-full border-2 p-1 transition-all ${
                          selectedColor === colorVal ? "border-black scale-105" : "border-transparent opacity-80"
                        }`}
                      >
                        <div className="w-full h-full rounded-full" style={{ backgroundColor: colorVal }} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <h3 className="font-label-caps text-xs tracking-wider text-neutral-400 uppercase font-black mb-3">
                    CASE SIZE / CONFIG
                  </h3>
                  <div className="flex gap-2.5">
                    {product.sizes.map((sizeVal) => (
                      <button
                        key={sizeVal}
                        onClick={() => setSelectedSize(sizeVal)}
                        className={`px-4 py-2 rounded-xl border-2 font-display text-xs font-bold transition-all ${
                          selectedSize === sizeVal
                            ? "border-black bg-black text-white"
                            : "border-neutral-200 text-neutral-400 hover:border-neutral-400"
                        }`}
                      >
                        {sizeVal}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Tech specs display */}
            {product.specs && product.specs.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-neutral-100 mb-10">
                {product.specs.map((spec, i) => (
                  <div key={i} className="flex flex-col items-center text-center gap-1.5">
                    <div className="p-2.5 bg-neutral-50 rounded-full">
                      {renderSpecIcon(spec.icon)}
                    </div>
                    <span className="font-label-caps text-[9px] text-neutral-450 uppercase tracking-widest leading-none">
                      {spec.label}
                    </span>
                    <span className="font-sans text-xs font-semibold text-neutral-900">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Main call to actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAdd}
                className="flex-[1.5] bg-black text-white h-14 rounded-full font-display font-bold text-xs tracking-wider hover:bg-neutral-950 active:scale-[0.98] transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 fill-white" />
                ADD TO BAG
              </button>
              <button
                type="button"
                onClick={() => onExpressCheckout(product, selectedColor, selectedSize)}
                className="flex-1 bg-white border-2 border-black text-black h-14 rounded-full font-display font-bold text-xs tracking-wider hover:bg-neutral-50 active:scale-[0.98] transition-all cursor-pointer"
              >
                BUY NOW
              </button>
            </div>
          </section>
        </div>

        {/* Complete the look section */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-extrabold text-neutral-900 mb-8 uppercase tracking-wide">
            COMPLETE THE LOOK
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {accessoryItems.map((acc) => (
              <div
                key={acc.id}
                className="group border border-neutral-100 bg-white rounded-3xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className="aspect-square w-full rounded-2xl overflow-hidden bg-neutral-50 mb-4">
                  <img
                    alt={acc.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={acc.image}
                  />
                </div>
                <div className="flex justify-between items-center mt-2">
                  <div>
                    <h4 className="font-display font-extrabold text-[#1c1b1b] text-sm uppercase tracking-wider">
                      {acc.name}
                    </h4>
                    <p className="font-sans text-xs font-semibold text-neutral-600 mt-0.5">
                      ${acc.price}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                        // Cast accessory item to Product and add
                        const prodAcc: Product = {
                          id: acc.id,
                          name: acc.name,
                          price: acc.price,
                          image: acc.image,
                          category: "LIVING", // fallback category
                          categoryLabel: "HARDWARE ACCESSORY",
                          description: `Sleek premium accessories custom created to bundle with ${product.name}.`
                        };
                        onAddToBag(prodAcc, 1);
                        setAddedAnimation(true);
                        setTimeout(() => setAddedAnimation(false), 2000);
                    }}
                    className="p-2.5 bg-neutral-50 hover:bg-black text-neutral-800 hover:text-white rounded-full transition-colors active:scale-95"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
