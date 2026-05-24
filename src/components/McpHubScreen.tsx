import React, { useState } from 'react';
import { Compass, Server, Search, Check, Power, RefreshCw, AlertTriangle, Cpu, ArrowRight, ShieldCheck } from 'lucide-react';
import { ScreenId } from '../types';

interface McpHubScreenProps {
  setScreen: (scr: ScreenId) => void;
}

interface McpServer {
  id: string;
  name: string;
  category: 'Database' | 'Communication' | 'Cloud' | 'Development';
  status: 'Connected' | 'Disconnected' | 'Reconnecting';
  latency: string;
  actions: string[];
  description: string;
  version: string;
}

export default function McpHubScreen({ setScreen }: McpHubScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'connected' | 'directory'>('all');
  const [servers, setServers] = useState<McpServer[]>([
    {
      id: 'mcp-postgres-prod',
      name: 'Serverless PostgreSQL Broker',
      category: 'Database',
      status: 'Connected',
      latency: '12ms',
      actions: ['query', 'schema-sync', 'backup'],
      description: 'Exposes database structure, custom table definitions, and secure transaction query execution context directly to AI Agents.',
      version: 'v2.1.0'
    },
    {
      id: 'mcp-github-connector',
      name: 'GitHub Repository Sync',
      category: 'Development',
      status: 'Connected',
      latency: '45ms',
      actions: ['pull-requests', 'issue-tracking', 'branch-diff'],
      description: 'Enables continuous synchronization of pull requests, commits tracking, and automated issue reviews via AI diagnostics pipeline.',
      version: 'v1.4.2'
    },
    {
      id: 'mcp-slack-alerts',
      name: 'Slack Notification Bridge',
      category: 'Communication',
      status: 'Disconnected',
      latency: '--',
      actions: ['send-alert', 'status-update'],
      description: 'Transmits real-time deployment status, error logs telemetry, and billing notifications into specified slack channels.',
      version: 'v3.0.1'
    },
    {
      id: 'mcp-google-maps',
      name: 'Google Maps Place Grounding',
      category: 'Cloud',
      status: 'Connected',
      latency: '28ms',
      actions: ['geocode', 'place-details', 'routing-matrix'],
      description: 'Grounds location queries, geo coordinates translation, and retail distance matrices inside agent session decisions.',
      version: 'v1.0.8'
    },
    {
      id: 'mcp-filesystem',
      name: 'Secure Sandbox Filesystem',
      category: 'Development',
      status: 'Connected',
      latency: '3ms',
      actions: ['read-file', 'write-file', 'search-regex'],
      description: 'Provides controlled, sandboxed workspace operations allowing direct reads and updates of React custom code files.',
      version: 'v2.0.0'
    }
  ]);

  const handleToggleConnect = (id: string) => {
    setServers(prev => prev.map(srv => {
      if (srv.id === id) {
        const nextStatus = srv.status === 'Connected' ? 'Disconnected' : 'Connected';
        return {
          ...srv,
          status: nextStatus,
          latency: nextStatus === 'Connected' ? '18ms' : '--'
        };
      }
      return srv;
    }));
  };

  const handleRegisterMcp = () => {
    alert("🔗 MCP Server discovery triggered! Registering custom local server endpoint at http://localhost:8080/mcp...");
    const newSrv: McpServer = {
      id: `mcp-custom-${Math.random().toString(36).substr(2, 5)}`,
      name: 'Custom Node.js Local MCP Server',
      category: 'Development',
      status: 'Connected',
      latency: '14ms',
      actions: ['custom-tool', 'execute-script'],
      description: 'User registered development connector executing automated script tasks and localized container loops.',
      version: 'v1.0.0'
    };
    setServers(prev => [newSrv, ...prev]);
  };

  const filteredServers = servers.filter(srv => {
    const matchesSearch = srv.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          srv.description.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'connected') return matchesSearch && srv.status === 'Connected';
    if (activeTab === 'directory') return matchesSearch && srv.status === 'Disconnected';
    return matchesSearch;
  });

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 p-6 md:p-8 overflow-y-auto select-none font-sans">
      
      {/* Header section matching schema */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-zinc-100 flex items-center gap-1.5">
            <Compass className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>MCP Hub Integrations</span>
          </h1>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            Manage your Model Context Protocol (MCP) data connectors as standardized APIs that feed context to active AI Agents.
          </p>
        </div>

        <button
          onClick={handleRegisterMcp}
          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-1 shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          <Server className="w-3.5 h-3.5" />
          <span>Register MCP Server</span>
        </button>
      </div>

      {/* Tabs segment */}
      <div className="flex bg-gray-50 dark:bg-zinc-900 border border-gray-250/60 dark:border-zinc-800 rounded-lg p-0.5 text-xs text-gray-500 max-w-md mb-6">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex-1 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
            activeTab === 'all' 
              ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
              : 'hover:text-gray-900 dark:hover:text-zinc-350'
          }`}
        >
          All Servers ({servers.length})
        </button>
        <button
          onClick={() => setActiveTab('connected')}
          className={`flex-1 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
            activeTab === 'connected' 
              ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
              : 'hover:text-gray-900 dark:hover:text-zinc-350'
          }`}
        >
          Connected ({servers.filter(s => s.status === 'Connected').length})
        </button>
        <button
          onClick={() => setActiveTab('directory')}
          className={`flex-1 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
            activeTab === 'directory' 
              ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
              : 'hover:text-gray-900 dark:hover:text-zinc-350'
          }`}
        >
          Pending / Offline
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400 dark:text-zinc-550" />
        <input
          type="text"
          placeholder="Filter servers or functions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-gray-250/60 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 shadow-xs focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
        />
      </div>

      {/* Grid structure */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl">
        {filteredServers.map((srv) => (
          <div 
            key={srv.id}
            className="border border-gray-200 dark:border-zinc-800 rounded-xl p-5 bg-white dark:bg-zinc-900 hover:border-gray-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/30 flex items-center justify-center border border-indigo-100/30 dark:border-indigo-900/40">
                    <Server className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-gray-950 dark:text-zinc-100">{srv.name}</h3>
                    <span className="text-[10px] text-gray-400 dark:text-zinc-550 font-mono">{srv.id}</span>
                  </div>
                </div>
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold border ${
                  srv.status === 'Connected'
                    ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-150 dark:border-emerald-900/40'
                    : 'bg-gray-50 dark:bg-zinc-900 text-gray-500 dark:text-zinc-400 border-gray-200 dark:border-zinc-800'
                }`}>
                  {srv.status}
                </span>
              </div>

              <p className="text-[11.5px] text-gray-500 dark:text-zinc-400 line-clamp-3 leading-relaxed mb-4 mt-1">
                {srv.description}
              </p>

              <div className="space-y-1.5 mb-4">
                <div className="text-[9px] text-gray-400 dark:text-zinc-550 uppercase tracking-widest font-bold">
                  Exposed Capabilities
                </div>
                <div className="flex flex-wrap gap-1">
                  {srv.actions.map(act => (
                    <span 
                      key={act}
                      className="text-[10px] px-2 py-0.5 bg-gray-50 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 rounded border border-gray-150 dark:border-zinc-800/80 font-mono"
                    >
                      {act}()
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 dark:border-zinc-800/60 pt-3 flex items-center justify-between text-[11px] text-gray-400 dark:text-zinc-500">
              <div className="flex items-center gap-3 font-mono">
                <span>Latency: <span className={srv.status === 'Connected' ? 'text-emerald-500 font-bold' : ''}>{srv.latency}</span></span>
                <span>{srv.version}</span>
              </div>
              <button
                onClick={() => handleToggleConnect(srv.id)}
                className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  srv.status === 'Connected'
                    ? 'bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-950/20 dark:text-rose-450'
                    : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-600 dark:bg-indigo-950/20 dark:text-indigo-400'
                }`}
              >
                <Power className="w-2.5 h-2.5" />
                <span>{srv.status === 'Connected' ? 'Stop' : 'Start'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
