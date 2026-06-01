/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, ShoppingBag, Trash2, ArrowRight, Sparkles } from "lucide-react";
import { Product } from "../types";
import { PRODUCTS } from "../data";

interface WishlistProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToBag: (product: Product, quantity: number) => void;
  onExploreProduct: (product: Product) => void;
  onBrowse?: () => void;
}

export default function Wishlist({
  favorites,
  onToggleFavorite,
  onAddToBag,
  onExploreProduct,
  onBrowse
}: WishlistProps) {
  const [filter, setFilter] = useState<"ALL" | "FASHION" | "TECH" | "HOME">("ALL");
  const [addedItemName, setAddedItemName] = useState<string | null>(null);

  // Filter default catalog items to match favorites + category filters
  const favoritedProducts = PRODUCTS.filter((p) => favorites.includes(p.id));

  const filteredProducts = favoritedProducts.filter((p) => {
    if (filter === "ALL") return true;
    if (filter === "FASHION") return p.category === "FOOTWEAR" || p.category === "APPAREL";
    if (filter === "TECH") return p.category === "TECH";
    if (filter === "HOME") return p.category === "LIVING";
    return true;
  });

  const handleAdd = (product: Product) => {
    onAddToBag(product, 1);
    setAddedItemName(product.name);
    setTimeout(() => {
      setAddedItemName(null);
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pb-32 pt-6"
    >
      {/* Toast Feedback notifications */}
      <AnimatePresence>
        {addedItemName && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 glass-card-dark text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-lg"
          >
            <Sparkles className="text-yellow-400 w-5 h-5 animate-pulse" />
            <span className="font-sans text-xs font-semibold uppercase tracking-wide">
              {addedItemName} Added to Bag
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="mb-8">
        <div className="flex justify-between items-end">
          <div>
            <span className="font-label-caps text-xs text-[#828484] tracking-[0.15em] mb-2 block uppercase font-bold">
              SAVED ITEMS
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
              Wishlist
            </h2>
          </div>
          <div className="text-right">
            <span className="font-sans text-sm sm:text-base font-semibold text-neutral-500">
              {favoritedProducts.length} {favoritedProducts.length === 1 ? "Item" : "Items"}
            </span>
          </div>
        </div>
      </section>

      {/* Category filters */}
      <div className="flex gap-2.5 overflow-x-auto pb-6 -mx-5 px-5 md:mx-0 md:px-0 hide-scrollbar">
        {(["ALL", "FASHION", "TECH", "HOME"] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full border font-label-caps text-[10px] sm:text-xs font-black tracking-widest transition-all cursor-pointer uppercase whitespace-nowrap ${
              filter === cat
                ? "bg-black text-white border-black shadow"
                : "bg-white border-neutral-200 text-neutral-500 hover:border-neutral-400"
            }`}
          >
            {cat === "ALL" ? "All Items" : cat}
          </button>
        ))}
      </div>

      {favoritedProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-neutral-100 p-8 text-center shadow-sm">
          <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mb-6">
            <Heart className="w-6 h-6 text-neutral-400" />
          </div>
          <h3 className="font-display font-bold text-lg text-neutral-800 mb-2">
            Wishlist is empty
          </h3>
          <p className="text-sm text-neutral-400 max-w-xs mb-8">
            Tap the heart on any product to save it here for later.
          </p>
          {onBrowse && (
            <button
              type="button"
              onClick={onBrowse}
              className="px-8 py-3.5 bg-black hover:bg-neutral-800 text-white rounded-full font-label-caps text-xs tracking-widest flex items-center gap-2 shadow hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              BROWSE SHOP <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-sm text-neutral-400">No items in this category.</p>
        </div>
      ) : (
        /* Wishlist Bento grid layout */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProducts.map((prod) => (
              <motion.div
                key={prod.id}
                layout
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="group bg-white border border-neutral-100 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between"
              >
                {/* Image Container with heart switch */}
                <div className="aspect-square relative w-full overflow-hidden bg-neutral-50 border-b border-neutral-100">
                  <img
                    onClick={() => onExploreProduct(prod)}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 cursor-pointer"
                    alt={prod.name}
                    src={prod.image}
                  />

                  {/* Absolute badged Heart selector */}
                  <button
                    onClick={() => onToggleFavorite(prod.id)}
                    className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass-card hover:bg-white flex items-center justify-center text-[#ba1a1a] shadow-sm active:scale-90 transition-all cursor-pointer"
                  >
                    <Heart className="w-5 h-5 fill-[#ba1a1a]" />
                  </button>

                  {prod.isNew && (
                    <span className="absolute left-4 top-4 bg-black text-white px-3 py-1 font-label-caps text-[9px] tracking-widest uppercase rounded-full">
                      New Arrival
                    </span>
                  )}
                </div>

                {/* Info and action button */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div
                    onClick={() => onExploreProduct(prod)}
                    className="flex justify-between items-start mb-4 cursor-pointer"
                  >
                    <div>
                      <h3 className="font-display font-bold text-neutral-900 group-hover:text-blue-600 transition-colors text-sm sm:text-base">
                        {prod.name}
                      </h3>
                      <p className="font-sans text-[10px] sm:text-xs text-neutral-400 uppercase tracking-widest mt-1">
                        {prod.categoryLabel || prod.category}
                      </p>
                    </div>
                    <span className="font-display font-extrabold text-sm sm:text-base text-neutral-900 whitespace-nowrap">
                      ${prod.price.toLocaleString()}
                    </span>
                  </div>

                  <button
                    onClick={() => handleAdd(prod)}
                    className="w-full py-3.5 border border-black hover:bg-black hover:text-white rounded-full font-label-caps text-[10px] tracking-widest font-black transition-all active:scale-[0.98] cursor-pointer mt-auto flex items-center justify-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> ADD TO BAG
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}
