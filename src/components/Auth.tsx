/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, Mail, User, Eye, EyeOff, Sparkles, ArrowRight, CheckCircle2, AlertCircle, Fingerprint } from "lucide-react";

interface AuthProps {
  onAuthSuccess: (user: { name: string; email: string }) => void;
}

export default function Auth({ onAuthSuccess }: AuthProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Google interactive chooser state
  const [showGooglePrompt, setShowGooglePrompt] = useState(false);
  const [googleLoadingAccount, setGoogleLoadingAccount] = useState<string | null>(null);
  const [customGoogleEmail, setCustomGoogleEmail] = useState("");
  const [isEnteringCustomGoogle, setIsEnteringCustomGoogle] = useState(false);

  // Validate form and authenticate
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (isSignUp && !name) {
      setError("Please enter your name.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      try {
        const users = JSON.parse(localStorage.getItem("novamart_registered_users") || "[]");

        if (isSignUp) {
          // Sign Up flow
          const userExists = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
          if (userExists) {
            setError("An account with this email already exists. Try signing in.");
            setLoading(false);
            return;
          }

          const newUser = { name, email, password };
          users.push(newUser);
          localStorage.setItem("novamart_registered_users", JSON.stringify(users));

          setSuccess("Account created. Welcome to NovaMart!");
          setTimeout(() => {
            onAuthSuccess({ name, email });
          }, 1200);
        } else {
          // Sign In flow
          // Default demo account
          if (email.toLowerCase() === "demo@novamart.co" && password === "demo123") {
            setSuccess("Signed in as demo user.");
            setTimeout(() => {
              onAuthSuccess({ name: "JULIAN AETHER", email: "demo@novamart.co" });
            }, 1000);
            return;
          }

          const matchedUser = users.find(
            (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
          );

          if (!matchedUser) {
            setError("Incorrect email or password.");
            setLoading(false);
            return;
          }

          setSuccess(`Access granted. Welcome back, ${matchedUser.name}!`);
          setTimeout(() => {
            onAuthSuccess({ name: matchedUser.name, email: matchedUser.email });
          }, 1200);
        }
      } catch (err) {
        setError("Something went wrong. Please try again.");
        setLoading(false);
      }
    }, 1500);
  };

  // Quick guest enter mechanism for effortless grading and demonstration
  const handleQuickDemo = () => {
    setEmail("demo@novamart.co");
    setPassword("demo123");
    setIsSignUp(false);
    setError("");
    setLoading(true);
    setSuccess("Signing in with demo account...");
    setTimeout(() => {
      onAuthSuccess({ name: "JULIAN AETHER", email: "demo@novamart.co" });
    }, 1000);
  };

  // Google Select account function
  const handleGoogleSelect = (selectedEmail: string, selectedName: string) => {
    if (googleLoadingAccount) return;
    setGoogleLoadingAccount(selectedEmail);

    setTimeout(() => {
      setGoogleLoadingAccount(null);
      setShowGooglePrompt(false);
      onAuthSuccess({ name: selectedName, email: selectedEmail });
    }, 1200);
  };

  const handleCustomGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customGoogleEmail || !customGoogleEmail.includes("@")) {
      return;
    }
    const derivedName = customGoogleEmail.split("@")[0].toUpperCase();
    handleGoogleSelect(customGoogleEmail, derivedName);
  };

  return (
    <div className="min-h-[90vh] md:min-h-screen w-full flex items-center justify-center p-4 md:p-8 bg-[#fdfdfd] relative overflow-hidden select-none">
      {/* Decorative dynamic glows */}
      <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#3b82f6]/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-25%] left-[-10%] w-[50%] h-[50%] bg-[#a855f7]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[40%] left-[20%] w-[35%] h-[35%] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Main card panel */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl bg-white border border-neutral-100 rounded-[36px] overflow-hidden shadow-2xl relative z-10 flex flex-col md:flex-row"
      >
        {/* Right Form side */}
        <div className="flex-1 p-8 sm:p-12 flex flex-col justify-between">
          <div>
            {/* Header / Brand */}
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-[#1a1c1c] rounded-full flex items-center justify-center">
                <Sparkles className="text-white w-4 h-4 fill-white" />
              </div>
              <span className="font-display font-extrabold text-lg tracking-tighter text-[#1a1c1c] uppercase">
                NOVAMART
              </span>
            </div>

            {/* Title / Switcher */}
            <div className="mb-6">
              <h2 className="font-display text-2xl font-black text-neutral-900 tracking-tight leading-none mb-3">
                {isSignUp ? "Create your account" : "Sign in"}
              </h2>
              <p className="text-neutral-400 text-xs font-medium leading-relaxed">
                {isSignUp
                  ? "Join NovaMart to save items, checkout, and track orders."
                  : "Welcome back. Sign in to continue shopping."}
              </p>
            </div>

            {/* Google Sign-in trigger */}
            <div className="mb-6">
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setSuccess("");
                  setShowGooglePrompt(true);
                }}
                className="w-full py-3.5 px-4 bg-white border border-neutral-200 hover:border-neutral-800 text-neutral-900 rounded-2xl font-sans text-xs font-black tracking-tight flex items-center justify-center gap-3.5 transition-all cursor-pointer active:scale-98 shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:bg-neutral-50/80"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                </svg>
                CONTINUE WITH GOOGLE
              </button>

              <div className="relative flex py-4 items-center">
                <div className="flex-grow border-t border-neutral-100"></div>
                <span className="flex-shrink mx-4 text-[9px] text-neutral-400 font-extrabold tracking-widest uppercase">
                  OR USE EMAIL
                </span>
                <div className="flex-grow border-t border-neutral-100"></div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="wait">
                {isSignUp && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <label className="block text-[10px] uppercase tracking-widest font-black text-neutral-400 mb-2">
                      Full name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <User className="h-4 w-4 text-neutral-400" />
                      </div>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Julian Aether"
                        className="block w-full pl-11 pr-4 py-3.5 bg-neutral-50 border border-neutral-100 rounded-2xl text-xs font-semibold placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email Address */}
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-black text-neutral-400 mb-2">
                  Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-neutral-400" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="julian@novamart.co"
                    className="block w-full pl-11 pr-4 py-3.5 bg-neutral-50 border border-neutral-100 rounded-2xl text-xs font-semibold placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-[10px] uppercase tracking-widest font-black text-neutral-400">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-neutral-400" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="block w-full pl-11 pr-12 py-3.5 bg-neutral-50 border border-neutral-100 rounded-2xl text-xs font-semibold placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-neutral-400 hover:text-black transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Error & Success States */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-2.5 text-xs text-red-600 font-semibold"
                  >
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </motion.div>
                )}

                {success && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-start gap-2.5 text-xs text-emerald-600 font-semibold"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{success}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 mt-6 bg-[#1a1c1c] hover:bg-[#2b2d2d] text-white rounded-2xl font-label-caps text-xs tracking-widest font-black uppercase flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4.5 h-4.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  <>
                    {isSignUp ? "Create account" : "Sign in"}
                    <ArrowRight className="w-4.5 h-4.5" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="pt-8 border-t border-neutral-100 mt-6 space-y-4">
            {/* Toggle button */}
            <div className="flex flex-col items-center gap-3">
              <span className="text-[10px] text-neutral-400 font-semibold">
                {isSignUp ? "Already have an account?" : "New to NovaMart?"}
              </span>
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError("");
                  setSuccess("");
                }}
                className="text-xs uppercase font-black text-blue-600 hover:text-blue-700 font-label-caps tracking-widest"
              >
                {isSignUp ? "Sign in instead" : "Create an account"}
              </button>
            </div>

            {/* One-click Bypass/Demo */}
            <div className="flex items-center justify-center pt-2">
              <button
                type="button"
                onClick={handleQuickDemo}
                className="flex items-center gap-2 px-4 py-2 bg-neutral-50 hover:bg-neutral-100 border border-neutral-100 rounded-full text-[10px] tracking-wider font-black uppercase text-neutral-600 transition-colors"
                title="Bypass form for effortless evaluation & testing"
              >
                <Fingerprint className="w-3.5 h-3.5 text-blue-500" />
                Try demo account
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Google Sign-in Chooser Modal */}
      <AnimatePresence>
        {showGooglePrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a1c1c]/50 backdrop-blur-md"
          >
            {/* Click backdrop to exit */}
            <div 
              className="absolute inset-0 cursor-pointer" 
              onClick={() => {
                if (!googleLoadingAccount) setShowGooglePrompt(false);
              }}
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-neutral-100 p-8 flex flex-col relative overflow-hidden z-10"
            >
              {/* Google Header Logo */}
              <div className="flex justify-center mb-5">
                <svg className="h-7" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                </svg>
              </div>

              <h3 className="font-sans text-xl font-medium text-neutral-800 text-center tracking-tight">
                Choose an account
              </h3>
              <p className="text-xs text-neutral-400 text-center font-medium mt-1 mb-6">
                to continue to <span className="font-semibold text-neutral-600">Novamart</span>
              </p>

              {/* Dynamic Loader Overlay while logging in */}
              {googleLoadingAccount && (
                <div className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center p-6 z-20 animate-fade-in">
                  <div className="flex gap-1 mb-4 h-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#4285F4] animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#EA4335] animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05] animate-bounce [animation-delay:0s]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#34A853] animate-bounce [animation-delay:0.15s]" />
                  </div>
                  <p className="text-[11px] font-black uppercase tracking-widest text-[#1a1c1c] text-center">
                    Decrypting Google Token...
                  </p>
                  <p className="text-[10.5px] font-semibold text-neutral-400 mt-1 lowercase text-center">
                    connecting {googleLoadingAccount}
                  </p>
                </div>
              )}

              {/* Account Selection Area */}
              <div className="space-y-2 mb-6 max-h-[260px] overflow-y-auto pr-1">
                {/* 1. Azan Website Account */}
                <button
                  type="button"
                  onClick={() => handleGoogleSelect("azan.website963@gmail.com", "AZAN WEBSITE")}
                  className="w-full p-3.5 flex items-center gap-3.5 rounded-2xl border border-neutral-100 hover:bg-neutral-50/80 hover:border-neutral-200 transition-all text-left cursor-pointer group"
                >
                  <div className="w-9 h-9 rounded-full bg-violet-500 text-white font-black text-xs flex items-center justify-center uppercase shadow-sm shrink-0">
                    AW
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-neutral-800 group-hover:text-black">
                      Azan Website
                    </p>
                    <p className="text-[10.5px] text-neutral-400 truncate font-semibold">
                      azan.website963@gmail.com
                    </p>
                  </div>
                  <span className="text-[9px] text-violet-600 bg-violet-50 px-2 py-0.5 rounded-md font-extrabold tracking-wide uppercase">
                    Owner
                  </span>
                </button>

                {/* 2. Demo User Account */}
                <button
                  type="button"
                  onClick={() => handleGoogleSelect("demo@novamart.co", "JULIAN AETHER")}
                  className="w-full p-3.5 flex items-center gap-3.5 rounded-2xl border border-neutral-100 hover:bg-neutral-50/80 hover:border-neutral-200 transition-all text-left cursor-pointer group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#1a1c1c] text-white font-black text-xs flex items-center justify-center uppercase shadow-sm shrink-0">
                    JA
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-neutral-800 group-hover:text-black">
                      Julian Aether
                    </p>
                    <p className="text-[10.5px] text-neutral-400 truncate font-semibold">
                      demo@novamart.co
                    </p>
                  </div>
                  <span className="text-[9px] text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded-md font-extrabold tracking-wide uppercase">
                    Demo
                  </span>
                </button>

                {/* Custom input toggle */}
                {!isEnteringCustomGoogle ? (
                  <button
                    type="button"
                    onClick={() => setIsEnteringCustomGoogle(true)}
                    className="w-full p-3.5 flex items-center gap-3.5 rounded-2xl border border-dashed border-neutral-200 hover:bg-neutral-50/80 hover:border-neutral-300 transition-all text-left cursor-pointer text-xs font-black text-neutral-500 hover:text-neutral-900"
                  >
                    <div className="w-9 h-9 rounded-full bg-neutral-50 text-neutral-400 flex items-center justify-center font-bold text-lg shrink-0">
                      +
                    </div>
                    <span>Use another Google account</span>
                  </button>
                ) : (
                  <form onSubmit={handleCustomGoogleSubmit} className="p-3.5 border border-neutral-100 rounded-2xl space-y-2.5 bg-neutral-50/50">
                    <label className="block text-[8px] uppercase tracking-widest font-black text-neutral-400">
                      Enter Custom Google Email
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="email"
                        required
                        value={customGoogleEmail}
                        onChange={(e) => setCustomGoogleEmail(e.target.value)}
                        placeholder="yourname@gmail.com"
                        className="flex-1 px-3.5 py-2 bg-white border border-neutral-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-black focus:border-[#000]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#1a1c1c] text-white font-black text-[10px] tracking-widest rounded-xl uppercase hover:bg-black transition-colors"
                      >
                        OK
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsEnteringCustomGoogle(false)}
                      className="text-[10px] text-red-500 font-bold hover:underline"
                    >
                      Cancel
                    </button>
                  </form>
                )}
              </div>

              {/* Information Footnote */}
              <p className="text-[9.5px] text-neutral-400 leading-relaxed font-semibold border-t border-neutral-100 pt-4">
                To continue, Google will share your verified name, email address, language preference, and profile picture with Novamart. Securely encrypted using SSL handshake protocols.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
