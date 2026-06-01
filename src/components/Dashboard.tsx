/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Laptop, Shirt, Sofa, Layers, Luggage, ArrowRight, Star, Heart } from "lucide-react";
import { Product } from "../types";
import { PRODUCTS } from "../data";

interface DashboardProps {
  onSelectProduct: (product: Product) => void;
  onSwitchTab: (tab: string) => void;
  onToggleFavorite: (id: string) => void;
  favorites: string[];
}

export default function Dashboard({
  onSelectProduct,
  onSwitchTab,
  onToggleFavorite,
  favorites
}: DashboardProps) {
  // Take trending now items
  const trendingItems = PRODUCTS.filter((item) =>
    ["sonic-elite-x", "linear-chrono", "aura-low-top", "vector-optic-01"].includes(item.id)
  );

  const categories = [
    { label: "TECH", icon: Laptop, name: "TECH" },
    { label: "APPAREL", icon: Shirt, name: "APPAREL" },
    { label: "LIVING", icon: Sofa, name: "LIVING" },
    { label: "OBJECTS", icon: Layers, name: "OBJECTS" },
    { label: "TRAVEL", icon: Luggage, name: "TRAVEL" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pb-32 pt-6"
    >
      {/* Seasonal Collection Banner - optimized height for PC/tablet */}
      <section className="relative h-[280px] sm:h-[350px] md:h-[380px] w-full overflow-hidden rounded-3xl bg-neutral-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] mb-10">
        <img
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-[0.85]"
          alt="A high-fashion model wearing minimalist avant-garde clothing"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0C8kmdT3JMfQo7_kl6Y2wikLmRd5_MkKndBmZSJyc7L6a4on6uCPdkBgorzdHbmyzURgKYDEpGkMX_MbqvDgtbqG3fI8NPpMQ0sQ9aEVMR3IUn8oA8PTwYFWQeJVyYxrbFjs11tZ-dqglOBTINSV2a6W5lk15Nxgih2h_C9qEEJewkyIB1OyLI-b05-S1VGmPhHkwJu40xO9lTduxxSeKLxM__JzfFSFQ9TAs0f7LlCF1T2-BN6-Oqze34KBnfi9zfteki4KopKQ"
        />
        {/* Shadow Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12 bg-gradient-to-t from-black/70 via-black/15 to-transparent">
          <p className="font-label-caps text-[10px] sm:text-xs text-white/80 mb-1.5 tracking-[0.15em]">
            AUTUMN / WINTER 24
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-white max-w-md leading-tight tracking-tight">
            THE MONOCHROME ESSENTIALS
          </h2>
          <div className="mt-4 flex gap-3">
            <button
               onClick={() => onSwitchTab("explore")}
               className="bg-white text-black hover:bg-black hover:text-white px-6 py-2.5 rounded-full font-label-caps text-[10px] tracking-widest hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
            >
              VIEW COLLECTION
            </button>
          </div>
        </div>
      </section>

      {/* Category Horizontal List */}
      <section className="mb-12 overflow-hidden">
        <div className="flex justify-between items-end mb-6">
          <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-neutral-900">
            Browse Categories
          </h3>
        </div>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-5 px-5 md:mx-0 md:px-0">
          {categories.map((cat, idx) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={idx}
                onClick={() => onSwitchTab("explore")}
                className="flex-shrink-0 group cursor-pointer"
              >
                <div className="w-24 h-24 md:w-32 md:h-32 bg-white/75 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center border border-neutral-100 hover:border-black shadow-sm group-hover:shadow transition-all group-hover:-translate-y-1">
                  <div className="p-3 bg-neutral-50 rounded-full group-hover:bg-neutral-100 mb-2">
                    <IconComponent className="text-neutral-800 w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <p className="font-label-caps text-[9px] md:text-[10px] text-neutral-500 font-bold group-hover:text-black">
                    {cat.name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trending Now Product Grid */}
      <section className="mb-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-neutral-900">
              Trending Now
            </h3>
            <div className="h-0.5 w-12 bg-black mt-2"></div>
          </div>
          <button
            onClick={() => onSwitchTab("explore")}
            className="font-label-caps text-[11px] font-bold border-b border-black pb-0.5 hover:opacity-60 transition-opacity uppercase"
          >
            SEE ALL
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingItems.map((prod) => {
            const isFav = favorites.includes(prod.id);
            return (
              <div key={prod.id} className="group relative flex flex-col">
                {/* Favorite Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(prod.id);
                  }}
                  className="absolute top-3 right-3 z-10 p-2 bg-white/80 hover:bg-white text-neutral-800 rounded-full shadow-sm hover:scale-110 active:scale-95 transition-all"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isFav ? "fill-[#ba1a1a] text-[#ba1a1a]" : "text-neutral-800"
                    }`}
                  />
                </button>

                <div
                  onClick={() => onSelectProduct(prod)}
                  className="aspect-[4/5] bg-neutral-50 rounded-2xl overflow-hidden border border-neutral-100 mb-4 cursor-pointer relative"
                >
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    alt={prod.name}
                    src={prod.image}
                  />
                </div>
                <div
                  className="flex justify-between items-start cursor-pointer"
                  onClick={() => onSelectProduct(prod)}
                >
                  <div>
                    <h4 className="font-display font-semibold text-sm sm:text-base text-neutral-900 group-hover:text-blue-600 transition-colors">
                      {prod.name}
                    </h4>
                    <p className="font-label-caps text-[9px] sm:text-[10px] text-neutral-500 mt-1 uppercase tracking-widest">
                      {prod.categoryLabel || prod.category}
                    </p>
                  </div>
                  <p className="font-label-caps font-bold text-xs sm:text-sm text-neutral-900">
                    ${prod.price.toLocaleString()}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recommended Section (Bento Grid) */}
      <section className="mb-12">
        <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-neutral-900 mb-8">
          Recommended For You
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Large Bento Item */}
          <div className="md:col-span-2 relative min-h-[350px] bg-white/75 backdrop-blur-md rounded-3xl overflow-hidden border border-neutral-100 flex flex-col md:flex-row items-center hover:shadow-md transition-all">
            <div className="w-full md:w-1/2 h-44 md:h-full relative overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                alt="Minimalist furniture arrange loft"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD37m41OC83Yp5DycGem4U4O_KbF2g4pGYpxkbRUQlDjIKLMU7FWbL4-FJV03gTp1elVXs2Yd1SI8ULUmYJtyr1NH6OuUo1wnPHnHHAfs9q3oIeMF1f0I89ockRTUBWOFS98Mja6kmAljL0GwD1JtejloITXXVT2Uibmq9tejtTFBbMIU6-O7opiEXIkjroZ3ihFeeUqbfZFdj3LdaHAowTVqLGYDTGm2Io0CZOzG7wlf0vm47wVDIpRvJLmYJhWodBvJvToL2zk3U"
              />
            </div>
            <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
              <span className="font-label-caps text-[10px] text-[#828484] mb-2 uppercase tracking-widest font-bold">
                HOME STUDIO
              </span>
              <h4 className="font-display text-xl sm:text-2xl font-extrabold text-[#1c1b1b] mb-3">
                Space Refined
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6">
                Discover our new curation of minimalist living objects designed for the modern workspace.
              </p>
              <button
                onClick={() => {
                  const chair = PRODUCTS.find((p) => p.id === "orbit-lounge-chair");
                  if (chair) onSelectProduct(chair);
                }}
                className="font-label-caps text-[10px] font-bold border-b border-black pb-0.5 w-fit hover:opacity-60 transition-all uppercase flex items-center gap-1.5"
              >
                EXPLORE COLLECTION <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Small Bento Item 1 */}
          <div
            onClick={() => {
              const wallet = PRODUCTS.find((p) => p.id === "aura-card-case");
              if (wallet) onSelectProduct(wallet);
            }}
            className="group bg-white/75 backdrop-blur-md rounded-3xl overflow-hidden border border-neutral-100 hover:shadow-md cursor-pointer flex flex-col justify-between"
          >
            <div className="h-48 overflow-hidden relative">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Premium black wallet grain"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4Txlj3_15wESoxje3mY7IH8IaBvAuY0qG7bPMTNXAGfWFuUyR4b_wM0HnJ0dugFwRC_QiOM7axFqyTRQ5n-r2_dekZjR149P4ze4ZUflY3rOdtbPi3T9i_OW-i-KEayOrz73bl2zW9CXy9Ia5UHdmaHyG_dDUhlxUDCfbepIXvIif_LLLq0Yi_Pqk3e8kQ-SSsPIw3FS9tum9dkbuMpLlS8zgQr_WVG5hPVtby-OLbcq5RkTOFmZ1adDZQx7aElobdzBPq8Aeqs0"
              />
            </div>
            <div className="p-6">
              <h4 className="font-display font-bold text-neutral-900 group-hover:text-blue-600 transition-colors text-base">
                Aura Card Case
              </h4>
              <p className="text-xs text-neutral-500 mt-1">
                Signature full-grain leather essentials.
              </p>
              <p className="font-label-caps font-bold text-neutral-900 text-sm mt-4">
                $120
              </p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
