import React, { useState } from 'react';
import { Layers, Puzzle, Search, Check, Gift, Eye, Settings, Terminal, Activity, Info, Sparkles } from 'lucide-react';
import { ScreenId } from '../types';

interface PluginsScreenProps {
  setScreen: (scr: ScreenId) => void;
}

interface PluginItem {
  id: string;
  name: string;
  version: string;
  isEnabled: boolean;
  category: 'Billing' | 'Auth' | 'Database' | 'Communications' | 'Utils';
  provider: string;
  installs: string;
  description: string;
  requiresConfig: boolean;
}

export default function PluginsScreen({ setScreen }: PluginsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'installed' | 'marketplace'>('all');
  const [plugins, setPlugins] = useState<PluginItem[]>([
    {
      id: 'plugin-stripe-checkout',
      name: 'Stripe Subscriptions & Checkout',
      version: 'v4.1.2',
      isEnabled: true,
      category: 'Billing',
      provider: 'Stripe',
      installs: '12,500+',
      description: 'Injects ready-to-use billing session webhooks, dynamic price maps, and customer subscription checkout flows inside app templates.',
      requiresConfig: true
    },
    {
      id: 'plugin-resend-gateway',
      name: 'Resend Transactional Mailer',
      version: 'v1.0.5',
      isEnabled: true,
      category: 'Communications',
      provider: 'Resend',
      installs: '4,200+',
      description: 'Full-stack SMTP & API hook dispatching automated team invites, alert notifications, and verification receipts.',
      requiresConfig: true
    },
    {
      id: 'plugin-clerk-auth',
      name: 'Clerk User Access Identity',
      version: 'v3.8.0',
      isEnabled: false,
      category: 'Auth',
      provider: 'Clerk.com',
      installs: '8,900+',
      description: 'Adds passwordless sign-ins, JWT verification, organization roles management, and multi-factor auth guards.',
      requiresConfig: true
    },
    {
      id: 'plugin-upstash-redis',
      name: 'Upstash Serverless Redis Cache',
      version: 'v2.1.1',
      isEnabled: false,
      category: 'Database',
      provider: 'Upstash',
      installs: '3,100+',
      description: 'In-memory key-value state for rate-limiting protection, global telemetry cache layers, and real-time chat socket rooms.',
      requiresConfig: false
    },
    {
      id: 'plugin-analytics-seo',
      name: 'Global SEO Sitemap Auto-Generator',
      version: 'v1.2.0',
      isEnabled: true,
      category: 'Utils',
      provider: 'Masidy Platform',
      installs: '22,000+',
      description: 'Generates robust compliance files, organic keyword schema tags, and fast client-side router maps dynamically on deploy.',
      requiresConfig: false
    }
  ]);

  const handleToggleEnable = (id: string) => {
    setPlugins(prev => prev.map(p => {
      if (p.id === id) {
        const nextState = !p.isEnabled;
        if (nextState) {
          alert(`🔌 Plugin activated: ${p.name} sandbox integration has been linked!`);
        } else {
          alert(`🔌 Plugin deactivated: Removed ${p.name} from the template build dependencies.`);
        }
        return { ...p, isEnabled: nextState };
      }
      return p;
    }));
  };

  const handleInstallCustomPlugin = () => {
    const pName = prompt("Enter Plugin registry NPM name (e.g., '@masidy/openai-gateway'):");
    if (!pName) return;

    const newPlg: PluginItem = {
      id: `plugin-${Math.random().toString(36).substr(2, 5)}`,
      name: pName,
      version: 'v1.0.0',
      isEnabled: true,
      category: 'Utils',
      provider: 'Community Hub',
      installs: '1',
      description: `User-imported plugin extension resolving workspace scripts and injecting custom library tools.`,
      requiresConfig: false
    };
    setPlugins(prev => [newPlg, ...prev]);
    alert(`🎉 Package '${pName}' successfully added to deployment requirements list!`);
  };

  const filtered = plugins.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.provider.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeCategory === 'all') return matchesSearch;
    if (activeCategory === 'installed') return matchesSearch && p.isEnabled;
    if (activeCategory === 'marketplace') return matchesSearch && !p.isEnabled;
    return matchesSearch;
  });

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 p-6 md:p-8 overflow-y-auto select-none font-sans">
      
      {/* Header section matching schema */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-zinc-100 flex items-center gap-1.5">
            <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Plugins & Marketplace</span>
          </h1>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            Extend your backend capabilities with modular third-party API configurations, payment engines, and database systems.
          </p>
        </div>

        <button
          onClick={handleInstallCustomPlugin}
          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-1 shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          <Puzzle className="w-3.5 h-3.5" />
          <span>Install Registry Plugin</span>
        </button>
      </div>

      {/* Tabs segment */}
      <div className="flex bg-gray-50 dark:bg-zinc-900 border border-gray-250/60 dark:border-zinc-800 rounded-lg p-0.5 text-xs text-gray-500 max-w-sm mb-6">
        <button
          onClick={() => setActiveCategory('all')}
          className={`flex-1 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
            activeCategory === 'all' 
              ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
              : 'hover:text-gray-900 dark:hover:text-zinc-350'
          }`}
        >
          All Extensions
        </button>
        <button
          onClick={() => setActiveCategory('installed')}
          className={`flex-1 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
            activeCategory === 'installed' 
              ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
              : 'hover:text-gray-900 dark:hover:text-zinc-350'
          }`}
        >
          Active ({plugins.filter(p => p.isEnabled).length})
        </button>
        <button
          onClick={() => setActiveCategory('marketplace')}
          className={`flex-1 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
            activeCategory === 'marketplace' 
              ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
              : 'hover:text-gray-900 dark:hover:text-zinc-350'
          }`}
        >
          Explore Inactive
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400 dark:text-zinc-550" />
        <input
          type="text"
          placeholder="Search components or vendors..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-gray-250/60 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 shadow-xs focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
        />
      </div>

      {/* Plugins dashboard lists */}
      <div className="space-y-4 max-w-4xl">
        {filtered.map((plg) => (
          <div 
            key={plg.id}
            className="border border-gray-200 dark:border-zinc-800 rounded-xl p-5 bg-white dark:bg-zinc-900 hover:border-gray-300 dark:hover:border-zinc-700 transition-all flex flex-col md:flex-row gap-4 items-start relative"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 flex items-center justify-center border border-indigo-100/30 dark:border-indigo-900/40 shrink-0">
              <Layers className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" />
            </div>

            <div className="flex-1 space-y-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-gray-950 dark:text-zinc-100">{plg.name}</h3>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                    plg.isEnabled
                      ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border border-indigo-200/25'
                      : 'bg-gray-100 dark:bg-zinc-800 text-gray-500 dark:text-zinc-400 border border-gray-200/20'
                  }`}>
                    {plg.isEnabled ? 'Linked' : 'Not installed'}
                  </span>
                  <span className="text-[10px] bg-gray-50 dark:bg-zinc-800 text-gray-500 dark:text-zinc-400 border border-gray-150/40 px-1.5 py-0.5 rounded font-mono">{plg.category}</span>
                </div>
                <div className="text-[11px] text-gray-400 dark:text-zinc-550 mt-1">
                  Provided by <span className="font-semibold text-gray-600 dark:text-zinc-350">{plg.provider}</span> · {plg.installs} projects active
                </div>
              </div>

              <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed max-w-3xl">
                {plg.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  onClick={() => handleToggleEnable(plg.id)}
                  className={`text-[10.5px] font-semibold px-3 py-1 rounded-md transition-all cursor-pointer ${
                    plg.isEnabled
                      ? 'bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs'
                  }`}
                >
                  {plg.isEnabled ? 'Uninstall Plugin' : 'Install & Link'}
                </button>
                {plg.isEnabled && plg.requiresConfig && (
                  <button
                    onClick={() => alert(`⚙️ Opening Stripe connection settings! Environment variables for API key are loaded in sandbox secrets.`)}
                    className="text-[10.5px] font-medium px-2.5 py-1 text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-md transition-all border border-gray-200 dark:border-zinc-800 cursor-pointer"
                  >
                    Configure Keys
                  </button>
                )}
              </div>
            </div>

            <div className="text-right shrink-0 self-end md:self-start text-[10px] text-gray-450 dark:text-zinc-550 font-mono">
              {plg.version}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
