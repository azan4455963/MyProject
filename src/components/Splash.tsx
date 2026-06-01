/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Zap } from "lucide-react";

interface SplashProps {
  onEnter: () => void;
}

export default function Splash({ onEnter }: SplashProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onEnter, 600); // Auto enter when complete
          return 100;
        }
        return prev + 2.5;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onEnter]);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[90vh] md:min-h-screen w-full bg-[#fdfdfd] overflow-hidden">
      {/* Brand logo branding */}
      <div className="flex flex-col items-center text-center z-10 px-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center mb-8"
        >
          {/* Logo container circle */}
          <div className="w-16 h-16 bg-[#1a1c1c] rounded-full flex items-center justify-center shadow-xl">
            <Zap className="text-white w-8 h-8 fill-white" />
          </div>
        </motion.div>

        {/* Brand Main headline */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl sm:text-5xl font-extrabold tracking-tighter text-[#1a1c1c]"
        >
          NOVAMART
        </motion.h1>

        {/* Subtitle luxury */}
        <motion.p
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-label-caps text-xs tracking-[0.2em] text-[#828484] uppercase mt-4"
        >
          Aetheric Luxury Retail
        </motion.p>
      </div>

      {/* Loading Progress indicator line */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="absolute bottom-24 w-48 h-[2px] bg-black/10 overflow-hidden rounded-full"
      >
        <div
          className="h-full bg-[#1a1c1c] transition-all duration-75"
          style={{ width: `${progress}%` }}
        />
      </motion.div>

      <motion.button
        type="button"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        onClick={onEnter}
        className="absolute bottom-12 px-8 py-3 bg-[#1a1c1c] text-white rounded-full text-xs font-bold tracking-widest uppercase hover:bg-black active:scale-95 transition-all cursor-pointer shadow-lg"
      >
        {progress >= 100 ? "Enter shop" : "Skip"}
      </motion.button>

      {/* Decorative radial glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#3b82f6]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#a855f7]/5 blur-[100px] rounded-full pointer-events-none" />
    </div>
  );
}
