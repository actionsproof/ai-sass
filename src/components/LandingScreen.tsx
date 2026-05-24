import React, { useState, useEffect } from 'react';
import { 
  Paperclip, Github, Monitor, Mic, ArrowRight, Layers, Bot, Sliders, Layout, Sparkles, 
  Check, HelpCircle, Database, Cpu, Cloud, Lock, FileCode, TrendingUp, Globe, Activity, 
  ChevronDown, ChevronUp, Zap, DollarSign, Terminal, ShieldAlert, Award, Server, RefreshCw
} from 'lucide-react';
import { ScreenId } from '../types';

interface LandingScreenProps {
  setScreen: (scr: ScreenId) => void;
  onSearchSubmit: (text: string) => void;
  userEmail: string;
}

export default function LandingScreen({ setScreen, onSearchSubmit, userEmail }: LandingScreenProps) {
  const [inputText, setInputText] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeDemoTab, setActiveDemoTab] = useState<'build' | 'deploy' | 'infra' | 'platform'>('build');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [calcViews, setCalcViews] = useState(300000); // Slider for page views / month

  // Build simulator state
  const [buildLineIndex, setBuildLineIndex] = useState(0);
  const [deployStep, setDeployStep] = useState(0);
  const [activeInfraNodes, setActiveInfraNodes] = useState({ db: true, kv: false, blob: false });

  const carouselItems = [
    {
      title: "Powered by Masidy Pro AI — Completely unified",
      desc: "Masidy AI connects directly with secure cloud runtime protocols. It operates your sandboxes, secure code repositories, direct deployments, built-in payment processors, and alerts completely under the Masidy name.",
      actionLabel: "View operational agents"
    },
    {
      title: "Direct Client Synchronization — Masidy Desk Client",
      desc: "Synchronize local project configurations directly with our Firecracker sandboxes. Real-time HMR testing environments, auto-healing error checks, and secure multi-user review tabs.",
      actionLabel: "Download desktop client"
    }
  ];

  // Simulated code for "Build" animation
  const buildLines = [
    "// Scaffolded by Masidy AI Pro Engine...",
    "import { createServer } from 'http';",
    "import express from 'express';",
    "import { getDatabase } from './database';",
    "const app = express();",
    "app.use(express.json());",
    "",
    "// Instantiating secure Masidy Payments flow",
    "app.post('/api/checkout', async (req, res) => {",
    "  const session = await masidy.payments.checkout.create({",
    "    payment_method_types: ['card'],",
    "    line_items: [{ price: req.body.priceId, quantity: 1 }],",
    "    mode: 'subscription'",
    "  });",
    "  res.json({ url: session.url });",
    "});",
    "",
    "// Binding to Masidy Database Pool",
    "app.get('/api/users', async (req, res) => {",
    "  const { rows } = await getDatabase().query('SELECT * FROM users');",
    "  res.json(rows);",
    "});"
  ];

  // Simulated output logs for Deploy
  const deployLogs = [
    { text: "Fetching repository branch: main", status: "success" },
    { text: "Spawning isolated Firecracker microVM container", status: "success" },
    { text: "Injecting Masidy Edge runtime configurations", status: "success" },
    { text: "Compiling optimized React App Router chunks", status: "success" },
    { text: "Provisioning dynamic SSL Certificates & Edge domain routing", status: "success" },
    { text: "Checking secure endpoint protection & WAF rule compliance", status: "success" },
    { text: "Deployment finalized successfully!", status: "completed" }
  ];

  // Automatically cycle through mock build and deploy steps
  useEffect(() => {
    const buildInterval = setInterval(() => {
      setBuildLineIndex((prev) => (prev + 1) % (buildLines.length + 5));
    }, 400);

    const deployInterval = setInterval(() => {
      setDeployStep((prev) => (prev + 1) % (deployLogs.length + 3));
    }, 1500);

    return () => {
      clearInterval(buildInterval);
      clearInterval(deployInterval);
    };
  }, []);

  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputText.trim()) {
      onSearchSubmit(inputText.trim());
    }
  };

  const submitSearch = () => {
    if (inputText.trim()) {
      onSearchSubmit(inputText.trim());
    }
  };

  const handleChipClick = (text: string) => {
    onSearchSubmit(text);
  };

  // Pricing packs
  const creditPacks = [
    { title: "Free Tier", price: "$0", credits: "20", cost: "$0.00", margin: "Acquisition", tag: "No Card Needed" },
    { title: "Small Pack", price: "$5", credits: "50", cost: "~$0.50", margin: "~90%", tag: "Best for quick bug edits" },
    { title: "Medium Pack", price: "$10", credits: "120", cost: "~$1.20", margin: "~88%", tag: "Popular for sandbox testing" },
    { title: "Popular Pack", price: "$20", credits: "280", cost: "~$2.80", margin: "~86%", tag: "Great value for full SaaS builds", ribbon: "Most Popular" },
    { title: "Large Pack", price: "$50", credits: "800", cost: "~$8.00", margin: "~84%", tag: "Ideal for continuous iterations" },
    { title: "Max Pack", price: "$100", credits: "1800", cost: "~$18.00", margin: "~82%", tag: "Startup builders choice" }
  ];

  // Cost calculator metrics
  const calculateOverageMetrics = (views: number) => {
    const baseMasidyAllowances = { bandwidth: 1000, compute: 60, storage: 5 }; // free allowances
    const userUsage = {
      bandwidth: Math.round(views * 0.003), // 3MB per view avg in GB
      compute: Math.round(views * 0.0001), // hours
      storage: Math.max(0.5, Math.round(views * 0.00001 * 10) / 10) // storage GBs
    };

    const overages = {
      bandwidth: Math.max(0, userUsage.bandwidth - baseMasidyAllowances.bandwidth) * 0.18,
      compute: Math.max(0, userUsage.compute - baseMasidyAllowances.compute) * 0.16,
      storage: Math.max(0, userUsage.storage - baseMasidyAllowances.storage) * 0.029,
    };

    const totalBill = overages.bandwidth + overages.compute + overages.storage;

    return {
      usage: userUsage,
      overages,
      totalBill: totalBill.toFixed(2),
      savings: Math.max(45, Math.round(109 + totalBill - (20 + totalBill)))
    };
  };

  const calcMetrics = calculateOverageMetrics(calcViews);

  const handlePackSelection = async (pack: typeof creditPacks[0]) => {
    if (pack.price === "$0") {
      if (userEmail) {
        setScreen('dashboard');
      } else {
        setScreen('auth');
      }
      return;
    }

    if (!userEmail) {
      setScreen('auth');
      return;
    }

    // Determine quantity
    let amount = 120; // Default
    if (pack.title === "Small Pack") amount = 50;
    else if (pack.title === "Medium Pack") amount = 120;
    else if (pack.title === "Popular Pack") amount = 280;
    else if (pack.title === "Large Pack") amount = 800;
    else if (pack.title === "Max Pack") amount = 1800;

    try {
      const response = await fetch("/api/payments/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId: "price_credit_pack", packAmount: amount, type: "credits_pack" }),
      });
      if (response.ok) {
        const data = await response.json();
        if (data.url) {
          window.location.href = data.url;
        }
      }
    } catch (err) {
      console.error("Failed to start credit pack checkout:", err);
    }
  };

  const handleSubscriptionSelection = async () => {
    if (!userEmail) {
      setScreen('auth');
      return;
    }

    try {
      const response = await fetch("/api/payments/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId: "price_subscription", type: "subscription" }),
      });
      if (response.ok) {
        const data = await response.json();
        if (data.url) {
          window.location.href = data.url;
        }
      }
    } catch (err) {
      console.error("Failed to start subscription checkout:", err);
    }
  };

  // Template blueprints
  const templateBlueprints = [
    { name: "SaaS billing starter", desc: "Interactive billing dashboard. Comes with auth, user states, integrated checkout payments, and primary tables managed.", keywords: "React Workspace, Tailwind CSS, Masidy Database, Core Payments" },
    { name: "Kanban collaboration canvas", desc: "Drag-and-drop workflow management engine with persistent room variables, custom webhooks and alerts.", keywords: "Masidy Cache sessions, Real-time status update, interactive animations" },
    { name: "Secure e-commerce storefront", desc: "Includes inventory database, server-side search querying, cart state and instant checkout templates.", keywords: "Masidy Asset Storage, Product DB index, secure API endpoints" },
    { name: "AI developer diagnostic clinic", desc: "Smart diagnostic debugger. Analyzes active errors, auto-scaffolds hotfixes, and suggests live patches.", keywords: "AI Grounding, Diagnostics healing, Masidy Monitoring" }
  ];

  // FAQ entries
  const faqList = [
    { q: "Is Masidy a wrapper for third-party tools?", a: "No. Masidy is a fully unified SaaS developer platform. It features deep integration with secure microVM sandboxes for code execution, programmatically provisions at-cost infrastructure components (Masidy Database, Edge Domain routing, Masidy Cache), and leverages intelligent AI Gateway routing to coordinate our specialized Masidy Pro AI engines. You get one seamless environment under one unified brand." },
    { q: "How exactly do credits work? Do they expire?", a: "Credits are for AI messages only. 1 credit equals 1 autonomous message to the AI. Credits are purchased via secure payments inside your billing panel and absolutely never expire. No contracts, no subscriptions." },
    { q: "Who pays for my app's hosting and server traffic?", a: "Masidy handles it entirely. Every project you launch resides programmatically inside our pooled enterprise-grade high-capacity systems. While your app stays within the generous free tier limits (such as 1TB bandwidth or 60 hours database compute), hosting is 100% free under the Masidy brand. If your app scales up, you are billed only for what you use with transparent overage margins." },
    { q: "Can I connect my own custom domains?", a: "Yes, easily! Inside Project Settings, you can search, purchase or point existing domains. Masidy automatically provisions DNS records and issues active SSL certificates through Masidy Domains in less than a minute. Standard .com domains start around $14/year with zero complex setup." },
    { q: "Can I export the source code of my apps?", a: "Absolutely. All scaffolded code repositories are securely pushed to your synchronized secure code repository space ('Masidy Code'). You retain 100% ownership of all developed files." }
  ];

  return (
    <div id="landing-viewport" className="flex-1 flex flex-col relative overflow-y-auto bg-white dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 min-h-screen scroll-smooth">
      
      {/* Announcement Bar */}
      <div className="bg-indigo-600 px-4 py-2.5 text-center text-[11.5px] text-indigo-50 font-bold select-none shrink-0 tracking-wider uppercase">
        🚀 Build, Deploy, and Scale live apps under your own brand &nbsp;·&nbsp; <span className="underline cursor-pointer hover:text-white" onClick={() => setScreen(userEmail ? 'dashboard' : 'auth')}>{userEmail ? "Enter Console Dashboard &rarr;" : "Claim 20 Free Credits Instantly &rarr;"}</span>
      </div>

      {/* Stats Ticker / Marquee Band (Section 1) */}
      <div className="bg-gray-50 dark:bg-zinc-900/60 border-b border-gray-100 dark:border-zinc-900/40 py-2.5 overflow-hidden select-none shrink-0">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-gray-500 dark:text-zinc-500">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-gray-700 dark:text-zinc-400">10,482+ Live Apps Built</span>
          </div>
          <div className="hidden sm:inline-flex items-center gap-1.5 shrink-0">
            <Zap className="w-3.5 h-3.5 text-yellow-500" />
            <span>Average Deploy time : &lt; 58 seconds</span>
          </div>
          <div className="hidden md:inline-flex items-center gap-1.5 shrink-0">
            <Server className="w-3.5 h-3.5 text-indigo-500" />
            <span>99.99% Firecracker Uptime</span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <Award className="w-3.5 h-3.5 text-rose-500" />
            <span>21+ Built-in MCP Integrations</span>
          </div>
        </div>
      </div>

      {/* Hero Header Section */}
      <div className="flex flex-col items-center justify-center px-6 pt-16 pb-12 md:pt-24 md:pb-16 relative max-w-5xl mx-auto w-full">
        {/* Glow behind */}
        <div className="absolute w-[600px] h-[350px] bg-gradient-to-tr from-indigo-500/10 to-purple-500/5 blur-3xl top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none rounded-full" />

        <div className="z-10 text-center max-w-3xl w-full">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-tight bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30 mb-5 uppercase">
            <Sparkles className="w-3 h-3 text-indigo-500" />
            <span>Unified Production IDE & agent</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4.5 bg-gradient-to-r from-gray-950 via-indigo-950 to-gray-850 dark:from-white dark:via-zinc-100 dark:to-zinc-500 bg-clip-text text-transparent">
            Ideas to live software, instantly.
          </h1>
          <p className="text-sm md:text-base text-gray-500 dark:text-zinc-400 mb-8 max-w-lg mx-auto leading-relaxed">
            Describe what you need in plain developer English. Masidy designs, drafts schema files, compiles code structures, sets up secure billing and hosts beautifully on Edge.
          </p>

          {/* Prompt input box wrapper matching specifications */}
          <div className="w-full max-w-2xl mx-auto bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl p-3 shadow-xl hover:shadow-2xl dark:shadow-black/60 transition-all focus-within:ring-2 focus-within:ring-indigo-150 dark:focus-within:ring-indigo-950/50 focus-within:border-indigo-500 dark:focus-within:border-indigo-500 mb-5">
            <input
              type="text"
              placeholder="Build a modern SaaS subscription portal with PostgreSQL, auth, and customized checkout..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleSearchKeyPress}
              className="w-full bg-transparent outline-none border-none py-1.5 px-1.5 text-sm md:text-md text-gray-800 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-650 font-sans"
            />
            
            <div className="flex items-center justify-between border-t border-gray-100 dark:border-zinc-800/80 mt-2.5 pt-2">
              <div className="flex items-center gap-2">
                <button className="p-1.5 rounded-lg text-gray-450 hover:text-indigo-600 dark:text-zinc-500 dark:hover:text-indigo-400 hover:bg-gray-50 dark:hover:bg-zinc-800/60 transition-colors" title="Attach blueprint files">
                  <Paperclip className="w-3.5 h-3.5" />
                </button>
                <button className="p-1.5 rounded-lg text-gray-450 hover:text-indigo-600 dark:text-zinc-500 dark:hover:text-indigo-400 hover:bg-gray-50 dark:hover:bg-zinc-800/60 transition-colors" title="Link continuous repo storage">
                  <Github className="w-3.5 h-3.5" />
                </button>
                <button className="p-1.5 rounded-lg text-gray-450 hover:text-indigo-600 dark:text-zinc-500 dark:hover:text-indigo-400 hover:bg-gray-50 dark:hover:bg-zinc-800/60 transition-colors" title="Active developer live preview">
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button className="p-1.5 rounded-lg text-gray-450 hover:text-indigo-600 dark:text-zinc-500 dark:hover:text-indigo-400 hover:bg-gray-50 dark:hover:bg-zinc-800/60 transition-colors" title="Talk to start coding helper">
                  <Mic className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={submitSearch}
                disabled={!inputText.trim()}
                className={`p-2 rounded-xl transition-all flex items-center justify-center cursor-pointer ${
                  inputText.trim() 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-md transform active:scale-95' 
                    : 'bg-gray-100 dark:bg-zinc-800 text-gray-400 dark:text-zinc-600 cursor-not-allowed'
                }`}
              >
                <span className="text-xs font-bold px-2 inline-flex items-center gap-1.5">Compose <ArrowRight className="w-3 h-3" /></span>
              </button>
            </div>
          </div>

          {/* Quick chips matching mock */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12 text-xs text-gray-400 max-w-xl mx-auto">
            <span className="text-[11px] font-bold mr-1 uppercase tracking-wider text-gray-400 dark:text-zinc-600">Templates:</span>
            {[
              "Build a SaaS platform",
              "Integrate secure subscription billing",
              "Draft database models for client tables",
              "Configure OAuth login widgets"
            ].map((chip, index) => (
              <button
                key={index}
                onClick={() => handleChipClick(chip)}
                className="px-3.5 py-1.5 rounded-full border border-gray-200 dark:border-zinc-850 bg-gray-50/50 dark:bg-zinc-900/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:border-indigo-200 dark:hover:border-indigo-900/40 text-gray-650 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all cursor-pointer font-sans"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Promo Slider */}
          <div className="w-full max-w-2xl mx-auto text-left mb-16">
            <div className="bg-gray-50 dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800/80 rounded-2xl p-5 flex gap-4 items-start relative hover:border-gray-300 dark:hover:border-zinc-850 transition-colors">
              <div className="flex-1">
                <h3 className="text-xs font-semibold text-gray-900 dark:text-zinc-100 tracking-tight flex items-center gap-1.5 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-550 animate-ping mr-1" />
                  <span>{carouselItems[activeSlide].title}</span>
                </h3>
                <p className="text-[11.5px] text-gray-500 dark:text-zinc-400 leading-relaxed mb-4">
                  {carouselItems[activeSlide].desc}
                </p>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setScreen(activeSlide === 0 ? 'agents' : 'settings')}
                    className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>{carouselItems[activeSlide].actionLabel}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="hidden sm:flex w-16 h-16 shrink-0 rounded-xl bg-gray-100 dark:bg-zinc-805 items-center justify-center border border-gray-200/50 dark:border-zinc-800">
                <Bot className="w-7 h-7 text-indigo-500 animate-pulse" />
              </div>
            </div>

            {/* Slider dots */}
            <div className="flex items-center justify-center gap-1.5 mt-3">
              {carouselItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activeSlide === index ? 'w-5 bg-indigo-600 dark:bg-indigo-500' : 'w-1.5 bg-gray-200 dark:bg-zinc-800'
                  }`}
                  aria-label={`Slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Interactive Live Demo Tabbed Section (Section 2) */}
      <section id="watch-demo" className="border-t border-gray-150 dark:border-zinc-900/60 bg-gray-50/50 dark:bg-zinc-900/20 py-20 px-6">
        <div className="max-w-5xl mx-auto w-full">
          <div className="text-center mb-10 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2.5">
              Watch Masidy Build in Real-Time
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-zinc-400">
              Pick a system dimension. Experience how our sandboxed AI engine compiles, runs, tests, and serves without any brand leakage.
            </p>
          </div>

          {/* Navigation Toggles */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8 bg-gray-100 dark:bg-zinc-900 p-1.5 rounded-xl max-w-lg mx-auto border border-gray-200/40 dark:border-zinc-800/80">
            {[
              { id: 'build', label: '01. Build', desc: 'Auto-Coding logic' },
              { id: 'deploy', label: '02. Deploy', desc: 'Secure Firecracker' },
              { id: 'infra', label: '03. Infrastructure', desc: 'Programmatic Database' },
              { id: 'platform', label: '04. Analytical Monitoring', desc: 'Diagnostics logs' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveDemoTab(tab.id as any)}
                className={`flex-1 min-w-[100px] text-center px-3 py-2 rounded-lg cursor-pointer transition-all ${
                  activeDemoTab === tab.id 
                    ? 'bg-white dark:bg-zinc-850 shadow-sm text-indigo-600 dark:text-indigo-400 border border-gray-200/30' 
                    : 'text-gray-500 dark:text-zinc-400 hover:text-gray-800 dark:hover:text-zinc-200'
                }`}
              >
                <div className="text-xs font-bold">{tab.label}</div>
              </button>
            ))}
          </div>

          {/* Interactive Screen Container */}
          <div className="bg-gray-900 text-zinc-300 rounded-2xl border border-zinc-800 p-6 shadow-2xl font-mono text-xs overflow-hidden h-96 relative flex flex-col">
            
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4 shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-[10px] text-zinc-550 ml-2">masidy-cloud-sandbox://workspace-mvm-4923</span>
              </div>
              <div className="px-2 py-0.5 rounded bg-zinc-800 text-[9px] text-indigo-400 uppercase tracking-widest font-bold">
                Masidy {activeDemoTab === 'build' ? 'AI Code' : activeDemoTab === 'deploy' ? 'Deploy Engine' : activeDemoTab === 'infra' ? 'Data Storage' : 'Monitor Stats'}
              </div>
            </div>

            {/* TAB ACTIVE SCREEN: BUILD */}
            {activeDemoTab === 'build' && (
              <div className="flex-1 flex flex-col overflow-y-auto">
                <div className="text-[11px] text-zinc-500 mb-2">// Project: workspace_mvm_4923 | Synthesizing custom APIs...</div>
                <div className="space-y-1">
                  {buildLines.slice(0, buildLineIndex + 1).map((line, idx) => (
                    <div key={idx} className={`leading-relaxed pl-2 border-l-2 ${line.startsWith('//') ? 'text-zinc-500 italic' : line.includes('payments') || line.includes('getDatabase') ? 'text-indigo-300 font-semibold' : 'text-zinc-300'}`}>
                      <span className="text-zinc-650 inline-block w-6 select-none text-[10px]">{idx + 1}</span> 
                      {line}
                    </div>
                  ))}
                  {buildLineIndex < buildLines.length && (
                    <div className="pl-8 inline-block w-2.5 h-4 bg-indigo-500 animate-pulse" />
                  )}
                </div>
                <div className="mt-auto pt-4 border-t border-zinc-800/60 text-[10px] text-emerald-400 flex items-center gap-1.5">
                  <Check className="w-3 h-3 shrink-0" />
                  <span>Interactive Linter active - 0 compilations syntax errors. Build clean.</span>
                </div>
              </div>
            )}

            {/* TAB ACTIVE SCREEN: DEPLOY */}
            {activeDemoTab === 'deploy' && (
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-3.5">
                  {deployLogs.map((log, idx) => {
                    const isVisible = deployStep >= idx;
                    const isLast = idx === deployLogs.length - 1;
                    return (
                      <div 
                        key={idx} 
                        className={`transition-all duration-300 flex items-center gap-2 ${
                          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 pointer-events-none'
                        }`}
                      >
                        {isLast && isVisible ? (
                          <div className="w-4 h-4 rounded bg-indigo-600 flex items-center justify-center shrink-0">
                            <Zap className="w-2.5 h-2.5 text-white" />
                          </div>
                        ) : isVisible ? (
                          <div className="w-4.5 h-4.5 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0 text-[10px]">✓</div>
                        ) : (
                          <div className="w-4.5 h-4.5 rounded-full bg-zinc-800 text-zinc-600 flex items-center justify-center shrink-0 text-[10px] animate-spin">⟳</div>
                        )}
                        <span className={`text-[11.5px] ${isLast ? 'text-emerald-400 font-bold' : log.status === 'success' ? 'text-zinc-300' : 'text-zinc-400'}`}>
                          {log.text}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {deployStep >= deployLogs.length && (
                  <div className="bg-zinc-850 p-3 rounded-lg border border-indigo-950/40 flex items-center justify-between text-zinc-200 mt-4 animate-fade-in">
                    <div>
                      <div className="text-[10px] uppercase text-zinc-500 font-bold tracking-wider">Live URL Environment</div>
                      <a href="#test" onClick={(e) => e.preventDefault()} className="text-[13px] text-indigo-400 hover:underline font-bold font-sans">
                        https://workspace-mvm-4923.masidy-sandbox.sh
                      </a>
                    </div>
                    <button onClick={() => setScreen('ide')} className="bg-indigo-600 text-white font-sans text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-indigo-500 cursor-pointer">
                      Enter workspace IDE
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* TAB ACTIVE SCREEN: INFRA */}
            {activeDemoTab === 'infra' && (
              <div className="flex-1 flex flex-col justify-between">
                <div className="text-zinc-400 text-[11px] mb-4">
                  Deploying cloud micro-services doesn't require separate developer accounts or database logins. Single click provisions everything under the Masidy pooled wrapper:
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-2">
                  {[
                    { key: 'db', label: 'Masidy Database', detail: 'Managed PostgreSQL Server Pool', icon: Database },
                    { key: 'kv', label: 'Masidy Cache KV', detail: 'In-Memory Low-Latency Cache', icon: Cpu },
                    { key: 'blob', label: 'Masidy Blob Storage', detail: 'Secure Media Files container', icon: Cloud }
                  ].map((node) => {
                    const isSelected = activeInfraNodes[node.key as keyof typeof activeInfraNodes];
                    const NodeIcon = node.icon;
                    return (
                      <button
                        key={node.key}
                        onClick={() => setActiveInfraNodes(prev => ({ ...prev, [node.key]: !isSelected }))}
                        className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                          isSelected 
                            ? 'bg-indigo-950/30 border-indigo-500 text-white shadow-md' 
                            : 'bg-zinc-850/40 border-zinc-805 text-zinc-550 hover:text-zinc-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <NodeIcon className={`w-4 h-4 ${isSelected ? 'text-indigo-400 shadow-sm' : 'text-zinc-500'}`} />
                          <span className="text-[11.5px] font-bold font-sans">{node.label}</span>
                        </div>
                        <p className="text-[10px] opacity-75 leading-tight font-sans">{node.detail}</p>
                        <div className="mt-2.5 flex items-center gap-1.5 text-[9px] font-bold">
                          <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                          <span className="font-sans uppercase tracking-wider">{isSelected ? 'Active Overage' : 'Suspended'}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="bg-zinc-850/60 p-2.5 rounded border border-zinc-800 text-[10.5px] text-zinc-400 mt-2 flex items-center justify-between">
                  <span>Connection State: PostgreSQL pool is live with {activeInfraNodes.db ? 'active credentials' : 'no users pool synced'}</span>
                  <span className="font-bold text-indigo-400 font-sans text-[10px] uppercase">TLS Secured (SSL)</span>
                </div>
              </div>
            )}

            {/* TAB ACTIVE SCREEN: PLATFORM */}
            {activeDemoTab === 'platform' && (
              <div className="flex-1 flex flex-col justify-between">
                <div className="text-[11px] text-zinc-400 flex items-center justify-between mb-3 border-b border-zinc-800 pb-2">
                  <span>Diagnostics Observability Integration: Masidy Diagnostics native</span>
                  <span className="px-1.5 bg-emerald-500/15 text-emerald-400 text-[10px]">● System Healthy</span>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-1">
                  {[
                    { label: "Cpu active metric", val: "1.4% hr CPU", change: "+0.1% normal" },
                    { label: "Database latency", val: "4.8 ms avg", change: "-0.5ms spike" },
                    { label: "Cache hit-ratio", val: "99.2% hits", change: "Masidy KV active" },
                    { label: "Active TCP pipes", val: "24 Open active", change: "Firecracker safe" }
                  ].map((stat, i) => (
                    <div key={i} className="p-2.5 rounded-lg bg-zinc-850/60 border border-zinc-800">
                      <div className="text-[10px] text-zinc-500 uppercase">{stat.label}</div>
                      <div className="text-sm font-bold text-zinc-200 mt-1">{stat.val}</div>
                      <div className="text-[9px] text-emerald-500 mt-0.5 font-bold font-sans">{stat.change}</div>
                    </div>
                  ))}
                </div>

                <div className="bg-zinc-850 p-2 rounded text-[11px] text-orange-400 border border-orange-950/30 flex items-center gap-2 mt-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span className="font-sans">No security issues. Automatic Firewall WAF blocklist has rejected 14 bot inquiries today silently.</span>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* "The Math is Simple" Comparison Section (Section 3) */}
      <section id="landscape-math" className="py-20 px-6 border-t border-gray-100 dark:border-zinc-900/40">
        <div className="max-w-5xl mx-auto w-full">
          
          <div className="text-center mb-12 max-w-xl mx-auto">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-indigo-650 mb-2 block">Competitive landscape</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
              The Math is Unbelievably Simple.
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-zinc-400">
              Why pay individual monthly minimum commitments across six isolated developer networks, matching client secrets manually?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            {/* Multi-provider layout */}
            <div className="bg-gray-50 dark:bg-zinc-900/40 border border-gray-200 dark:border-zinc-850 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4 border-b border-gray-100 dark:border-zinc-800 pb-2">
                <span className="text-xs font-bold font-mono text-gray-500">6 Separated Accounts</span>
                <span className="text-sm font-bold text-rose-500">$109/month base</span>
              </div>

              <div className="space-y-3">
                {[
                  { name: "Standard Error Diagnostics (Team tier SaaS)", price: "$26" },
                  { name: "Standard Web Server hosting (Pro tier)", price: "$20" },
                  { name: "Standard SQL Database hosting (Pro Tier)", price: "$25" },
                  { name: "Interactive API documents generation tool", price: "$29" },
                  { name: "Continuous Integration repo pipeline", price: "$4" },
                  { name: "Active Telemetry diagnostics dashboard", price: "$15" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-xs text-gray-600 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      {item.name}
                    </span>
                    <span className="font-mono font-bold">{item.price}/mo</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 dark:border-zinc-800 text-[11px] text-gray-450 italic">
                *Does not include complex hours spent establishing security tokens, provisioning API credentials, and writing custom pipeline webhooks.
              </div>
            </div>

            {/* Masidy Premium layout */}
            <div className="bg-indigo-600 text-indigo-50 rounded-2xl p-6.5 shadow-xl border border-indigo-500 flex flex-col justify-between h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 bg-indigo-500 text-white text-[9px] uppercase tracking-wider font-extrabold rounded-bl-xl">
                Unlimited Apps
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 bg-white/10 rounded-lg flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-bold">The Masidy Unified Way</span>
                </div>

                <div className="text-3xl font-extrabold mb-1.5 text-white">
                  $20 / month flat
                </div>
                <p className="text-[11.5px] text-indigo-150 leading-relaxed mb-6">
                  One platform. One brand. One single invoice. Run unlimited application sandboxes inside enterprise-grade networks cleanly. Custom built-in billing systems, secure PostgreSQL Databases, backup logs, and auto-generated documents are managed cleanly without leaking brand headers.
                </p>

                <div className="space-y-2.5 mb-6 text-xs text-indigo-100">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-white shrink-0" />
                    <span>Free hosting bandwidth limit (1TB/mo) included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-white shrink-0" />
                    <span>Free Serverless Database (60hr/mo) included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-white shrink-0" />
                    <span>Error tracking, managed code repos, and autocompile are native</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleSubscriptionSelection}
                className="w-full bg-white text-indigo-650 hover:bg-indigo-50 py-2 rounded-xl text-xs font-bold text-center transition-colors shadow-md cursor-pointer"
              >
                {userEmail ? "Activate $20 Premium Subscription" : "Sign Up & Claim 20 Free Credits"}
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* Complete Life Cycle Infographic Timeline (Section 4) */}
      <section className="py-20 px-6 bg-gray-50/50 dark:bg-zinc-900/10 border-t border-gray-100 dark:border-zinc-900/40">
        <div className="max-w-5xl mx-auto w-full">
          
          <div className="text-center mb-12 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2.5">
              The 8 Autonomous Software Lifecycles
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-zinc-400">
              Traditional AIs stop once compilation fails in the draft code blocks. Masidy AI agents run code internally, self-heal logs, commit versions, and deploy live.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4.5">
            {[
              { id: "01", name: "Describe Prompt", desc: "User inputs any simple idea inside the prompt tray. No specific code knowledge is demanded.", icon: FileCode },
              { id: "02", name: "Arch Model", desc: "AI maps the DB relations, draft server.ts routing tables, and creates modular files.", icon: Layers },
              { id: "03", name: "Safe Sandbox", desc: "Fires up custom Firecracker Virtual Machines to initialize and download npm packages securely.", icon: Cloud },
              { id: "04", name: "Auto Coding", desc: "Masidy Pro AI completes robust TypeScript features without empty mock snippets.", icon: Terminal },
              { id: "05", name: "Linter Checks", desc: "Launches local tsc validation blocks instantly. Self-patches compiler warnings automatically.", icon: Sliders },
              { id: "06", name: "Code Repo Delivery", desc: "Safely syncs files, drafts commits with specific changes, and locks version control history.", icon: Github },
              { id: "07", name: "Serve & Deploy", desc: "Launches Edge Server, registers at-cost domains with active SSL certificates.", icon: Globe },
              { id: "08", name: "Monitor Alert", desc: "Masidy Diagnostic monitoring catches active front-end or server-side logs, auto-scaffolding code fix paths.", icon: Activity }
            ].map((node, i) => {
              const NodeIcon = node.icon || Bot;
              return (
                <div 
                  key={node.id} 
                  className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-805 p-5 rounded-2xl relative group hover:border-indigo-400 dark:hover:border-indigo-800 transition-all shadow-sm hover:shadow-md"
                >
                  <div className="absolute top-3.5 right-4.5 text-zinc-200 dark:text-zinc-800 font-extrabold text-2xl select-none group-hover:text-indigo-500/20 transition-colors">
                    {node.id}
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 border border-indigo-100/40 dark:border-indigo-900/20">
                    <NodeIcon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100 mb-1.5 tracking-tight">{node.name}</h3>
                  <p className="text-[11.5px] text-gray-500 dark:text-zinc-400 leading-relaxed mb-0">{node.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Cost Calculator Section & Sliders (Section 5) */}
      <section className="py-20 px-6 border-t border-gray-100 dark:border-zinc-900/40">
        <div className="max-w-5xl mx-auto w-full">
          
          <div className="text-center mb-12 max-w-xl mx-auto">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-indigo-650 mb-2 block">Value metrics</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2.5">
              Metered Pay-As-You-Go Calculator
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-zinc-400">
              Drag the slider based on your average intended project size. Masidy passes through at-cost infrastructure metrics once free quotas are exceeded.
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-850 rounded-2xl p-6 md:p-8 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Input Slider logic */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-gray-700 dark:text-zinc-450 uppercase">Estimated Monthly Pageviews</span>
                  <span className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">{calcViews.toLocaleString()} views</span>
                </div>
                <input 
                  type="range" 
                  min="5000" 
                  max="3000000" 
                  step="5000"
                  value={calcViews}
                  onChange={(e) => setCalcViews(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex items-center justify-between mt-1.5 text-[10px] text-gray-400">
                  <span>5k / mo (Basic testing)</span>
                  <span>3M / mo (Enterprise scale)</span>
                </div>
              </div>

              {/* Itemized consumption metrics preview */}
              <div className="bg-gray-50 dark:bg-zinc-950/80 p-4.5 rounded-xl border border-gray-150 dark:border-zinc-900 space-y-4">
                <div className="text-[11px] font-bold text-gray-500 uppercase tracking-widest border-b border-gray-100 dark:border-zinc-900 pb-1.5">
                  Itemized sandbox utilization profile
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-405 block uppercase">Bandwidth Consumption</span>
                    <span className="text-xs font-bold font-mono block">{calcMetrics.usage.bandwidth} GB / mo</span>
                    <span className="text-[9.5px] text-gray-400 block italic leading-tight">(Free 1TB quota)</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-450 block uppercase font-sans">Active compute CPUs</span>
                    <span className="text-xs font-bold font-mono block">{calcMetrics.usage.compute} Hours / mo</span>
                    <span className="text-[9.5px] text-gray-400 block italic leading-tight">(Free 60Hr compute)</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-450 block uppercase font-sans">File storage blob</span>
                    <span className="text-xs font-bold font-mono block">{calcMetrics.usage.storage} GB / mo</span>
                    <span className="text-[9.5px] text-gray-4s0 block italic leading-tight">(First GB hosting free)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Billing breakdown visualization */}
            <div className="lg:col-span-5 bg-gray-50 dark:bg-zinc-950/40 p-5 rounded-xl border border-gray-200 dark:border-zinc-800/60 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Estimated Overage Cost</div>
                <div className="text-4xl font-mono font-extrabold text-gray-900 dark:text-white">$ {calcMetrics.totalBill} <span className="text-xs font-medium text-gray-400 font-sans">/ month overage</span></div>
                <p className="text-[10.5px] text-gray-400 leading-normal mt-3 bg-white dark:bg-zinc-900 p-2.5 rounded border border-gray-200/50 dark:border-zinc-800/80 italic">
                  "Only pay when you exceed free quotas. Masidy adds a 25% margin. Secure invoicing processes these transparently end-of-month."
                </p>
              </div>

              <div className="border-t border-gray-200 dark:border-zinc-800 mt-5 pt-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Estimated multi-system stack equivalent:</span>
                  <span className="font-mono text-rose-500">$109.00 / mo</span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-indigo-600 dark:text-indigo-400">Total estimated monthly savings:</span>
                  <span className="font-mono text-emerald-500 font-bold">~ $ {calcMetrics.savings} / mo</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Blueprints / Template Showcase (Section 6) */}
      <section className="py-20 px-6 bg-gray-50/50 dark:bg-zinc-900/10 border-t border-gray-150 dark:border-zinc-905">
        <div className="max-w-5xl mx-auto w-full">
          
          <div className="text-center mb-12 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2.5">
              Instant Template Blueprints
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-zinc-400">
              Pick a blueprint. Clicking a card instantly initializes our sandboxed compiler to mock custom features automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {templateBlueprints.map((item, i) => (
              <div 
                key={i} 
                onClick={() => {
                  setInputText(`Build a customized ${item.name} with PostgreSQL and Billing`);
                  const vp = document.getElementById('landing-viewport');
                  if (vp) {
                    vp.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800/80 hover:border-indigo-550 dark:hover:border-indigo-850 p-6 rounded-2xl flex flex-col justify-between transition-all group cursor-pointer shadow-sm hover:translate-y-[-2px] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold text-[10.5px] uppercase tracking-wider rounded-lg font-mono">
                      Blueprint {i+1}
                    </span>
                    <span className="text-[10px] font-bold text-gray-450 group-hover:text-indigo-500 flex items-center gap-1">
                      Load Prompt &rarr;
                    </span>
                  </div>

                  <h3 className="text-md font-bold capitalize mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    {item.name}
                  </h3>
                  <p className="text-[11.5px] text-gray-500 dark:text-zinc-400 leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>

                <div className="border-t border-gray-100 dark:border-zinc-800/80 pt-3 text-[10px] text-zinc-500 font-mono flex items-center gap-1">
                  <Check className="w-3 h-3 text-emerald-500" />
                  <span>Modules configured: {item.keywords}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Horizontal Tag Marquee (Section 7) */}
      <section className="bg-zinc-950 text-white/95 py-6 overflow-hidden select-none border-t border-b border-zinc-900 shrink-0">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-[10.5px] font-mono text-zinc-400 uppercase tracking-widest text-center">
            <span>Masidy Database Pool</span>
            <span className="text-zinc-700">|</span>
            <span>Masidy Cache KV</span>
            <span className="text-zinc-700">|</span>
            <span>Masidy Billing API</span>
            <span className="text-zinc-700">|</span>
            <span>Masidy Diagnostics</span>
            <span className="text-zinc-700">|</span>
            <span>Masidy Asset Storage</span>
            <span className="text-zinc-700">|</span>
            <span>Masidy Pro AI Engine</span>
            <span className="text-zinc-700">|</span>
            <span>Custom Edge Domain provision</span>
          </div>
        </div>
      </section>

      {/* Paypacks AI Credits & Infrastructure cost settings (Section 8) */}
      <section id="pricing-packs" className="py-20 px-6">
        <div className="max-w-5xl mx-auto w-full">
          
          <div className="text-center mb-12 max-w-xl mx-auto">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-indigo-650 mb-2 block animate-pulse">Transparent pricing</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2.5">
              Buy Once, Iterative Pay-As-You-Go Credits
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-zinc-350">
              Credits don't expire and are exclusively deducted for autonomous AI messages. No contracts, no subscription lock-ins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6.5 mb-14">
            {creditPacks.map((pack, i) => {
              const hasRibbon = pack.ribbon;
              return (
                <div 
                  key={i} 
                  className={`bg-white dark:bg-zinc-900 border rounded-2xl p-6.5 relative flex flex-col justify-between transition-all hover:shadow-lg ${
                    hasRibbon 
                      ? 'border-indigo-550 ring-2 ring-indigo-100 dark:ring-indigo-950/40 shadow-md' 
                      : 'border-gray-150 dark:border-zinc-805'
                  }`}
                >
                  {hasRibbon && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-600 text-white text-[9.5px] font-extrabold uppercase tracking-widest shadow-sm">
                      {pack.ribbon}
                    </span>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-gray-500 uppercase">{pack.title}</span>
                      <span className="text-[10.5px] font-bold text-gray-400 font-mono">{pack.tag}</span>
                    </div>

                    <div className="flex items-baseline gap-1 my-3">
                      <span className="text-3xl font-extrabold text-gray-900 dark:text-white">{pack.price}</span>
                      {pack.price !== "$0" && <span className="text-[11.5px] text-gray-400">one-time pack buy</span>}
                    </div>

                    <div className="border-t border-gray-100 dark:border-zinc-800/80 pt-3.5 mt-3 space-y-2.5 text-xs text-gray-600 dark:text-zinc-450">
                      <div className="flex items-center justify-between">
                        <span>Autonomous Credits:</span>
                        <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{pack.credits} messages</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Approximate cost:</span>
                        <span className="font-mono">{pack.cost}</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-gray-450">Estimated Pack Margin:</span>
                        <span className="font-mono text-emerald-500">{pack.margin}</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => handlePackSelection(pack)}
                    className={`w-full text-center mt-6.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      hasRibbon 
                        ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md' 
                        : 'bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-750 text-gray-800 dark:text-zinc-200'
                    }`}
                  >
                    Select {pack.title}
                  </button>
                </div>
              );
            })}
          </div>

          {/* At cost domain lookup & details */}
          <div className="bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-850 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-md font-bold mb-1 flex items-center gap-1.5 text-gray-900 dark:text-zinc-100">
                <Globe className="w-4 h-4 text-indigo-500" />
                <span>At-Cost Domain Provisioning</span>
              </h3>
              <p className="text-[11.5px] text-gray-500 dark:text-zinc-400 leading-relaxed">
                We register custom domains under wholesale cost margins directly. .com available at $14/year, .io at $40/year, and .ai at $75/year. DNS setup is automated cleanly with 1-click inside Masidy.
              </p>
            </div>
            <button 
              onClick={() => {
                if (userEmail) {
                  setScreen('ps');
                } else {
                  setScreen('auth');
                }
              }}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shrink-0 shadow-sm cursor-pointer"
            >
              Search Domain Blueprints &rarr;
            </button>
          </div>

        </div>
      </section>

      {/* FAQ Accordion Section (Section 9) */}
      <section id="faq-list" className="py-20 px-6 bg-gray-50/50 dark:bg-zinc-900/10 border-t border-gray-150 dark:border-zinc-905">
        <div className="max-w-4xl mx-auto w-full">
          
          <div className="text-center mb-12 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2.5">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-zinc-400">
              Clear diagnostic answers regarding sandbox runtimes, Masidy at-cost pooling, and workspace credits.
            </p>
          </div>

          <div className="space-y-3.5">
            {faqList.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-805 rounded-xl overflow-hidden transition-all shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-4.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-850/40 select-none"
                  >
                    <span className="text-xs sm:text-sm font-bold text-gray-950 dark:text-zinc-100">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-gray-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-500 shrink-0" />
                    )}
                  </button>

                  <div 
                    className={`transition-all duration-300 ${
                      isOpen ? 'max-h-60 border-t border-gray-100 dark:border-zinc-800/80 p-4.5 bg-gray-50/30' : 'max-h-0 pointer-events-none'
                    } overflow-hidden`}
                  >
                    <p className="text-[11.5px] text-gray-650 dark:text-zinc-400 leading-relaxed font-sans">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Landing footer */}
      <footer className="w-full border-t border-gray-150 dark:border-zinc-900 text-center py-8 text-[11px] text-gray-500 dark:text-zinc-650 shrink-0 bg-white dark:bg-zinc-950">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-1.5">
            <Bot className="w-4 h-4 text-indigo-500" />
            <span className="font-extrabold uppercase tracking-widest text-[12px] bg-gradient-to-r from-gray-900 to-indigo-700 dark:from-white dark:to-indigo-400 bg-clip-text text-transparent">Masidy AI</span>
          </div>
          <div className="flex flex-wrap gap-4 justify-center text-gray-400">
            <span className="hover:underline cursor-pointer">Terms of Workspace</span>
            <span>·</span>
            <span className="hover:underline cursor-pointer">Privacy Protocols</span>
            <span>·</span>
            <span className="hover:underline cursor-pointer">Masidy At-Cost Policy</span>
          </div>
        </div>
        <p className="mt-2 text-gray-400 dark:text-zinc-600">© 2026 Masidy Inc. All rights reserved. Registered under standard cloud hosting protocols.</p>
      </footer>

    </div>
  );
}
