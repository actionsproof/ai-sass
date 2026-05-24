import React, { useState, useRef, useEffect } from 'react';
import { Bot, Moon, Sun, Bell, ChevronDown, User, LogOut, Settings, HelpCircle, FileText, ArrowRight } from 'lucide-react';
import { ScreenId } from '../types';
import { checkoutCreditsPack, addCreditsServer } from '../utils/apiService';

interface HeaderProps {
  currentScreen: ScreenId;
  setScreen: (scr: ScreenId) => void;
  credits: number;
  addCredits: (amount: number) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  userEmail: string;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (collapsed: boolean) => void;
  projectName?: string;
  isPremiumSubscription?: boolean;
}

export default function Header({
  currentScreen,
  setScreen,
  credits,
  addCredits,
  theme,
  toggleTheme,
  userEmail,
  isSidebarCollapsed,
  setIsSidebarCollapsed,
  projectName,
  isPremiumSubscription = false
}: HeaderProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const handleUpgradeCheckout = async (amount: number) => {
    try {
      const redirectUrl = await checkoutCreditsPack("price_credit_pack", amount);
      if (redirectUrl) {
        window.location.href = redirectUrl;
      }
    } catch (err) {
      console.error("Billing checkout session start failure:", err);
    }
  };

  const handleRedeemVoucher = async () => {
    setIsProfileOpen(false);
    try {
      const resp = await addCreditsServer(250);
      if (resp !== null) {
        addCredits(250);
        alert("🎁 Success! Handled: You have successfully redeemed a free 250 credit code coupon!");
      } else {
        addCredits(250);
        alert("🎁 Success: Added 250 credits to your sandbox console.");
      }
    } catch (err) {
      console.error("Voucher integration redemption response failed, fallback applied: ", err);
      addCredits(250);
    }
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="h-12 border-b border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex items-center px-4.5 gap-2 shrink-0 select-none z-50">
      {/* Sidebar Toggle for App Screens */}
      {currentScreen !== 'landing' && currentScreen !== 'auth' && (
        <button
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="p-1.5 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-md text-gray-400 hover:text-gray-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors mr-1"
          title="Toggle sidebar"
        >
          <svg className="w-4.5 h-4.5 stroke-current fill-none stroke-[1.8]" viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M9 3v18" />
          </svg>
        </button>
      )}

      {/* Logo */}
      <div onClick={() => setScreen('landing')} className="flex items-center gap-2 cursor-pointer group">
        <div className="w-6 h-6 bg-indigo-600 dark:bg-indigo-500 rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform">
          <svg className="w-3.5 h-3.5 stroke-white fill-none stroke-[2.5]" viewBox="0 0 24 24">
            <path d="M12 3L3 8v8l9 5 9-5V8L12 3z" />
          </svg>
        </div>
        <span className="text-sm font-semibold text-gray-900 dark:text-zinc-100 tracking-tight">masidy</span>
      </div>

      {projectName && currentScreen === 'ide' && (
        <div className="hidden sm:flex items-center gap-1 text-xs">
          <span className="text-gray-400 dark:text-zinc-600">/</span>
          <span className="font-mono text-gray-500 dark:text-zinc-400 max-w-[150px] truncate">{projectName}</span>
        </div>
      )}

      {currentScreen !== 'landing' && currentScreen !== 'auth' && (
        <span className="hidden xs:inline-flex items-center gap-1 ml-2 text-[10px] font-medium px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30">
          Lite ▾
        </span>
      )}

      {/* Navigation shortcuts built into product dashboard headers */}
      {currentScreen === 'landing' && (
        <div className="hidden md:flex items-center gap-1.5 ml-6 text-xs text-gray-555 dark:text-zinc-400">
          <button 
            onClick={() => {
              const el = document.getElementById('watch-demo');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }} 
            className="px-2.5 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer text-gray-700 dark:text-zinc-350 font-medium"
          >
            Features
          </button>
          <button 
            onClick={() => {
              const el = document.getElementById('landscape-math');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }} 
            className="px-2.5 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer text-gray-700 dark:text-zinc-350 font-medium"
          >
            At-Cost Math
          </button>
          <button 
            onClick={() => {
              const el = document.getElementById('pricing-packs');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }} 
            className="px-2.5 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer text-gray-700 dark:text-zinc-350 font-medium"
          >
            Pricing
          </button>
          <button 
            onClick={() => {
              const el = document.getElementById('faq-list');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }} 
            className="px-2.5 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer text-gray-700 dark:text-zinc-350 font-medium"
          >
            FAQ
          </button>
        </div>
      )}

      {currentScreen !== 'landing' && currentScreen !== 'auth' && (
        <div className="hidden lg:flex items-center gap-1 ml-6 text-xs text-gray-500 dark:text-zinc-400">
          <button onClick={() => setScreen('dashboard')} className={`px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors ${currentScreen === 'dashboard' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : ''}`}>Dashboard</button>
          <button onClick={() => setScreen('projects')} className={`px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors ${currentScreen === 'projects' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : ''}`}>Projects</button>
          <button onClick={() => setScreen('agents')} className={`px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors ${currentScreen === 'agents' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : ''}`}>Agents</button>
          <button onClick={() => setScreen('settings')} className={`px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors ${currentScreen === 'settings' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : ''}`}>Workspace Settings</button>
        </div>
      )}

      {/* Right Tools section */}
      <div className="ml-auto flex items-center gap-2">
        {currentScreen === 'landing' && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setScreen('auth')}
              className="px-3.5 py-1.5 border border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-lg text-xs font-semibold text-gray-700 dark:text-zinc-300 transition-all cursor-pointer active:scale-95 bg-white dark:bg-zinc-900"
            >
              Sign In
            </button>
            <button
              onClick={() => setScreen('auth')}
              className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-sm flex items-center gap-1 cursor-pointer active:scale-95 whitespace-nowrap"
            >
              <span>Sign Up</span>
              <ArrowRight className="w-3.5 h-3.5 text-white/90" />
            </button>
          </div>
        )}
        {/* Theme Toggle */}
        <button
          id="header-theme-toggle"
          onClick={toggleTheme}
          className="w-8 h-8 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-500 dark:text-zinc-400 transition-all flex items-center justify-center cursor-pointer active:scale-95"
          title={theme === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
        >
          {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
        </button>

        {/* Credits Badge with micro interaction */}
        {currentScreen !== 'landing' && currentScreen !== 'auth' && (
          <div
            id="header-credits-badge"
            onClick={() => handleUpgradeCheckout(120)}
            className="text-xs text-gray-600 dark:text-zinc-300 font-medium flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-800 transition-all active:scale-95 group"
            title="Replenish credits (Checkout Pack)"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-500 animate-pulse group-hover:bg-emerald-500" />
            <span id="header-credits-count">{credits} credits</span>
            <span className="text-[9px] text-gray-400 dark:text-zinc-500 group-hover:text-indigo-500 ml-0.5 font-bold">+</span>
          </div>
        )}

        {currentScreen !== 'landing' && currentScreen !== 'auth' && (
          <button className="relative w-8 h-8 rounded-lg border border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800 flex items-center justify-center text-gray-400 hover:text-gray-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-all">
            <Bell className="w-3.5 h-3.5" />
            <span className="absolute top-1 right-1.5 w-1.5 h-1.5 bg-indigo-600 dark:bg-indigo-500 rounded-full" />
          </button>
        )}

        {/* Profile Avatar with Dropdown */}
        {currentScreen !== 'landing' && currentScreen !== 'auth' && (
          <div className="relative" ref={profileRef}>
            <button
              id="header-profile-dropdown-trigger"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="w-7.5 h-7.5 rounded-full bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-900/30 font-semibold text-xs flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-indigo-100 dark:hover:ring-indigo-950 transition-all uppercase"
            >
              {userEmail ? userEmail.slice(0, 2) : 'MT'}
            </button>

            {isProfileOpen && (
              <div className="absolute top-9 right-0 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-1.5 w-56 shadow-xl animate-fade-in z-50">
                <div className="flex items-center gap-2.5 px-2.5 py-2.5">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold text-xs flex items-center justify-center uppercase">
                    {userEmail ? userEmail.slice(0, 2) : 'MT'}
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-medium text-gray-900 dark:text-zinc-100 truncate">{userEmail ? "Masidy Tester" : "Guest Developer"}</div>
                    <div className="text-[10px] text-gray-400 dark:text-zinc-500 truncate">{userEmail || 'guest@masidy.org'}</div>
                  </div>
                </div>

                {isPremiumSubscription ? (
                  <div className="px-2 py-1.5 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-lg flex items-center justify-between mb-1 text-[11px] border border-emerald-100 dark:border-emerald-900/30">
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400 text-[10px] uppercase tracking-wide bg-emerald-50 dark:bg-emerald-950/30 px-1.5 py-0.5 rounded">Pro tier</span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-500 font-bold">Active Pro</span>
                  </div>
                ) : (
                  <div className="px-2 py-1.5 bg-gray-50 dark:bg-zinc-950/40 rounded-lg flex items-center justify-between mb-1 text-[11px] border border-gray-100 dark:border-zinc-800">
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400 text-[10px] uppercase tracking-wide bg-indigo-50 dark:bg-indigo-950/30 px-1.5 py-0.5 rounded">Free tier</span>
                    <button onClick={() => handleUpgradeCheckout(500)} className="text-[10px] bg-gray-900 dark:bg-zinc-800 text-white dark:text-zinc-100 hover:bg-black font-semibold rounded px-2 py-1 transition-all cursor-pointer">
                      Upgrade
                    </button>
                  </div>
                )}

                <button
                  onClick={handleRedeemVoucher}
                  className="w-full text-left px-2 py-1.5 text-xs text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800/80 rounded-lg transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Redeem Credit Voucher</span>
                  <span className="text-[10px] text-indigo-500 font-medium font-mono">+250</span>
                </button>

                <hr className="border-gray-100 dark:border-zinc-800/60 my-1" />

                <button
                  onClick={() => { setIsProfileOpen(false); setScreen('settings'); }}
                  className="w-full text-left px-2 py-1.5 text-xs text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800/80 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Account Settings</span>
                </button>

                <button
                  onClick={() => { setIsProfileOpen(false); setScreen('agents'); }}
                  className="w-full text-left px-2 py-1.5 text-xs text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800/80 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>Configure Agents</span>
                </button>

                <button
                  onClick={() => { setIsProfileOpen(false); window.open('https://masidy.org/docs', '_blank'); }}
                  className="w-full text-left px-2 py-1.5 text-xs text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800/80 rounded-lg transition-colors flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Documentation</span>
                  </span>
                  <span className="text-[9px] opacity-40">↗</span>
                </button>

                <hr className="border-gray-100 dark:border-zinc-800/60 my-1" />

                <button
                  onClick={() => { setIsProfileOpen(false); setScreen('auth'); }}
                  className="w-full text-left px-2 py-1.5 text-xs text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors flex items-center gap-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
