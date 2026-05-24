import React, { useState } from 'react';
import { Bot, Cpu, Search, Check, Plus, Filter, Sparkles, ExternalLink } from 'lucide-react';
import { ScreenId } from '../types';

interface AgentsScreenProps {
  setScreen: (scr: ScreenId) => void;
}

export default function AgentsScreen({ setScreen }: AgentsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'mcp' | 'custom'>('all');
  const [agentsList, setAgentsList] = useState([
    {
      id: 'agent_01FrpNZiTYN4RA2phxP8TuXY',
      name: 'Masidy Lite Agent',
      status: 'Active',
      updatedAt: '3 days ago',
      model: 'masidy-lite-v3',
      version: 'v1.4',
      description: 'Optimized for speedy code patches, context lookup tables, and immediate formatting edits. Extremely cost-efficient.',
      integrations: ['Masidy Code', 'Masidy Deploy', 'Masidy Database', 'Masidy Payments', 'Masidy Alerts', 'Masidy Diagnostics', 'Masidy Edge', 'Issue sync', 'Docs sync', 'Workflow pipeline']
    },
    {
      id: 'agent_02KmpXWzUIP5VB4qwsM7QzBC',
      name: 'Masidy Architect Max',
      status: 'Active',
      updatedAt: '12 hrs ago',
      model: 'masidy-pro-v4',
      version: 'v2.1',
      description: 'Advanced logical reasoning, structural roadmap synthesis, large-scale multi-file refactoring, and automated database generation schemas.',
      integrations: ['Masidy Code', 'Masidy Deploy', 'Masidy Database', 'SQL Server', 'Masidy Payments', 'Masidy Alerts', 'Masidy Telemetry', 'Product Insights', 'Insight logs', 'Metric counters', 'Bug reporter', 'Docs generator']
    }
  ]);

  const allMcpIntegrations = [
    'Masidy Code', 'Masidy Deploy', 'Masidy Database', 'Masidy Payments', 'Masidy Alerts', 'Masidy Diagnostics', 
    'Masidy Telemetry', 'Product Insights', 'Cloud Assets', 'Masidy Edge', 'Static hosting', 
    'Issue sync', 'Docs sync', 'Workflow pipeline', 'Auto flow', 'SQL Server', 
    'Insight logs', 'Metric counters', 'Docs generator', 'Bug reporter'
  ];

  const filteredIntegrations = allMcpIntegrations.filter(integ => 
    integ.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddNewAgent = () => {
    alert("🤖 High-performance Agent initialized! A new custom developer instance with all 20 MCP integrations has been registered.");
    const customAgent = {
      id: `agent_${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      name: `Custom Agent ${agentsList.length + 1}`,
      status: 'Active',
      updatedAt: 'Just now',
      model: 'gemini-2.5-flash',
      version: 'v1.0',
      description: 'User configured playground agent designed to automate continuous integration scripts and pull requests hooks.',
      integrations: ['Masidy Code', 'Masidy Deploy', 'Masidy Alerts']
    };
    setAgentsList(prev => [customAgent, ...prev]);
  };

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 p-6 md:p-8 overflow-y-auto select-none font-sans">
      
      {/* Header section matching schema */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-zinc-100 flex items-center gap-1.5">
            <Bot className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Autonomous AI Agents</span>
          </h1>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            Configure secure MCP interfaces granting agents permission to interact with third-party software workflows.
          </p>
        </div>

        <button
          onClick={handleAddNewAgent}
          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-1 shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New AI Agent</span>
        </button>
      </div>

      {/* Tabs segment */}
      <div className="flex bg-gray-50 dark:bg-zinc-900 border border-gray-250/60 dark:border-zinc-800 rounded-lg p-0.5 text-xs text-gray-500 max-w-sm mb-6">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex-1 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
            activeTab === 'all' 
              ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
              : 'hover:text-gray-900 dark:hover:text-zinc-350'
          }`}
        >
          Active Configured Bots
        </button>
        <button
          onClick={() => setActiveTab('mcp')}
          className={`flex-1 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
            activeTab === 'mcp' 
              ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
              : 'hover:text-gray-900 dark:hover:text-zinc-350'
          }`}
        >
          Browse MCP Registry ({allMcpIntegrations.length})
        </button>
      </div>

      {/* Active Agents list list view */}
      {activeTab === 'all' && (
        <div className="space-y-4 max-w-4xl">
          {agentsList.map((agent) => (
            <div 
              key={agent.id}
              className="border border-gray-200 dark:border-zinc-800 rounded-xl p-5 bg-white dark:bg-zinc-900 hover:border-gray-300 dark:hover:border-zinc-700 transition-all flex flex-col md:flex-row gap-4 items-start relative group"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 flex items-center justify-center border border-indigo-100/30 dark:border-indigo-900/40 shrink-0">
                <Cpu className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" />
              </div>

              <div className="flex-1 space-y-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-gray-950 dark:text-zinc-100">{agent.name}</h3>
                    <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-400 border border-emerald-200/30 px-1.5 py-0.5 rounded font-semibold">{agent.status}</span>
                  </div>
                  <div className="text-[11px] text-gray-400 dark:text-zinc-550 mt-1 font-mono hover:text-indigo-500 cursor-pointer">
                    {agent.id} · Updated {agent.updatedAt}
                  </div>
                </div>

                <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed font-sans">
                  {agent.description}
                </p>

                {/* Sub MCP registry list */}
                <div className="space-y-1.5">
                  <span className="text-[10px] text-gray-400 dark:text-zinc-500 uppercase tracking-widest font-bold block">
                    Active MCP integrations ({agent.integrations.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {agent.integrations.map((item) => (
                      <span 
                        key={item} 
                        className="inline-flex items-center gap-1 text-[10.5px] px-2.5 py-1 rounded-md bg-gray-50 dark:bg-zinc-850/80 text-gray-600 dark:text-zinc-300 border border-gray-150/40 dark:border-zinc-800 select-none font-medium"
                      >
                        <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar stats context */}
              <div className="text-right shrink-0 self-end md:self-start text-[10px] text-gray-400 dark:text-zinc-550 font-mono">
                {agent.version} · {agent.model}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Browse MCP items list */}
      {activeTab === 'mcp' && (
        <div className="space-y-4">
          <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-gray-250/65 dark:border-zinc-800 rounded-lg p-2 flex items-center gap-1.5 focus-within:border-indigo-400">
            <Search className="w-3.5 h-3.5 text-gray-400 ml-1.5" />
            <input
              type="text"
              placeholder="Search toolkits (e.g. Masidy Database, Payments...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-none outline-none text-xs text-gray-800 dark:text-zinc-150 placeholder-gray-400"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 max-w-6xl">
            {filteredIntegrations.map((integ) => (
              <div 
                key={integ} 
                onClick={() => alert(`📦 ${integ} Model Context Protocol (MCP) tool registered in prompt schemas successfully.`)}
                className="p-3 border border-gray-150 dark:border-zinc-800 rounded-lg bg-gray-50/50 dark:bg-zinc-900/40 hover:border-indigo-300 dark:hover:border-indigo-900/50 hover:bg-indigo-50/10 dark:hover:bg-indigo-950/10 cursor-pointer text-left transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-900 dark:text-zinc-200">{integ}</span>
                  <ExternalLink className="w-3 h-3 text-gray-300 dark:text-zinc-700" />
                </div>
                <span className="text-[10px] text-gray-400 dark:text-zinc-500 mt-1.5 block">Standard Model API Connector</span>
              </div>
            ))}
          </div>

          {filteredIntegrations.length === 0 && (
            <div className="text-xs text-gray-400 dark:text-zinc-650">No MCP connectors matching queried search query.</div>
          )}
        </div>
      )}

    </div>
  );
}
