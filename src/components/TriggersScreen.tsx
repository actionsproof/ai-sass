import React, { useState } from 'react';
import { Calendar, Play, Clock, Search, Check, Trash2, ArrowRight, ToggleLeft, ToggleRight, Sparkles, Plus, CheckCircle2 } from 'lucide-react';
import { ScreenId } from '../types';

interface TriggersScreenProps {
  setScreen: (scr: ScreenId) => void;
}

interface CronTrigger {
  id: string;
  name: string;
  expression: string;
  type: 'CRON Schedule' | 'Webhook Listener' | 'DB Event';
  status: 'Active' | 'Paused';
  lastRun: string;
  actionScript: string;
}

export default function TriggersScreen({ setScreen }: TriggersScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'cron' | 'webhook'>('all');
  const [triggers, setTriggers] = useState<CronTrigger[]>([
    {
      id: 'tg-daily-db-sync',
      name: 'Serverless PostgreSQL Sync Nightly',
      expression: '0 0 * * *',
      type: 'CRON Schedule',
      status: 'Active',
      lastRun: '9 hours ago (Success)',
      actionScript: 'postgres.syncTables(["users", "billing_records"])'
    },
    {
      id: 'tg-stripe-webhook-handler',
      name: 'Stripe Checkout Payment Complete Hook',
      expression: 'POST /api/webhooks/stripe',
      type: 'Webhook Listener',
      status: 'Active',
      lastRun: '15 mins ago (Success)',
      actionScript: 'accounts.provisionCredits(req.body.data.amount)'
    },
    {
      id: 'tg-discord-error-telemetry',
      name: 'Fatal Build Crash Alert Dispatcher',
      expression: 'ON "build_failure"',
      type: 'DB Event',
      status: 'Active',
      lastRun: 'Yesterday (Skipped - No failures)',
      actionScript: 'discord.sendWebhook(config.ALERT_CHANNEL, "Crash detected!")'
    },
    {
      id: 'tg-hourly-backup-s3',
      name: 'Hourly Cache Garbage Collector',
      expression: '0 * * * *',
      type: 'CRON Schedule',
      status: 'Paused',
      lastRun: '3 days ago',
      actionScript: 'redis.collectExpiredTokens()'
    }
  ]);

  const [newTriggerName, setNewTriggerName] = useState('');
  const [newTriggerType, setNewTriggerType] = useState<'CRON Schedule' | 'Webhook Listener'>('CRON Schedule');
  const [newTriggerExp, setNewTriggerExp] = useState('*/5 * * * *');

  const handleAddNewTrigger = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTriggerName.trim()) return;

    const newTg: CronTrigger = {
      id: `tg-custom-${Math.random().toString(36).substr(2, 5)}`,
      name: newTriggerName,
      expression: newTriggerExp,
      type: newTriggerType,
      status: 'Active',
      lastRun: 'Never',
      actionScript: 'console.log("Custom triggered action executed successfully")'
    };

    setTriggers(prev => [newTg, ...prev]);
    setNewTriggerName('');
    alert(`📅 Trigger '${newTriggerName}' successfully registered and compiled inside deployment scheduler!`);
  };

  const handleToggleTrigger = (id: string) => {
    setTriggers(prev => prev.map(tg => {
      if (tg.id === id) {
        const nextStatus = tg.status === 'Active' ? 'Paused' : 'Active';
        return { ...tg, status: nextStatus };
      }
      return tg;
    }));
  };

  const handleDeleteTrigger = (id: string) => {
    setTriggers(prev => prev.filter(tg => tg.id !== id));
  };

  const filtered = triggers.filter(tg => {
    const matchesSearch = tg.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tg.expression.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'cron') return matchesSearch && tg.type === 'CRON Schedule';
    if (activeTab === 'webhook') return matchesSearch && tg.type === 'Webhook Listener';
    return matchesSearch;
  });

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 p-6 md:p-8 overflow-y-auto select-none font-sans flex flex-col lg:flex-row gap-8">
      
      {/* Left major column (Main triggers list) */}
      <div className="flex-1 space-y-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-zinc-100 flex items-center gap-1.5">
            <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Triggers & CRON Tables</span>
          </h1>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            Configure automated system event triggers, timed cron tasks, or external HTTP webhook endpoints in real-time.
          </p>
        </div>

        {/* Tabs and search inline */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex bg-gray-50 dark:bg-zinc-900 border border-gray-250/60 dark:border-zinc-800 rounded-lg p-0.5 text-xs text-gray-500">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
                activeTab === 'all' 
                  ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
                  : 'hover:text-gray-900 dark:hover:text-zinc-350'
              }`}
            >
              All Events ({triggers.length})
            </button>
            <button
              onClick={() => setActiveTab('cron')}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
                activeTab === 'cron' 
                  ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
                  : 'hover:text-gray-900 dark:hover:text-zinc-350'
              }`}
            >
              CRONs
            </button>
            <button
              onClick={() => setActiveTab('webhook')}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
                activeTab === 'webhook' 
                  ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
                  : 'hover:text-gray-900 dark:hover:text-zinc-350'
              }`}
            >
              Webhooks
            </button>
          </div>

          <div className="relative w-full sm:w-60">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400 dark:text-zinc-550" />
            <input
              type="text"
              placeholder="Filter triggers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-gray-250/60 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 shadow-xs focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Core trigger listing cards */}
        <div className="space-y-3">
          {filtered.map((tg) => (
            <div 
              key={tg.id} 
              className="border border-gray-200 dark:border-zinc-800/80 rounded-xl p-4 md:p-5 bg-white dark:bg-zinc-900 flex items-start justify-between gap-4 hover:border-gray-200 dark:hover:border-zinc-700 transition-all shadow-xs"
            >
              <div className="space-y-3 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="w-5 h-5 rounded bg-indigo-50/70 dark:bg-indigo-950/30 flex items-center justify-center">
                    <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h3 className="text-xs font-bold text-gray-950 dark:text-zinc-100 truncate">{tg.name}</h3>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide border-l ${
                    tg.status === 'Active'
                      ? 'bg-indigo-50 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-400'
                      : 'bg-gray-100 dark:bg-zinc-800 text-gray-400 dark:text-zinc-500'
                  }`}>
                    {tg.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[11px] text-gray-500 dark:text-zinc-400">
                  <div>
                    <span className="text-gray-400 dark:text-zinc-550 font-medium">Type:</span> <span className="font-semibold text-gray-700 dark:text-zinc-300 font-mono">{tg.type}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 dark:text-zinc-550 font-medium">Interval:</span> <span className="font-semibold text-gray-700 dark:text-zinc-200 font-mono bg-gray-50 dark:bg-zinc-850 px-1 rounded">{tg.expression}</span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-gray-400 dark:text-zinc-550 font-medium">Last Executed:</span> <span className="text-gray-600 dark:text-zinc-350 font-mono">{tg.lastRun}</span>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-zinc-950/80 p-2.5 rounded-lg border border-gray-100 dark:border-zinc-800/40 text-[10.5px] text-gray-600 dark:text-zinc-350 font-mono">
                  {tg.actionScript}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col items-center gap-2 self-stretch justify-between py-1">
                <button
                  onClick={() => handleToggleTrigger(tg.id)}
                  className="rounded hover:bg-gray-100 dark:hover:bg-zinc-800 p-1 cursor-pointer"
                  title={tg.status === 'Active' ? 'Pause trigger' : 'Activate trigger'}
                >
                  {tg.status === 'Active' ? (
                    <ToggleRight className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  ) : (
                    <ToggleLeft className="w-6 h-6 text-gray-400 dark:text-zinc-650" />
                  )}
                </button>
                <button
                  onClick={() => handleDeleteTrigger(tg.id)}
                  className="text-gray-400 hover:text-rose-500 p-1 rounded hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors cursor-pointer"
                  title="Remove trigger"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right form column (Create New Event Trigger) */}
      <div className="w-full lg:w-80 shrink-0">
        <div className="border border-gray-250/60 dark:border-zinc-800/80 rounded-xl p-5 bg-gray-50/50 dark:bg-zinc-900/30">
          <h2 className="text-xs font-bold text-gray-900 dark:text-zinc-200 uppercase tracking-widest flex items-center gap-1.5 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>Schedule Automated Job</span>
          </h2>

          <form onSubmit={handleAddNewTrigger} className="space-y-4">
            <div>
              <label className="block text-[10.5px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wide mb-1.5">Trigger Name</label>
              <input
                type="text"
                placeholder="e.g. Daily User Reporting Metrics"
                value={newTriggerName}
                onChange={(e) => setNewTriggerName(e.target.value)}
                required
                className="w-full px-3 py-1.5 rounded-lg border border-gray-250/60 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 shadow-xs focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[10.5px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wide mb-1.5">Trigger Type</label>
              <div className="grid grid-cols-2 gap-2 bg-gray-100 dark:bg-zinc-900 p-0.5 rounded-lg text-[11px]">
                <button
                  type="button"
                  onClick={() => { setNewTriggerType('CRON Schedule'); setNewTriggerExp('0 0 * * *'); }}
                  className={`py-1 rounded-md font-semibold text-center cursor-pointer transition-all ${
                    newTriggerType === 'CRON Schedule'
                      ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs'
                      : 'text-gray-500 dark:text-zinc-400'
                  }`}
                >
                  CRON Job
                </button>
                <button
                  type="button"
                  onClick={() => { setNewTriggerType('Webhook Listener'); setNewTriggerExp('POST /api/webhooks/my-topic'); }}
                  className={`py-1 rounded-md font-semibold text-center cursor-pointer transition-all ${
                    newTriggerType === 'Webhook Listener'
                      ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs'
                      : 'text-gray-500 dark:text-zinc-400'
                  }`}
                >
                  Webhook POST
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[10.5px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wide mb-1.5">
                {newTriggerType === 'CRON Schedule' ? 'CRON Expression' : 'Routing Endpoint'}
              </label>
              <input
                type="text"
                placeholder={newTriggerType === 'CRON Schedule' ? '0 0 * * *' : 'POST /api/webhooks/test'}
                value={newTriggerExp}
                required
                onChange={(e) => setNewTriggerExp(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-gray-250/60 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 shadow-xs focus:ring-1 focus:ring-indigo-500 focus:outline-hidden font-mono"
              />
              <span className="text-[10px] text-gray-400 dark:text-zinc-500 mt-1 block">
                {newTriggerType === 'CRON Schedule' 
                  ? 'Standard minute hour day-of-month month day-of-week sequence' 
                  : 'An internal trigger handler url configured in router setup.'}
              </span>
            </div>

            <button
              type="submit"
              className="w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Active Trigger</span>
            </button>
          </form>
        </div>
      </div>

    </div>
  );
}
