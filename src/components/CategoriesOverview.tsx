/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Watch, Sofa, HelpCircle, HardDrive, Cpu, Coins, Headphones, Flower } from "lucide-react";
import { Product } from "../types";
import { PRODUCTS } from "../data";

interface CategoryOverviewProps {
  onSelectProduct: (product: Product) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function CategoriesOverview({ 
  onSelectProduct,
  searchQuery,
  setSearchQuery 
}: CategoryOverviewProps) {

  // Live filter products based on search queries
  const filteredProducts = PRODUCTS.filter((item) => {
    const q = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.categoryLabel && item.categoryLabel.toLowerCase().includes(q))
    );
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pb-32 pt-6"
    >
      {/* Header section */}
      <section className="mb-8">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-900 mb-2">
          Explore Categories
        </h2>
        <p className="text-xs sm:text-sm font-semibold text-neutral-500">
          Curation of premium digital and physical artifacts.
        </p>
      </section>

      {/* Modern Search bar input */}
      <div className="mb-8 relative transition-all">
        <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-neutral-400">
          <Search className="w-5 h-5 text-neutral-500" />
        </span>
        <input
          className="w-full h-14 pl-12 pr-6 rounded-2xl bg-white border border-neutral-200 shadow-sm focus:border-black font-display font-medium text-[#1A1A1A] placeholder:text-neutral-400 outline-none transition-all"
          placeholder="Search for collections, items, series..."
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Grid displays based on active search */}
      {searchQuery.trim().length > 0 ? (
        <div className="space-y-6">
          <h3 className="font-display font-black text-xs tracking-wider text-neutral-400 uppercase">
            Search Results ({filteredProducts.length})
          </h3>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-neutral-100">
              <p className="text-sm text-neutral-500 mb-1">No products match your search.</p>
              <p className="text-xs text-neutral-400">Try another keyword or clear the search box.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {filteredProducts.map((prod) => (
                <div
                  key={prod.id}
                  onClick={() => onSelectProduct(prod)}
                  className="group cursor-pointer flex flex-col"
                >
                  <div className="aspect-[4/5] bg-neutral-50 rounded-2xl overflow-hidden border border-neutral-100 mb-3 relative">
                    <img
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      alt={prod.name}
                      src={prod.image}
                    />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-display font-semibold text-sm text-neutral-900 group-hover:text-blue-600 transition-colors">
                        {prod.name}
                      </h4>
                      <p className="font-label-caps text-[9px] text-neutral-500 mt-0.5 tracking-wider uppercase">
                        {prod.categoryLabel || prod.category}
                      </p>
                    </div>
                    <p className="font-label-caps font-bold text-xs text-neutral-900">
                      ${prod.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Bento Grid Layout Categories Exploration */
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 transition-all duration-300">
          {/* Apparel (Large featured) */}
          <div
            onClick={() => setSearchQuery("APPAREL")}
            className="col-span-2 md:row-span-2 group relative overflow-hidden bg-white rounded-3xl border border-neutral-100 shadow-sm hover:shadow transition-all duration-300 cursor-pointer min-h-[300px] hover:scale-[1.01] active:scale-[0.99]"
          >
            <img
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              alt="Model garment editorial"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgtKHkBSLXZfqbJw5dtyiJHYN7kaOKbTSNhWsDD6vU3ntlJqy07k9d9WJvpgvwAV1rHwG7KdAzf8a7-kT2NTWkxrQehR39sX-w226Whx1nGrgmo7M_WQ_jGcqvKw7gIYOcFOMk6wi5UiUHDP8VknVx-MGnwHRD7qyYw4ufZb0F8u9qJus2G3enqhgbTEifvK21rlhD3vsm1Z5RDjtbbzYRdS3mT0XvBUjV0iXCvzvK6bFs2YNiRmf__KR4tt2FGB4n7PPAKBntxI"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end h-full">
              <span className="font-label-caps text-[9px] bg-white text-black px-2.5 py-1 rounded-full mb-3 inline-block uppercase tracking-widest font-black leading-none w-fit">
                New Season
              </span>
              <h3 className="font-display font-black text-white text-xl sm:text-2xl tracking-tight uppercase leading-none">
                Tech Apparel
              </h3>
            </div>
          </div>

          {/* Accessories */}
          <div
            onClick={() => setSearchQuery("CHRONO")}
            className="group bg-white p-6 rounded-3xl border border-neutral-100 shadow-sm hover:border-black transition-all flex flex-col justify-center items-center text-center cursor-pointer min-h-[160px] hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="w-12 h-12 rounded-full bg-neutral-50 border border-neutral-100 flex items-center justify-center mb-4 group-hover:bg-black group-hover:text-white transition-colors">
              <Watch className="w-5 h-5 text-neutral-800 group-hover:text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-neutral-900 text-sm mb-1 uppercase">Accessories</h3>
              <p className="font-label-caps text-[9px] sm:text-[10px] text-neutral-500 font-extrabold tracking-widest uppercase mb-0">124 Items</p>
            </div>
          </div>

          {/* Living/Furniture */}
          <div
            onClick={() => setSearchQuery("LIVING")}
            className="group bg-white p-6 rounded-3xl border border-neutral-100 shadow-sm hover:border-black transition-all flex flex-col justify-center items-center text-center cursor-pointer min-h-[160px] hover:scale-[1.02] active:scale-[0.98]"
          >
             <div className="w-12 h-12 rounded-full bg-neutral-50 border border-neutral-100 flex items-center justify-center mb-4 group-hover:bg-black group-hover:text-white transition-colors">
               <Sofa className="w-5 h-5 text-neutral-800 group-hover:text-white" />
             </div>
             <div>
               <h3 className="font-display font-bold text-neutral-900 text-sm mb-1 uppercase">Living</h3>
               <p className="font-label-caps text-[9px] sm:text-[10px] text-neutral-500 font-extrabold tracking-widest uppercase mb-0">86 Items</p>
             </div>
          </div>

          {/* Footwear (With graphic) */}
          <div
            onClick={() => setSearchQuery("FOOTWEAR")}
            className="group relative overflow-hidden bg-white rounded-3xl border border-neutral-100 shadow-sm hover:shadow transition-all duration-300 cursor-pointer aspect-square max-h-[190px] hover:scale-[1.02] active:scale-[0.98]"
          >
            <img
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              alt="Architectural sporty sneakers"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBL--OnOBekClUd8KnM5hD8UQYv_hq4gpeyKiCPFpQ8Vh_wWvRYxqDkWyWhuqs_HvOG40l98GrZ3hvsiaXyAVNDkloiuLEibYS9m36oCJbnp3iDgbOYapGCRxkm4bobsJUr-bcY27jrnJSUZChNSjncfnL-ZA1Ses5anhX8B13W-Wk7wsCQRUipSVk_rI17cVp27hZ20OeWlvzCiNwHKsM-1LQTvtYkuk0RxT3-0kDLGbyl4wsfze1kkLdzPkuHPEWLUI2uRJFWLkM"
            />
            <div className="absolute top-4 right-4 bg-white/90 border border-neutral-200 px-3 py-1 rounded-full shadow-sm">
              <span className="font-label-caps text-[9px] font-black text-neutral-900 uppercase tracking-widest">
                Footwear
              </span>
            </div>
          </div>

          {/* Digital Art bento item */}
          <div
            onClick={() => setSearchQuery("DIGITAL HOROLOGY")}
            className="group bg-white p-6 rounded-3xl border border-neutral-100 shadow-sm hover:border-black transition-all flex flex-col justify-center items-center text-center cursor-pointer min-h-[160px] hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="w-12 h-12 rounded-full bg-neutral-50 border border-neutral-100 flex items-center justify-center mb-4 group-hover:bg-black group-hover:text-white transition-colors">
              <Coins className="w-5 h-5 text-neutral-800 group-hover:text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-neutral-900 text-sm mb-1 uppercase">Digital Art</h3>
              <p className="font-label-caps text-[9px] sm:text-[10px] text-neutral-500 font-extrabold tracking-widest uppercase mb-0">2.4k Items</p>
            </div>
          </div>

          {/* Next-gen Audio horizontal landscape card */}
          <div
            onClick={() => setSearchQuery("AUDIO")}
            className="col-span-2 group relative overflow-hidden bg-white hover:border-black border border-neutral-100 rounded-3xl shadow-sm transition-all duration-300 cursor-pointer p-6 sm:p-8 flex items-center min-h-[140px] hover:scale-[1.01] active:scale-[0.99]"
          >
            <div className="w-2/3">
              <h3 className="font-display font-black text-lg text-neutral-900 mb-1">
                Next-Gen Audio
              </h3>
              <p className="font-sans text-xs text-neutral-500 font-medium">
                Immersive soundscapes for the modern developer workspace.
              </p>
            </div>
            <div className="w-1/3 flex justify-end">
              <Headphones className="w-12 h-12 text-neutral-200 group-hover:text-blue-500 transition-colors" />
            </div>
          </div>

          {/* Cosmetics Fragrance */}
          <div
            onClick={() => setSearchQuery("FRAGRANCE")}
            className="group bg-white p-6 rounded-3xl border border-neutral-100 shadow-sm hover:border-black transition-all flex flex-col justify-center items-center text-center cursor-pointer min-h-[160px] hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="w-12 h-12 rounded-full bg-neutral-50 border border-neutral-100 flex items-center justify-center mb-4 group-hover:bg-black group-hover:text-white transition-colors">
              <Flower className="w-5 h-5 text-neutral-800 group-hover:text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-neutral-900 text-sm mb-1 uppercase">Cosmetics</h3>
              <p className="font-label-caps text-[9px] sm:text-[10px] text-neutral-500 font-extrabold tracking-widest uppercase mb-0 font-black">42 Items</p>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
