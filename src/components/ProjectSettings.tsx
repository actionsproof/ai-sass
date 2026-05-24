import React, { useState } from 'react';
import { ScreenId, Project } from '../types';
import { ChevronLeft, Key, Lock, Layers, Copy, Globe, EyeOff, SlidersHorizontal, Search, Loader2 } from 'lucide-react';
import { searchDomainName, purchaseAndRegisterDomain, DomainSearchResult } from '../utils/apiService';

interface ProjectSettingsProps {
  activeProject: Project | null;
  onUpdateProjectName: (newName: string) => void;
  setScreen: (scr: ScreenId) => void;
}

export default function ProjectSettings({
  activeProject,
  onUpdateProjectName,
  setScreen
}: ProjectSettingsProps) {
  
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(activeProject?.name || "Build NovaDesk Platform with Next.js");
  const [isPublished, setIsPublished] = useState(activeProject?.status === 'Live');
  const [selectedSubTab, setSelectedSubTab] = useState<'General' | 'Secrets' | 'Domain'>('General');

  // Unified domain and telemetry registry states connected to backend APIs
  const [domainSearch, setDomainSearch] = useState('');
  const [domainResults, setDomainResults] = useState<DomainSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeProjectDomain, setActiveProjectDomain] = useState<string | null>(activeProject?.domain || null);
  const [isRegistering, setIsRegistering] = useState<string | null>(null);

  const handleDomainSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainSearch.trim()) return;
    setIsSearching(true);
    try {
      const results = await searchDomainName(domainSearch);
      setDomainResults(results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleRegisterDomain = async (domain: string) => {
    if (!activeProject) return;
    setIsRegistering(domain);
    try {
      const success = await purchaseAndRegisterDomain(domain, activeProject.id);
      if (success) {
        setActiveProjectDomain(domain);
        // Update local results states
        setDomainResults(prev => prev.map(r => r.domain === domain ? { ...r, available: false } : r));
        alert(`🎉 Success! Domain "${domain}" has been registered at registry cost and hooked to project SSL gateways!`);
      } else {
        alert("Domain registration failed. Check container credits.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsRegistering(null);
    }
  };

  const saveTitle = () => {
    onUpdateProjectName(tempTitle);
    setIsEditingTitle(false);
  };

  const togglePublish = () => {
    setIsPublished(!isPublished);
    alert(
      isPublished 
        ? "🛑 Live environment domain hosting disabled offline." 
        : "🚀 Congratulations! Your project is now being simulated live at: https://novadesk-sandbox.masidy.dev"
    );
  };

  return (
    <div className="flex-1 flex overflow-hidden bg-white dark:bg-zinc-950 font-sans h-full">
      
      {/* 1. Internal Settings Sidebar Menu */}
      <div className="w-48 bg-gray-50 dark:bg-zinc-900/60 border-r border-gray-200 dark:border-zinc-850 p-2.5 space-y-3 shrink-0 select-none">
        
        <div className="flex items-center gap-1.5 px-2.5 py-2.5 bg-gray-200/50 dark:bg-zinc-800 rounded-lg">
          <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold text-xs flex items-center justify-center uppercase">
            {activeProject ? activeProject.name.slice(0, 2) : 'NV'}
          </div>
          <div className="overflow-hidden">
            <div className="text-[11px] font-bold text-gray-800 dark:text-zinc-200 truncate">{activeProject?.name || "NovaDesk"}</div>
            <div className="text-[9px] text-gray-400 dark:text-zinc-500 font-mono">Project setting</div>
          </div>
        </div>

        <div className="space-y-0.5">
          <div className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase px-2.5 py-1">
            Configurations
          </div>

          <button
            onClick={() => setSelectedSubTab('General')}
            className={`w-full text-left px-2.5 py-1.5 text-xs rounded-lg transition-all cursor-pointer font-medium ${
              selectedSubTab === 'General'
                ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-semibold'
                : 'text-gray-500 hover:bg-gray-200/50 dark:text-zinc-400 dark:hover:bg-zinc-800/60'
            }`}
          >
            General Settings
          </button>

          <button
            onClick={() => setSelectedSubTab('Domain')}
            className={`w-full text-left px-2.5 py-1.5 text-xs rounded-lg transition-all cursor-pointer font-medium ${
              selectedSubTab === 'Domain'
                ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-semibold'
                : 'text-gray-500 hover:bg-gray-200/50 dark:text-zinc-400 dark:hover:bg-zinc-800/60'
            }`}
          >
            Custom Domains
          </button>

          <button
            onClick={() => setSelectedSubTab('Secrets')}
            className={`w-full text-left px-2.5 py-1.5 text-xs rounded-lg transition-all cursor-pointer font-medium ${
              selectedSubTab === 'Secrets'
                ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-semibold'
                : 'text-gray-500 hover:bg-gray-200/50 dark:text-zinc-400 dark:hover:bg-zinc-800/60'
            }`}
          >
            Secrets & API Keys
          </button>
        </div>

        <hr className="border-gray-200 dark:border-zinc-800 my-1" />

        <button
          onClick={() => setScreen('ide')}
          className="w-full flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-lg text-indigo-600 dark:text-indigo-455 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 font-semibold cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Back to editor</span>
        </button>
      </div>

      {/* 2. Main Settings canvas view */}
      <div className="flex-1 p-6 md:p-8 overflow-y-auto max-w-2xl select-none">
        
        {selectedSubTab === 'General' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-zinc-100">General Settings</h1>
              <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Configure project identifiers, duplication registries, and badge preferences.</p>
            </div>

            {/* Editing title input */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 dark:text-zinc-500 tracking-wider block">Project Name</label>
              {isEditingTitle ? (
                <div className="flex bg-gray-50 dark:bg-zinc-900 p-1.5 rounded-lg border border-indigo-500 items-center gap-2 max-w-md">
                  <input
                    type="text"
                    value={tempTitle}
                    onChange={(e) => setTempTitle(e.target.value)}
                    className="flex-1 bg-transparent text-xs text-gray-800 dark:text-zinc-200 outline-none px-2 font-medium"
                  />
                  <button onClick={saveTitle} className="px-3 py-1 bg-indigo-600 text-white rounded font-bold text-[10.5px] cursor-pointer hover:bg-indigo-500 transition-colors">
                    Save
                  </button>
                </div>
              ) : (
                <div 
                  onClick={() => setIsEditingTitle(true)}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 cursor-pointer max-w-md hover:border-indigo-300 dark:hover:border-zinc-700 hover:bg-white dark:hover:bg-zinc-950/40 transition-all font-sans text-xs text-gray-800 dark:text-zinc-200"
                >
                  <span className="font-medium truncate pr-4">{activeProject?.name || "NovaDesk Project"}</span>
                  <span className="text-[11px] text-gray-400 hover:text-indigo-500 transition-colors">✎ Edit Name</span>
                </div>
              )}
            </div>

            {/* Domain Launch block */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 dark:text-zinc-500 tracking-wider block">Publish & Access</label>
              <div className="border border-gray-200 dark:border-zinc-800 rounded-xl p-4 bg-gray-50 dark:bg-zinc-900 max-w-md space-y-3">
                <div className="text-xs font-bold text-gray-900 dark:text-zinc-200 flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-indigo-500 animate-pulse" />
                  <span>Interactive Domain Deployment</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed font-sans">
                  Deploy this sandbox platform instance directly online to enable general external access previews.
                </p>
                <div className="flex items-center justify-between border-t border-gray-200/60 dark:border-zinc-800/80 pt-3">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${isPublished ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    <span className={`text-xs font-semibold ${isPublished ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-rose-500'}`}>
                      {isPublished ? 'Live on dev-port' : 'Not Published'}
                    </span>
                  </div>
                  <button
                    onClick={togglePublish}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      isPublished 
                        ? 'bg-rose-600 hover:bg-rose-500 text-white' 
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm'
                    }`}
                  >
                    {isPublished ? 'Unpublish' : 'Deploy Live'}
                  </button>
                </div>
              </div>
            </div>

            {/* Duplication block */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 dark:text-zinc-500 tracking-wider block">Project Actions</label>
              <div className="border border-gray-150 dark:border-zinc-800 rounded-xl p-4 bg-white dark:bg-zinc-900/40 max-w-md text-left space-y-2">
                <div className="text-xs font-bold text-gray-900 dark:text-zinc-200 flex items-center gap-1.5">
                  <Copy className="w-3.5 h-3.5 text-gray-400" />
                  <span>Duplicate Project Draft</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed font-sans">
                  Create an independent clone of this project from the latest code checkpoint configuration.
                </p>
                <button
                  type="button"
                  onClick={() => alert("🎉 Sandbox duplicated! Fresh template instantiated.")}
                  className="px-3.5 py-1.5 rounded-lg border border-gray-250 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-semibold text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  Create copy
                </button>
              </div>
            </div>

            {/* Masidy badge mask limits */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 dark:text-zinc-500 tracking-wider block">Advanced Preferences</label>
              <div className="border border-gray-150 dark:border-zinc-800 rounded-xl p-4 bg-white dark:bg-zinc-900/40 max-w-md flex justify-between items-start gap-3">
                <div>
                  <div className="text-xs font-bold text-gray-900 dark:text-zinc-200 flex items-center gap-1.5">
                    <EyeOff className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Hide Masidy brand badge</span>
                  </div>
                  <p className="text-[11px] text-gray-400 dark:text-zinc-455 mt-1 leading-relaxed max-w-[280px]">
                    Optionally mask the "Rendered with Masidy AI" watermark in your published site footer overlays.
                  </p>
                  <span className="text-[10px] text-indigo-500 font-semibold cursor-pointer hover:underline mt-2 inline-block">
                    Upgrade to Premium to Unlock →
                  </span>
                </div>
                <div className="w-9 h-5 bg-gray-200 dark:bg-zinc-850 rounded-full cursor-not-allowed opacity-40 shrink-0 relative">
                  <div className="absolute w-3.5 h-3.5 rounded-full bg-white top-0.75 left-1 shadow-xs" />
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedSubTab === 'Domain' && (
          <div className="space-y-5">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-zinc-100 flex items-center gap-1.5">
                <Globe className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span>Custom Domains Registry</span>
              </h1>
              <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">
                Search, buy, and connect premium domains at-registry costs with native Masidy DNS and SSL support.
              </p>
            </div>

            {/* Currently registered domain */}
            <div className="border border-gray-200 dark:border-zinc-800 rounded-xl p-4 bg-gray-50 dark:bg-zinc-900 max-w-md">
              <label className="text-[9.5px] uppercase font-bold text-gray-400 dark:text-zinc-550 block mb-1">
                Active Linked Domain
              </label>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-mono font-bold text-gray-800 dark:text-zinc-200">
                    {activeProjectDomain || activeProject?.domain || "None linked"}
                  </span>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    {activeProjectDomain || activeProject?.domain 
                      ? "✓ SSL secured by Cloudflare/Masidy Edge Network"
                      : "Draft project. Runs under randomized trial subdomains."}
                  </p>
                </div>
                {(activeProjectDomain || activeProject?.domain) && (
                  <span className="px-2 py-0.5 rounded text-[9.5px] bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold uppercase tracking-wider">
                    Linked
                  </span>
                )}
              </div>
            </div>

            {/* Live Search Form */}
            <form onSubmit={handleDomainSearch} className="max-w-md">
              <label className="text-[9.5px] uppercase font-bold text-gray-400 dark:text-zinc-550 block mb-1.5">
                Find a New Domain
              </label>
              <div className="flex gap-2">
                <div className="flex-1 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg px-2.5 py-1.5 items-center flex gap-1.5 focus-within:ring-2 focus-within:ring-indigo-100 dark:focus-within:ring-indigo-950/40 focus-within:border-indigo-500">
                  <Search className="w-4 h-4 text-gray-400 shrink-0" />
                  <input
                    type="text"
                    placeholder="my-cool-saas"
                    value={domainSearch}
                    onChange={(e) => setDomainSearch(e.target.value)}
                    className="w-full bg-transparent text-xs text-gray-800 dark:text-zinc-200 outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSearching}
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-200 dark:disabled:bg-zinc-800 text-white rounded-lg font-bold text-xs cursor-pointer transition-all flex items-center gap-1 shrink-0"
                >
                  {isSearching ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Search"}
                </button>
              </div>
              <p className="text-[10px] text-gray-400 mt-1 italic">
                *Masidy resells registry prices at-cost with no premium pricing markups.
              </p>
            </form>

            {/* Results Output */}
            {domainResults.length > 0 && (
              <div className="space-y-2 max-w-md">
                <label className="text-[9.5px] uppercase font-bold text-gray-400 dark:text-zinc-550 block">
                  Registry Availability Results
                </label>
                <div className="border border-gray-150 dark:border-zinc-850 rounded-lg overflow-hidden divide-y divide-gray-100 dark:divide-zinc-800 bg-white dark:bg-zinc-900/40">
                  {domainResults.map((item) => (
                    <div key={item.domain} className="p-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-zinc-900/30 transition-colors">
                      <div>
                        <span className="text-xs font-mono font-semibold text-gray-800 dark:text-zinc-200 block">
                          {item.domain}
                        </span>
                        <span className="text-[10px] text-indigo-500 font-bold block mt-0.5">
                          {item.price}
                        </span>
                      </div>

                      <div>
                        {item.available ? (
                          <button
                            type="button"
                            onClick={() => handleRegisterDomain(item.domain)}
                            disabled={isRegistering !== null}
                            className="px-2.5 py-1 text-[10.5px] bg-indigo-600 font-bold text-white rounded hover:bg-indigo-500 transition-colors cursor-pointer flex items-center gap-1"
                          >
                            {isRegistering === item.domain ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              "Register"
                            )}
                          </button>
                        ) : (
                          <span className="text-[10.5px] font-bold text-gray-400 block p-1 bg-gray-100 dark:bg-zinc-805 rounded uppercase">
                            Taken
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="p-3 border border-indigo-100/60 dark:border-indigo-950/30 rounded-lg bg-indigo-50/20 dark:bg-indigo-950/10 text-[11px] text-indigo-900/80 dark:text-indigo-300 leading-normal max-w-md">
              <span className="font-bold">Manual connection:</span> Point custom DNS domain records externally using <code>A @ 76.76.21.21</code> or map <code>CNAME custom @ proxy.masidy.com</code>.
            </div>
          </div>
        )}

        {selectedSubTab === 'Secrets' && (
          <div className="space-y-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-zinc-100 flex items-center gap-1.5">
                <Key className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span>Secrets & environment variables</span>
              </h1>
              <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Store secure platform API tokens, payment signatures, or database credentials safely.</p>
            </div>
            
            <div className="space-y-2 border border-gray-150 dark:border-zinc-800 rounded-lg p-3 max-w-md bg-gray-50/50 dark:bg-zinc-900/50 text-xs">
              <div className="flex justify-between font-mono">
                <span className="font-semibold text-gray-800 dark:text-zinc-300">MASIDY_PAYMENTS_SECRET</span>
                <span className="text-gray-400 text-[10px]">•••••••••_8f3c</span>
              </div>
              <div className="flex justify-between font-mono pt-1.5 border-t border-gray-150 dark:border-zinc-800">
                <span className="font-semibold text-gray-800 dark:text-zinc-300">MASIDY_DATABASE_TOKEN</span>
                <span className="text-gray-400 text-[10px]">•••••••••_90a1</span>
              </div>
            </div>

            <button 
              type="button" 
              onClick={() => alert("Secret parameters locked safely into encryption keys. Accessible only on secure agent process contexts.")}
              className="px-3.5 py-1.5 rounded-lg border border-gray-250 dark:border-zinc-800 text-xs font-semibold text-gray-700 dark:text-zinc-300 hover:bg-gray-100 cursor-pointer"
            >
              Refresh keys
            </button>
          </div>
        )}

      </div>

    </div>
  );
}
