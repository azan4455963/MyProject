/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  User,
  Settings,
  Shield,
  Bell,
  CreditCard,
  Truck,
  Globe,
  LogOut,
  ChevronRight,
  Fingerprint,
  Wallet,
  Sparkles,
  LockKeyhole
} from "lucide-react";

interface ProfileProps {
  onLogout: () => void;
  userName?: string;
  userEmail?: string;
  onSwitchTab?: (tab: any) => void;
}

export default function Profile({ onLogout, userName = "JULIAN AETHER", userEmail = "demo@novamart.co", onSwitchTab }: ProfileProps) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [vaultOpen, setVaultOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pb-32 pt-6"
    >
      {/* Toast Feedback notifications on Vault Open */}
      <AnimatePresence>
        {vaultOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-6"
          >
            <motion.div className="bg-[#141313] border border-white/10 rounded-[32px] p-8 max-w-sm w-full text-center relative overflow-hidden shadow-2xl">
              <div className="w-16 h-16 bg-blue-500/10 border border-blue-500/20 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <LockKeyhole className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="font-display font-black text-white text-lg uppercase tracking-wider mb-2">
                Biometric Vault
              </h3>
              <p className="text-neutral-400 font-sans text-xs leading-relaxed mb-6">
                Decrypting digital assets on block heights... Asset integrity successfully authenticated via decentralized biometric.
              </p>
              <div className="py-2.5 px-4 bg-white/5 rounded-xl text-emerald-400 font-mono text-[10px] uppercase tracking-wider mb-8">
                STATUS: SECURE // 4.82 ETH DEPLOYED
              </div>
              <button
                onClick={() => setVaultOpen(false)}
                className="w-full py-4 bg-white hover:bg-neutral-100 text-black rounded-full font-label-caps text-xs tracking-widest font-black uppercase cursor-pointer"
              >
                CLOSE VAULT
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Header Section */}
      <section className="mb-12">
        <div className="bg-white border border-neutral-100 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden shadow-sm">
          {/* Avatar with luxury gradient glow */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden bg-neutral-100 border border-neutral-200">
              <img
                alt="User portrait"
                className="w-full h-full object-cover grayscale contrast-125"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjqGCmDcVSxpTqOG2-h4aEQY_8wyWtrxb7q2JAg5SZWQE1EqDYFXLFGn8nwEKoIlUjzpJPShS_LIGZDsW-xqnsnGwpzQug4nGTtgh5qcy3S_8Sqku5ntC9_wlfNVBLkCHgfaelKLnNtEl02OQRS1yy2zz5sw9S1Kvuqd_Lm3_DcVXYb9CgQIM0n4eUAJ6434XW9een178SwQQoyFs3ROdX87FYI9o73IrCwHhwproHcwHeesqNPEMjirPnSK75apnTmGSLLzpQBgw"
              />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight uppercase">
              {userName}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-[#828484] lowercase">
              {userEmail}
            </p>
            <p className="text-xs font-semibold text-neutral-400">
              Elite Tier Member • Joined Dec 2023
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2.5 pt-4">
              <span className="px-4 py-1.5 rounded-full border border-blue-200 bg-blue-50 text-blue-600 font-label-caps text-[9px] tracking-widest font-black uppercase">
                VERIFIED BIOMETRIC
              </span>
              <span className="px-4 py-1.5 rounded-full border border-purple-200 bg-purple-50 text-purple-600 font-label-caps text-[9px] tracking-widest font-black uppercase">
                CRYPTO READY
              </span>
            </div>
          </div>

          {/* Desktop Balance displays */}
          <div className="hidden lg:flex flex-col items-end justify-center bg-neutral-50 p-6 rounded-2xl border border-neutral-100">
            <p className="font-label-caps text-[9px] text-[#828484] font-black uppercase tracking-widest leading-none mb-2">
              ACCOUNT BALANCE
            </p>
            <p className="font-display font-black text-2xl text-blue-600">
              4.82 ETH
            </p>
          </div>
        </div>
      </section>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Account preferences settings */}
        <div className="md:col-span-2 bg-white border border-neutral-100 rounded-3xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
            <h2 className="font-display font-extrabold text-sm sm:text-base text-neutral-900 uppercase tracking-wider flex items-center gap-2">
              <Settings className="w-5 h-5 text-neutral-800" />
              Account Preferences
            </h2>
          </div>

          <div className="divide-y divide-neutral-100 select-none">
            {/* Setting Item */}
            <div className="p-6 flex items-center justify-between hover:bg-neutral-50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center justify-center text-neutral-600 group-hover:bg-neutral-100">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-sans font-bold text-neutral-900 text-sm sm:text-base leading-snug">
                    Personal Information
                  </p>
                  <p className="font-sans text-xs text-neutral-400 mt-0.5">
                    Manage your identity and biometric bios
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-black transition-colors" />
            </div>

            {/* Setting Item */}
            <div className="p-6 flex items-center justify-between hover:bg-neutral-50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center justify-center text-neutral-600 group-hover:bg-neutral-100">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-sans font-bold text-neutral-900 text-sm sm:text-base leading-snug">
                    Security & Privacy
                  </p>
                  <p className="font-sans text-xs text-neutral-400 mt-0.5">
                    Biometric 2FA, password, and system logs
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-black transition-colors" />
            </div>

            {/* Notification setting row switches */}
            <div className="p-6 flex items-center justify-between hover:bg-neutral-50 transition-all select-none">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center justify-center text-neutral-600">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-sans font-bold text-neutral-900 text-sm sm:text-base leading-snug">
                    Notification Center
                  </p>
                  <p className="font-sans text-xs text-neutral-400 mt-0.5">
                    Control instant alerts and shipment updates
                  </p>
                </div>
              </div>

              {/* Slider switch button state */}
              <button
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className={`w-12 h-6 flex items-center rounded-full p-0.5 cursor-pointer transition-colors ${
                  notificationsEnabled ? "bg-blue-600" : "bg-neutral-200"
                }`}
              >
                <div
                  className={`bg-white w-5 h-5 rounded-full shadow-md transform duration-200 ease-out ${
                    notificationsEnabled ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Digital Asset status summary */}
        <div className="bg-white border border-neutral-100 rounded-3xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden select-none group">
          <div>
            <p className="font-label-caps text-[9px] text-[#828484] font-black uppercase tracking-widest leading-none mb-6">
              VAULT STATUS
            </p>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-500">Asset Integrity</span>
                <span className="font-bold text-blue-500 uppercase">SECURE</span>
              </div>
              <div className="w-full bg-neutral-100 h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[92%] shadow-[0_0_8px_rgba(59,130,246,0.3)]"></div>
              </div>
              <div className="flex justify-between items-center text-xs pt-1.5">
                <span className="text-neutral-500">Last Synced</span>
                <span className="font-semibold text-neutral-800 uppercase">2H AGO</span>
              </div>
            </div>
          </div>

          <div className="pt-10">
            <button
              onClick={() => setVaultOpen(true)}
              className="w-full py-4 rounded-full text-white font-label-caps text-[10px] tracking-widest font-black uppercase shadow-md hover:scale-[1.03] transition-all cursor-pointer flex items-center justify-center gap-1.5"
              style={{
                background: "linear-gradient(135deg, #3b82f6 0%, #a855f7 100%)"
              }}
            >
              <Fingerprint className="w-4 h-4 text-white" /> OPEN SECURE VAULT
            </button>
          </div>
        </div>

        {/* Systems and logistics indicators */}
        <div className="md:col-span-3 bg-white border border-neutral-100 rounded-3xl overflow-hidden shadow-sm mt-4">
          <div className="p-6 border-b border-neutral-100">
            <h2 className="font-display font-extrabold text-sm sm:text-base text-neutral-900 uppercase">
              System & Logistics
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-neutral-100">
            <div className="p-6 hover:bg-neutral-50 transition-colors cursor-pointer group">
              <CreditCard className="w-6 h-6 text-blue-500 mb-4" />
              <h4 className="font-display font-bold text-sm tracking-wide text-neutral-900 uppercase mb-0.5">
                Payment Hub
              </h4>
              <p className="text-xs text-neutral-500">Mastercard ending in 4421</p>
            </div>

            <div
              onClick={() => onSwitchTab && onSwitchTab("tracking")}
              className="p-6 hover:bg-neutral-50 transition-colors cursor-pointer group"
            >
              <Truck className="w-6 h-6 text-[#828484] mb-4" />
              <h4 className="font-display font-bold text-sm tracking-wide text-neutral-900 uppercase mb-0.5">
                Delivery Units
              </h4>
              <p className="text-xs text-neutral-500">3 active shipments incoming</p>
            </div>

            <div className="p-6 hover:bg-neutral-50 transition-colors cursor-pointer group">
              <Globe className="w-6 h-6 text-[#828484] mb-4" />
              <h4 className="font-display font-bold text-sm tracking-wide text-neutral-900 uppercase mb-0.5">
                Region & Lang
              </h4>
              <p className="text-xs text-neutral-500">English (US) / UTC-5</p>
            </div>

            <div
              onClick={onLogout}
              className="p-6 hover:bg-[#ba1a1a]/5 transition-colors cursor-pointer group select-none"
            >
              <LogOut className="w-6 h-6 text-[#ba1a1a] mb-4" />
              <h4 className="font-display font-bold text-sm tracking-wide text-[#ba1a1a] uppercase mb-0.5">
                Sign out
              </h4>
              <p className="text-xs text-red-500">Log out on this device</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
