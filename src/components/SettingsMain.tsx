import React, { useState } from 'react';
import { ScreenId } from '../types';
import { Settings, Sliders, Bell, Layout, Shield, Eye, HelpCircle, Laptop } from 'lucide-react';

interface SettingsMainProps {
  setScreen: (scr: ScreenId) => void;
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
  userEmail: string;
}

export default function SettingsMain({
  setScreen,
  theme,
  setTheme,
  userEmail
}: SettingsMainProps) {
  
  const [lang, setLang] = useState('Italian');
  const [notify, setNotify] = useState(true);
  const [updates, setUpdates] = useState(true);
  const [vocalSound, setVocalSound] = useState(false);

  const handleSetTheme = (sel: 'light' | 'dark') => {
    setTheme(sel);
    document.documentElement.setAttribute('data-theme', sel);
    if (sel === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="flex-1 flex overflow-hidden bg-white dark:bg-zinc-950 font-sans h-full select-none text-left">
      
      {/* 1. Account Settings Sidebar Options */}
      <div className="w-48 bg-gray-50 dark:bg-zinc-900/60 border-r border-gray-200 dark:border-zinc-850 p-2.5 space-y-3 shrink-0 select-none">
        
        <div className="flex items-center gap-1.5 px-2.5 py-2">
          <Settings className="w-4.5 h-4.5 text-indigo-500" />
          <span className="text-[11.5px] font-extrabold text-gray-800 dark:text-zinc-200 uppercase tracking-wider">Account Panel</span>
        </div>

        <div className="space-y-0.5">
          <div className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase px-2.5 py-1">
            General
          </div>

          <button
            onClick={() => {}}
            className="w-full text-left px-2.5 py-1.5 text-xs rounded-lg transition-all font-semibold bg-indigo-50 dark:bg-indigo-950/35 text-indigo-600 dark:text-indigo-400"
          >
            Preferences
          </button>

          <button
            onClick={() => alert("Usage and limits dashboard features are simulated in the active credit coin indicators.")}
            className="w-full text-left px-2.5 py-1.5 text-xs rounded-lg transition-all text-gray-500 hover:bg-gray-200/50 dark:text-zinc-400 dark:hover:bg-zinc-800/60"
          >
            Usage & Billing
          </button>

          <button
            onClick={() => alert("Personalization profiles customized successfully.")}
            className="w-full text-left px-2.5 py-1.5 text-xs rounded-lg transition-all text-gray-500 hover:bg-gray-200/50 dark:text-zinc-400 dark:hover:bg-zinc-800/60"
          >
            Personalization
          </button>

          <div className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase px-2.5 pt-3 pb-1">
            Features
          </div>

          <button className="w-full text-left px-2.5 py-1.5 text-xs text-gray-400 dark:text-zinc-600 rounded-lg cursor-not-allowed">Cloud Browser</button>
          <button className="w-full text-left px-2.5 py-1.5 text-xs text-gray-400 dark:text-zinc-650 rounded-lg cursor-not-allowed">MCP Desktop node</button>
          <button className="w-full text-left px-2.5 py-1.5 text-xs text-gray-400 dark:text-zinc-650 rounded-lg cursor-not-allowed">Integrations table</button>
        </div>

        <hr className="border-gray-250 dark:border-zinc-800/70 my-1" />

        <button
          onClick={() => setScreen('dashboard')}
          className="w-full text-left px-2.5 py-1.5 text-xs rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 font-semibold transition-colors flex items-center gap-1.5"
        >
          <span>Return To Desktop</span>
        </button>
      </div>

      {/* 2. Main Content Canvas */}
      <div className="flex-1 p-6 md:p-8 overflow-y-auto max-w-2xl">
        <div className="space-y-6">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-zinc-100">Workspace Configurations</h1>
            <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Adjust global interface layouts, language localizations, and messaging settings.</p>
          </div>

          {/* Section: Appearance */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase pb-1 border-b border-gray-100 dark:border-zinc-800">
              Appearance & Localization
            </h3>

            {/* Language row */}
            <div className="flex items-center justify-between py-2 text-xs">
              <div>
                <div className="font-semibold text-gray-800 dark:text-zinc-200">System Language</div>
                <div className="text-[11px] text-gray-400 dark:text-zinc-500 mt-0.5">Customize workspace language locale references</div>
              </div>
              
              <select 
                value={lang}
                onChange={(e) => {
                  setLang(e.target.value);
                  alert(`Locale set to ${e.target.value}. Language simulation customized.`);
                }}
                className="bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg p-1.5 text-xs text-gray-700 dark:text-zinc-200"
              >
                <option value="English">English (United States)</option>
                <option value="Italian">Italian (Italiano)</option>
                <option value="French">French (Français)</option>
                <option value="Spanish">Spanish (Español)</option>
              </select>
            </div>

            {/* Theme segregation rows */}
            <div className="flex items-center justify-between py-2 text-xs border-t border-gray-100 dark:border-zinc-850/60 pt-3">
              <div>
                <div className="font-semibold text-gray-800 dark:text-zinc-200">Application Canvas Theme</div>
                <div className="text-[11px] text-gray-400 dark:text-zinc-500 mt-0.5">Choose preferred workspace background schemas</div>
              </div>

              <div className="flex bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg p-0.5">
                <button
                  onClick={() => handleSetTheme('light')}
                  className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer transition-all ${
                    theme === 'light' 
                      ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-150 font-bold shadow-xs' 
                      : 'text-gray-500 hover:text-gray-800 dark:text-zinc-400'
                  }`}
                >
                  Light
                </button>
                <button
                  onClick={() => handleSetTheme('dark')}
                  className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer transition-all ${
                    theme === 'dark' 
                      ? 'bg-white dark:bg-zinc-800 text-gray-950 dark:text-zinc-100 font-bold shadow-xs' 
                      : 'text-gray-500 hover:text-gray-800 dark:text-zinc-400'
                  }`}
                >
                  Dark
                </button>
              </div>
            </div>
          </div>

          {/* Section: Communications */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase pb-1 border-b border-gray-100 dark:border-zinc-800">
              Communication & Notifications
            </h3>

            {/* Micro toggle switches matching mock specs */}
            <div className="flex items-center justify-between py-2 text-xs">
              <div>
                <div className="font-semibold text-gray-800 dark:text-zinc-200">Simulate browser alerts</div>
                <div className="text-[11px] text-gray-400 dark:text-zinc-500 mt-0.5">Pop up desktop alert frames during agent edits checkpoints</div>
              </div>

              <div 
                onClick={() => setNotify(!notify)}
                className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer relative ${
                  notify ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-zinc-800'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-all shadow-xs ${
                  notify ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </div>
            </div>

            <div className="flex items-center justify-between py-2 border-t border-gray-100 dark:border-zinc-850/60 pt-3 text-xs">
              <div>
                <div className="font-semibold text-gray-800 dark:text-zinc-200">Email product notifications</div>
                <div className="text-[11px] text-gray-400 dark:text-zinc-500 mt-0.5">Receive digests highlighting newly configured MCP tool releases</div>
              </div>

              <div 
                onClick={() => setUpdates(!updates)}
                className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer relative ${
                  updates ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-zinc-800'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-all shadow-xs ${
                  updates ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </div>
            </div>

            <div className="flex items-center justify-between py-2 border-t border-gray-100 dark:border-zinc-850/60 pt-3 text-xs">
              <div>
                <div className="font-semibold text-gray-800 dark:text-zinc-200">Enqueue voice sounds</div>
                <div className="text-[11px] text-gray-400 dark:text-zinc-500 mt-0.5">Play dynamic audio voice synthesizer sounds upon finishing builds</div>
              </div>

              <div 
                onClick={() => setVocalSound(!vocalSound)}
                className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer relative ${
                  vocalSound ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-zinc-800'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-all shadow-xs ${
                  vocalSound ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </div>
            </div>
          </div>

          {/* Section: Privacy */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase pb-1 border-b border-gray-100 dark:border-zinc-800">
              Privacy Protocols
            </h3>

            <div className="flex items-center justify-between py-2 text-xs">
              <div>
                <div className="font-semibold text-gray-800 dark:text-zinc-200">Cookie Consent Policies</div>
                <div className="text-[11px] text-gray-400 dark:text-zinc-500 mt-0.5">Review cloud security tracking tokens used in workspace tunnels</div>
              </div>

              <button
                type="button"
                onClick={() => alert("Cookie consent state is optimized for the local sandbox frame.")}
                className="px-3.5 py-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 hover:border-gray-300 font-semibold cursor-pointer text-gray-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 text-xs transition-colors"
              >
                Manage
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
