import React, { useState } from 'react';
import { BookOpen, Search, Plus, Trash2, FileText, Globe, RefreshCw, Layers, CheckCircle, Database } from 'lucide-react';
import { ScreenId } from '../types';

interface KnowledgeScreenProps {
  setScreen: (scr: ScreenId) => void;
}

interface DocEntity {
  id: string;
  title: string;
  source: string;
  type: 'PDF E-Book' | 'Website Crawl' | 'API Code Snippet' | 'JSON Metadata';
  status: 'Synced' | 'Indexing' | 'Pending';
  tokenSize: string;
  lastUpdated: string;
}

export default function KnowledgeScreen({ setScreen }: KnowledgeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'synced' | 'pending'>('all');
  const [docs, setDocs] = useState<DocEntity[]>([
    {
      id: 'doc-stripe-api-manual',
      title: 'Stripe Checkout v3 Endpoint Integration Guidelines',
      source: 'https://stripe.com/docs/api/checkout',
      type: 'Website Crawl',
      status: 'Synced',
      tokenSize: '14,200 tokens',
      lastUpdated: '1 hour ago'
    },
    {
      id: 'doc-postgres-schema-yaml',
      title: 'Retail Products & User Transactions Schema Draft',
      source: 'sandbox:/schemas/postgres-blueprints.yaml',
      type: 'JSON Metadata',
      status: 'Synced',
      tokenSize: '8,420 tokens',
      lastUpdated: '2 days ago'
    },
    {
      id: 'doc-pdf-onboarding-faq',
      title: 'Masidy Onboarding Workflow & Product FAQ Guidebook',
      source: 'uploads:/masidy_FAQ_handbook.pdf',
      type: 'PDF E-Book',
      status: 'Synced',
      tokenSize: '32,100 tokens',
      lastUpdated: '4 days ago'
    },
    {
      id: 'doc-gemini-sdk-types',
      title: '@google/genai TypeScript Model Type Declarations',
      source: 'npm:@google/genai/dist/types.d.ts',
      type: 'API Code Snippet',
      status: 'Pending',
      tokenSize: '65,000 tokens',
      lastUpdated: 'Never'
    }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newSource, setNewSource] = useState('');
  const [newType, setNewType] = useState<'PDF E-Book' | 'Website Crawl' | 'API Code Snippet'>('Website Crawl');

  const handleCreateDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newDoc: DocEntity = {
      id: `doc-${Math.random().toString(36).substr(2, 5)}`,
      title: newTitle,
      source: newSource || 'local-upload',
      type: newType,
      status: 'Synced',
      tokenSize: `${Math.floor(Math.random() * 20000) + 5000} tokens`,
      lastUpdated: 'Just now'
    };

    setDocs(prev => [newDoc, ...prev]);
    setNewTitle('');
    setNewSource('');
    alert(`📚 Knowledge source '${newTitle}' successfully indexed! AI Agents can now query and query against this context structure.`);
  };

  const handleDeleteDoc = (id: string) => {
    setDocs(prev => prev.filter(d => d.id !== id));
  };

  const handleSyncAll = () => {
    alert("🔄 Triggering vectorized re-indexing index sweep! Chunking embeddings across all 4 files...");
    setDocs(prev => prev.map(d => ({ ...d, status: 'Synced' })));
  };

  const filtered = docs.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.source.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'synced') return matchesSearch && doc.status === 'Synced';
    if (activeTab === 'pending') return matchesSearch && doc.status !== 'Synced';
    return matchesSearch;
  });

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 p-6 md:p-8 overflow-y-auto select-none font-sans flex flex-col lg:flex-row gap-8">
      
      {/* List content sidebar */}
      <div className="flex-1 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-zinc-100 flex items-center gap-1.5">
              <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>Knowledge Base & RAG</span>
            </h1>
            <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
              Feed system design specs, offline user guides, or remote URLs to give your AI Agents custom retrieval-augmented memory.
            </p>
          </div>

          <button
            onClick={handleSyncAll}
            className="px-3 py-1.5 rounded-lg border border-gray-250 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-gray-50 text-gray-700 dark:text-zinc-300 font-semibold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer active:scale-95"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sync Memory Index</span>
          </button>
        </div>

        {/* Tab filters and search */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex bg-gray-50 dark:bg-zinc-900  border border-gray-250/60 dark:border-zinc-800 rounded-lg p-0.5 text-xs text-gray-500">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
                activeTab === 'all' 
                  ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
                  : 'hover:text-gray-900 dark:hover:text-zinc-350'
              }`}
            >
              All Context ({docs.length})
            </button>
            <button
              onClick={() => setActiveTab('synced')}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
                activeTab === 'synced' 
                  ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
                  : 'hover:text-gray-900 dark:hover:text-zinc-350'
              }`}
            >
              Synced
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer font-semibold ${
                activeTab === 'pending' 
                  ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 shadow-xs' 
                  : 'hover:text-gray-900 dark:hover:text-zinc-350'
              }`}
            >
              Pending
            </button>
          </div>

          <div className="relative w-full sm:w-60">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400 dark:text-zinc-550" />
            <input
              type="text"
              placeholder="Filter context files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-gray-250/60 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 shadow-xs focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
            />
          </div>
        </div>

        {/* List of files */}
        <div className="space-y-3">
          {filtered.map((doc) => (
            <div 
              key={doc.id}
              className="border border-gray-200 dark:border-zinc-800/80 rounded-xl p-4 md:p-5 bg-white dark:bg-zinc-900 flex items-start gap-4 hover:border-gray-200 dark:hover:border-zinc-700 transition-all shadow-xs"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 flex items-center justify-center border border-indigo-100/30 dark:border-indigo-900/40 shrink-0 mt-0.5">
                {doc.type === 'Website Crawl' ? (
                  <Globe className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                )}
              </div>

              <div className="flex-1 space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xs font-bold text-gray-900 dark:text-zinc-100 truncate">{doc.title}</h3>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide border-l ${
                    doc.status === 'Synced'
                      ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400'
                      : 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-450 animate-pulse'
                  }`}>
                    {doc.status}
                  </span>
                </div>

                <p className="text-[11px] text-gray-400 dark:text-zinc-500 font-mono truncate">
                  Source: {doc.source}
                </p>

                <div className="flex flex-wrap gap-4 text-[10px] text-gray-450 dark:text-zinc-500 font-mono pt-0.5">
                  <span>Type: <span className="font-semibold text-gray-700 dark:text-zinc-355">{doc.type}</span></span>
                  <span>Size: <span className="font-semibold text-gray-700 dark:text-zinc-355">{doc.tokenSize}</span></span>
                  <span>Updated: <span>{doc.lastUpdated}</span></span>
                </div>
              </div>

              <button
                onClick={() => handleDeleteDoc(doc.id)}
                className="text-gray-400 hover:text-rose-500 p-1 rounded hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors cursor-pointer self-start"
                title="Delete document"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Upload/Add Column form */}
      <div className="w-full lg:w-80 shrink-0">
        <div className="border border-gray-250/60 dark:border-zinc-800/80 rounded-xl p-5 bg-gray-50/50 dark:bg-zinc-900/30">
          <h2 className="text-xs font-bold text-gray-900 dark:text-zinc-200 uppercase tracking-widest flex items-center gap-1.5 mb-4">
            <Database className="w-3.5 h-3.5 text-indigo-500" />
            <span>Add Context Object</span>
          </h2>

          <form onSubmit={handleCreateDoc} className="space-y-4">
            <div>
              <label className="block text-[10.5px] font-bold text-gray-400 dark:text-zinc-550 uppercase tracking-wide mb-1.5">Document Title</label>
              <input
                type="text"
                placeholder="e.g. Postgres User Guide"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
                className="w-full px-3 py-1.5 rounded-lg border border-gray-250/60 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 shadow-xs focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[10.5px] font-bold text-gray-400 dark:text-zinc-550 uppercase tracking-wide mb-1.5">Source URI / Path</label>
              <input
                type="text"
                placeholder="e.g. https://api.product/docs"
                value={newSource}
                onChange={(e) => setNewSource(e.target.value)}
                required
                className="w-full px-3 py-1.5 rounded-lg border border-gray-250/60 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 shadow-xs focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[10.5px] font-bold text-gray-400 dark:text-zinc-550 uppercase tracking-wide mb-1.5">Kind</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as any)}
                className="w-full px-3 py-1.5 rounded-lg border border-gray-250/60 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs text-gray-900 dark:text-zinc-100 shadow-xs focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
              >
                <option value="Website Crawl">Website Crawl Link</option>
                <option value="PDF E-Book">PDF E-Book upload</option>
                <option value="API Code Snippet">API Code Snippet manual</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Index Document</span>
            </button>
          </form>
        </div>
      </div>

    </div>
  );
}
