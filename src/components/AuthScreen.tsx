import React, { useState } from 'react';
import { ScreenId } from '../types';

interface AuthScreenProps {
  setScreen: (scr: ScreenId) => void;
  setUserEmail: (email: string) => void;
}

export default function AuthScreen({ setScreen, setUserEmail }: AuthScreenProps) {
  const [email, setEmail] = useState('');
  const [isCrockVerified, setIsCrockVerified] = useState(true);
  const [loading, setLoading] = useState(false);

  const isEmailValid = email.includes('@') && email.includes('.');

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmailValid) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUserEmail(email);
      setScreen('dashboard');
    }, 900);
  };

  const handleQuickOAuth = (provider: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUserEmail(`${provider.toLowerCase()}User@masidy.ai`);
      setScreen('dashboard');
    }, 700);
  };

  return (
    <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-zinc-950 px-6 py-12 select-none min-h-screen">
      <div className="w-full max-w-sm bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl p-7 shadow-xl hover:shadow-2xl transition-all relative">
        
        {/* Logo and Brand */}
        <div className="flex flex-col items-center mb-5">
          <div className="w-10 h-10 bg-indigo-600 dark:bg-indigo-500 rounded-xl flex items-center justify-center transform hover:rotate-12 transition-transform mb-2">
            <svg className="w-5.5 h-5.5 stroke-white fill-none stroke-[2.2]" viewBox="0 0 24 24">
              <path d="M12 3L3 8v8l9 5 9-5V8L12 3z" />
            </svg>
          </div>
          <span className="text-md font-extrabold text-gray-900 dark:text-zinc-100 tracking-tight">masidy</span>
        </div>

        {/* Action Header */}
        <h2 className="text-xl font-bold text-gray-900 dark:text-zinc-100 tracking-tight text-center">Sign in or register</h2>
        <p className="text-xs text-gray-400 dark:text-zinc-400 text-center mt-1 mb-6">Start building and managing autonomous MCP agents</p>

        {/* OAuth Buttons */}
        <div className="space-y-2">
          <button
            onClick={() => handleQuickOAuth('Facebook')}
            className="w-full relative px-4 py-2.5 rounded-lg border border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800 text-xs font-medium text-gray-700 dark:text-zinc-300 flex items-center gap-2.5 transition-all text-left cursor-pointer active:scale-[0.98]"
          >
            <span className="w-5 h-5 rounded bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">F</span>
            <span>Continue with Facebook</span>
          </button>

          <button
            onClick={() => handleQuickOAuth('Google')}
            className="w-full relative px-4 py-2.5 rounded-lg border border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800 text-xs font-medium text-gray-700 dark:text-zinc-300 flex items-center gap-2.5 transition-all text-left cursor-pointer active:scale-[0.98]"
          >
            <span className="w-5 h-5 rounded bg-rose-500 text-white font-bold text-xs flex items-center justify-center shadow-xs">G</span>
            <span>Continue with Google</span>
            <span className="absolute right-3 top-2.5 text-[9px] bg-green-500 text-white font-medium px-1.5 py-0.5 rounded shadow-xs">Last used</span>
          </button>

          <button
            onClick={() => handleQuickOAuth('Microsoft')}
            className="w-full relative px-4 py-2.5 rounded-lg border border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800 text-xs font-medium text-gray-700 dark:text-zinc-300 flex items-center gap-2.5 transition-all text-left cursor-pointer active:scale-[0.98]"
          >
            <span className="w-5 h-5 rounded bg-indigo-500 text-white font-bold text-xs flex items-center justify-center shadow-xs">M</span>
            <span>Continue with Microsoft</span>
          </button>

          <button
            onClick={() => handleQuickOAuth('Apple')}
            className="w-full relative px-4 py-2.5 rounded-lg border border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800 text-xs font-medium text-gray-700 dark:text-zinc-300 flex items-center gap-2.5 transition-all text-left cursor-pointer active:scale-[0.98]"
          >
            <span className="w-5 h-5 rounded bg-gray-900 text-white dark:bg-zinc-850 dark:text-zinc-100 font-bold text-xs flex items-center justify-center shadow-xs">A</span>
            <span>Continue with Apple</span>
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-4.5">
          <div className="h-[1px] flex-1 bg-gray-150 dark:bg-zinc-800" />
          <span className="text-[10px] text-gray-400 dark:text-zinc-500 uppercase tracking-wider">or email</span>
          <div className="h-[1px] flex-1 bg-gray-150 dark:bg-zinc-800" />
        </div>

        {/* Email form */}
        <form onSubmit={handleContinue} className="space-y-3.5">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-gray-200 dark:border-zinc-800 outline-none bg-gray-50/50 dark:bg-zinc-900 text-gray-800 dark:text-zinc-100 placeholder-gray-400 focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-950 transition-all"
            required
          />

          {/* Cloudflare Mock Widget */}
          <div className="border border-gray-200 dark:border-zinc-800 rounded-lg p-2.5 bg-gray-50 dark:bg-zinc-900/60 flex items-center gap-3">
            <div
              onClick={() => setIsCrockVerified(!isCrockVerified)}
              className={`w-5 h-5 rounded-full flex items-center justify-center cursor-pointer transition-all border ${
                isCrockVerified 
                  ? 'bg-orange-500 border-orange-600 scale-102 shadow-xs' 
                  : 'bg-white dark:bg-zinc-800 border-gray-300 dark:border-zinc-700'
              }`}
            >
              {isCrockVerified && (
                <svg className="w-3 h-3 stroke-white fill-none stroke-[3.5]" viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </div>
            
            <div className="flex-1">
              <div className="text-[11px] font-medium text-gray-700 dark:text-zinc-300">
                Verified!
              </div>
              <div className="text-[9px] text-gray-400 dark:text-zinc-500">
                Cloudflare security tunnel · Privacy · Help
              </div>
            </div>

            <span className="text-[14px] text-orange-500 font-bold opacity-80" aria-hidden="true">☁</span>
          </div>

          <button
            type="submit"
            disabled={!isEmailValid || !isCrockVerified || loading}
            className={`w-full py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
              isEmailValid && isCrockVerified && !loading
                ? 'bg-indigo-600 text-indigo-50 hover:bg-indigo-500 cursor-pointer shadow-md'
                : 'bg-gray-150 dark:bg-zinc-850 text-gray-400 dark:text-zinc-650 cursor-not-allowed border border-gray-200 dark:border-zinc-800'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-1.5">
                <svg className="animate-spin h-3.5 w-3.5 text-current" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>Synchronizing...</span>
              </span>
            ) : (
              'Continue with Email'
            )}
          </button>
        </form>

        {/* Footer info */}
        <div className="text-center text-[10px] text-gray-400 dark:text-zinc-600 mt-6 select-none leading-relaxed">
          from Masidy &nbsp;·&nbsp; <span className="hover:underline cursor-pointer">Terms</span> &nbsp;—&nbsp; <span className="hover:underline cursor-pointer">Privacy</span> &nbsp;·&nbsp; © 2026 Masidy
        </div>

      </div>
    </div>
  );
}
