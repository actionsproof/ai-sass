import React, { useState, useEffect, useRef } from 'react';
import { 
  Folder, File, Play, CheckCircle2, Circle, RotateCw, AlertTriangle, 
  ExternalLink, Download, Copy, Share2, Github, Settings, Layout, 
  Table, FileText, ChevronRight, History, MoreVertical, Sparkles, Send, Lock,
  Compass, Layers, Calendar, BookOpen
} from 'lucide-react';
import { Project, TaskStep, ScreenId } from '../types';
import { generateCodeWithAI, checkoutCreditsPack, fetchUsersTable, fetchSubscriptionsTable } from '../utils/apiService';

interface WorkspaceIDEProps {
  activeProject: Project | null;
  addCredits: (amt: number) => void;
  credits: number;
  setScreen: (scr: ScreenId) => void;
  onUpdateProjectName: (newName: string) => void;
}

export default function WorkspaceIDE({
  activeProject,
  addCredits,
  credits,
  setScreen,
  onUpdateProjectName
}: WorkspaceIDEProps) {
  
  // Tabs: 'code' | 'preview' | 'hist' | 'table' | 'doc'
  const [activeTab, setActiveTab] = useState<'code' | 'preview' | 'hist' | 'table' | 'doc'>('code');
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  
  const [usersRows, setUsersRows] = useState<any[]>([]);
  const [subscriptionsRows, setSubscriptionsRows] = useState<any[]>([]);
  const [isDbLoading, setIsDbLoading] = useState(false);

  useEffect(() => {
    if (activeTab === 'table') {
      setIsDbLoading(true);
      Promise.all([fetchUsersTable(), fetchSubscriptionsTable()])
        .then(([users, subs]) => {
          setUsersRows(users || []);
          setSubscriptionsRows(subs || []);
        })
        .catch(err => console.error("Failed to load PostgreSQL schemas:", err))
        .finally(() => setIsDbLoading(false));
    }
  }, [activeTab]);
  
  // Draggable panels state
  const [chatWidth, setChatWidth] = useState(252);
  const [fileTreeWidth, setFileTreeWidth] = useState(168);
  const isDraggingChat = useRef(false);
  const isDraggingTree = useRef(false);

  // Chat/Task sync logic
  const [userPrompt, setUserPrompt] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string }>>([
    { sender: 'ai', text: "Hey! I've set up your project tree. Tap components, edit code, or check the 'Preview' tab to watch development live!" }
  ]);

  // Tasks progress tracking
  const [tasks, setTasks] = useState<TaskStep[]>([
    { id: '1', label: 'Initialize Next.js project with TypeScript', status: 'done' },
    { id: '2', label: 'Set up Drizzle ORM + Database structures', status: 'done' },
    { id: '3', label: 'OAuth Auth module & AI integration', status: 'done' },
    { id: '4', label: 'Build reactive NovaDesk UI workspace', status: 'active' },
    { id: '5', label: 'Configure core payment gateway hooks', status: 'pending' },
    { id: '6', label: 'Deploy sandbox production to static Cloud container', status: 'pending' },
    { id: '7', label: 'Construct remote repository branches & open Pull Request', status: 'pending' }
  ]);

  // Simulated code files with state
  const [selectedFile, setSelectedFile] = useState('App.tsx');
  const [filesCode, setFilesCode] = useState<Record<string, string>>({
    'App.tsx': `// App.tsx — NovaDesk Main Platform Interface
import React from 'react';
import { ErrorBoundary } from '@/components/error-boundary';
import { LiveHero } from '@/components/landing-hero';

export default function App() {
  return (
    <ErrorBoundary>
      <div className="bg-[#0A0A18] text-white min-h-screen font-sans">
        <LiveHero 
          title="NovaDesk AI Workplace" 
          headline="The Future of Autonomous AI Coding" 
          description="NovaDesk is your ultimate hub for managing conversational triggers, launching MCP agents, and syncing Git workflows automatically in real-time."
          cta="Start Building Now"
        />
      </div>
    </ErrorBoundary>
  );
}`,
    'landing-hero.tsx': `// components/landing-hero.tsx
import React from 'react';

export function LiveHero({ title, headline, description, cta }) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 max-w-2xl mx-auto">
      <div className="text-sm uppercase tracking-widest text-indigo-400 font-bold mb-4">{title}</div>
      <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">{headline}</h1>
      <p className="text-sm md:text-md text-gray-400 mb-6 leading-relaxed">{description}</p>
      <div className="flex gap-3">
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-all">{cta}</button>
        <button className="border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10 text-xs px-5 py-2.5 rounded-lg transition-all">Watch Demo</button>
      </div>
    </div>
  );
}`,
    'schema.ts': `// drizzle/schema.ts
import { pgTable, text, serial, timestamp, integer } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  createdAt: timestamp('created_at').defaultNow()
});

export const subscriptions = pgTable('subscriptions', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  plan: text('plan').default('free'),
  credits: integer('credits').default(300)
});`,
    'index.css': `/* index.css */
@import "tailwindcss";

body {
  background-color: #0A0A18;
  color: #F3F4F6;
}`,
    'mcp-config.json': `{
  "mcpServers": {
    "serverless-postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres"],
      "env": {
        "POSTGRES_URL": "postgresql://masidy_user:secret_token@localhost:5432/production"
      }
    },
    "github-connector": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_secure_masidy_referral_token"
      }
    }
  }
}`,
    'triggers-schedule.ts': `// config/triggers-schedule.ts
// Automated Cron Scheduler mappings for Masidy workflows

export const cronTracks = [
  {
    name: "Serverless PostgreSQL Sync Nightly",
    expression: "0 0 * * *",
    onTrigger: async () => {
      console.log("Synchronizing postgres users & subscriptions tables...");
    }
  },
  {
    name: "Hourly Cache Garbage Collector",
    expression: "0 * * * *",
    onTrigger: async () => {
      console.log("Purging expired sessions reference tokens...");
    }
  }
];`,
    'knowledge-rag.md': `# Masidy RAG Knowledge Base index
# Standard operational guidelines for Active AI Agents

## Core Directives
1. Strictly respect USER INTENT in code generations.
2. Build exactly what is requested (visual style over defaults).
3. Always verify postgresql connection string state beforehand.
`
  });

  // Preview attributes parsed directly from code state (simulate compiler live reload!)
  const [previewHeadline, setPreviewHeadline] = useState("The Future of Autonomous AI Coding");
  const [previewSub, setPreviewSub] = useState("NovaDesk is your ultimate hub for managing conversational triggers, launching MCP agents, and syncing Git workflows automatically in real-time.");
  const [previewTitle, setPreviewTitle] = useState("NovaDesk AI Workplace");
  const [previewCta, setPreviewCta] = useState("Start Building Now");

  // Sync previews with editable codes
  useEffect(() => {
    // Basic regex parses to extract values for dynamic visual mapping!
    const heroCode = filesCode['App.tsx'];
    
    const headlineMatch = heroCode.match(/headline="([^"]+)"/) || heroCode.match(/headline:\s*'([^']+)'/);
    const descMatch = heroCode.match(/description="([^"]+)"/) || heroCode.match(/description:\s*'([^']+)'/);
    const titleMatch = heroCode.match(/title="([^"]+)"/) || heroCode.match(/title:\s*'([^']+)'/);
    const ctaMatch = heroCode.match(/cta="([^"]+)"/) || heroCode.match(/cta:\s*'([^']+)'/);

    if (headlineMatch) setPreviewHeadline(headlineMatch[1]);
    if (descMatch) setPreviewSub(descMatch[1]);
    if (titleMatch) setPreviewTitle(titleMatch[1]);
    if (ctaMatch) setPreviewCta(ctaMatch[1]);
  }, [filesCode]);

  // Code editor text updates
  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const updated = e.target.value;
    setFilesCode(prev => ({ ...prev, [selectedFile]: updated }));
  };

  // Draggable handle list listeners
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDraggingChat.current) {
        const newWidth = Math.max(180, Math.min(450, e.clientX));
        setChatWidth(newWidth);
      }
      if (isDraggingTree.current) {
        // Adjust tree from handle coordinates
        const newWidth = Math.max(100, Math.min(280, e.clientX - chatWidth));
        setFileTreeWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      isDraggingChat.current = false;
      isDraggingTree.current = false;
      document.body.classList.remove('select-none');
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [chatWidth]);

  // Handle chatbot dynamic processing using our real full-stack backend APIs
  const handleChatSend = async () => {
    const rawPrompt = userPrompt.trim();
    if (!rawPrompt) return;

    setMessages(prev => [...prev, { sender: 'user', text: rawPrompt }]);
    const currentPrompt = rawPrompt.toLowerCase();
    setUserPrompt('');

    // Append standard thinking bubble for professional user feedback
    setMessages(prev => [...prev, { sender: 'ai', text: "Analyzing specification inputs... Building clean schemas and launching sandbox compilation pipelines..." }]);

    try {
      const result = await generateCodeWithAI(rawPrompt, filesCode);

      // Remove thinking bubble and insert real server explanation response
      setMessages(prev => {
        const cleaned = prev.slice(0, -1);
        if (result.success) {
          return [...cleaned, { sender: 'ai', text: result.explanation }];
        } else {
          return [...cleaned, { sender: 'ai', text: `🛑 Compilation Timeout: ${result.explanation}` }];
        }
      });

      if (result.success) {
        // Apply file modifications dynamically to editor state
        if (result.files && Object.keys(result.files).length > 0) {
          setFilesCode(prev => ({
            ...prev,
            ...result.files,
          }));
          const firstKey = Object.keys(result.files)[0];
          setSelectedFile(firstKey);
        }

        // Keep simulated task cycles fully synced to reinforce progress
        if (currentPrompt.includes('billing') || currentPrompt.includes('payment') || result.taskAdded?.toLowerCase().includes('billing')) {
          setTasks(prev => prev.map(t => {
            if (t.id === '4') return { ...t, status: 'done' };
            if (t.id === '5') return { ...t, status: 'active' };
            return t;
          }));
        } else if (currentPrompt.includes('deploy') || currentPrompt.includes('server') || result.taskAdded?.toLowerCase().includes('deploy')) {
          setTasks(prev => prev.map(t => {
            if (t.id === '5') return { ...t, status: 'done' };
            if (t.id === '6') return { ...t, status: 'active' };
            return t;
          }));
        } else {
          // General step update
          setTasks(prev => {
            const copy = [...prev];
            const activeIdx = copy.findIndex(t => t.status === 'active');
            if (activeIdx !== -1) {
              copy[activeIdx].status = 'done';
              if (activeIdx + 1 < copy.length) {
                copy[activeIdx + 1].status = 'active';
              }
            }
            return copy;
          });
        }
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev.slice(0, -1),
        { sender: 'ai', text: "Failed to establish secure sockets channel with the server container." }
      ]);
    }
  };

  // Restore backups simulating rollbacks
  const handleRestoreCheckpoint = (checkpoint: number) => {
    if (checkpoint === 1) {
      setFilesCode(prev => ({
        ...prev,
        'App.tsx': `// Checkpoint 1: Initialized Empty Router Template\nexport default function App() {\n  return <div className="p-8">Initial Project Setup</div>;\n}`
      }));
    } else if (checkpoint === 2) {
      setFilesCode(prev => ({
        ...prev,
        'App.tsx': `// Checkpoint 2: Schema template added\nexport default function App() {\n  return <div className="p-8">Schema and DB Connect Success</div>;\n}`
      }));
    }
    alert(`Checkpoint ${checkpoint} code has been loaded back to editor successfully.`);
  };

  const handleDuplicateProject = () => {
    alert("Duplicate successful! A sandbox clone workspace has been generated under your Masidy project manager registry.");
  };

  return (
    <div className="flex-1 flex overflow-hidden bg-white dark:bg-zinc-950 font-sans h-full select-none">
      
      {/* 1. CHAT PANE (Resizable Left Side) */}
      <div 
        className="bg-gray-50 dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-800 flex flex-col relative shrink-0 h-full"
        style={{ width: `${chatWidth}px` }}
      >
        <div 
          onClick={() => {
            isDraggingChat.current = true;
            document.body.classList.add('select-none');
          }}
          className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-indigo-500 z-50 transition-colors"
        />

        {/* Sync Progress Bar */}
        <div className="p-3 border-b border-gray-200 dark:border-zinc-800 shrink-0">
          <div className="flex justify-between text-[11px] font-semibold text-gray-700 dark:text-zinc-300 mb-1.5">
            <span className="truncate">Build Task Sequence</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">
              {tasks.filter(t => t.status === 'done').length} / {tasks.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-600 dark:bg-indigo-500 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${(tasks.filter(t => t.status === 'done').length / tasks.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Task lists & Logs */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {/* List items representation */}
          <div className="space-y-2">
            {tasks.map((task) => (
              <div key={task.id} className="flex gap-2.5 items-start">
                {task.status === 'done' && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                )}
                {task.status === 'active' && (
                  <RotateCw className="w-3.5 h-3.5 text-indigo-500 animate-spin shrink-0 mt-0.5" />
                )}
                {task.status === 'pending' && (
                  <Circle className="w-3.5 h-3.5 text-gray-300 dark:text-zinc-700 shrink-0 mt-0.5 stroke-dasharray-[2]" />
                )}
                
                <div className="leading-tight">
                  <div className={`text-[11.5px] font-medium ${
                    task.status === 'done' 
                      ? 'text-gray-400 dark:text-zinc-550 line-through font-normal' 
                      : task.status === 'active' 
                        ? 'text-indigo-900 dark:text-zinc-200 font-semibold' 
                        : 'text-gray-400 dark:text-zinc-500'
                  }`}>
                    {task.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <hr className="border-gray-100 dark:border-zinc-850" />

          {/* Related Workspace Integrations Suite */}
          <div className="space-y-1.5 text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500 block">
              Workspace Core Suites
            </span>
            <div className="grid grid-cols-1 gap-1">
              
              <div 
                onClick={() => setScreen('mcp')}
                className="group p-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-950/40 cursor-pointer transition-all hover:shadow-2xs flex items-center justify-between"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-5.5 h-5.5 rounded-md bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                    <Compass className="w-3 h-3" />
                  </div>
                  <div className="truncate text-left">
                    <div className="text-[10.5px] font-bold text-gray-800 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      MCP Broker Hub
                    </div>
                    <div className="text-[8.5px] text-gray-400 dark:text-zinc-500">
                      4 Active Brokers
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                  <ChevronRight className="w-2.5 h-2.5 text-gray-300 dark:text-zinc-700 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>

              <div 
                onClick={() => setScreen('plugins')}
                className="group p-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-950/40 cursor-pointer transition-all hover:shadow-2xs flex items-center justify-between"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-5.5 h-5.5 rounded-md bg-pink-50 dark:bg-pink-950/45 text-pink-600 dark:text-pink-400 flex items-center justify-center shrink-0">
                    <Layers className="w-3 h-3" />
                  </div>
                  <div className="truncate text-left">
                    <div className="text-[10.5px] font-bold text-gray-800 dark:text-zinc-200 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                      Plugins & Extensions
                    </div>
                    <div className="text-[8.5px] text-gray-400 dark:text-zinc-500">
                      3 Plugins Active
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                  <ChevronRight className="w-2.5 h-2.5 text-gray-300 dark:text-zinc-700 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>

              <div 
                onClick={() => setScreen('triggers')}
                className="group p-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-950/40 cursor-pointer transition-all hover:shadow-2xs flex items-center justify-between"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-5.5 h-5.5 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                    <Calendar className="w-3 h-3" />
                  </div>
                  <div className="truncate text-left">
                    <div className="text-[10.5px] font-bold text-gray-800 dark:text-zinc-200 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      Events & Cron Tables
                    </div>
                    <div className="text-[8.5px] text-gray-400 dark:text-zinc-500">
                      3 Trigger Actions
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                  <ChevronRight className="w-2.5 h-2.5 text-gray-300 dark:text-zinc-700 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>

              <div 
                onClick={() => setScreen('knowledge')}
                className="group p-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-950/40 cursor-pointer transition-all hover:shadow-2xs flex items-center justify-between"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-5.5 h-5.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <BookOpen className="w-3 h-3" />
                  </div>
                  <div className="truncate text-left">
                    <div className="text-[10.5px] font-bold text-gray-800 dark:text-zinc-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      Knowledge Base
                    </div>
                    <div className="text-[8.5px] text-gray-400 dark:text-zinc-500">
                      4 Vector Sources
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                  <ChevronRight className="w-2.5 h-2.5 text-gray-300 dark:text-zinc-700 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>

            </div>
          </div>

          <hr className="border-gray-100 dark:border-zinc-850" />

          {/* Inline Chat Messages */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500">Workspace sync agent chat</span>
            <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
              {messages.map((m, idx) => (
                <div 
                  key={idx} 
                  className={`p-2 rounded-lg text-[11px] leading-relaxed ${
                    m.sender === 'ai' 
                      ? 'bg-indigo-50/70 dark:bg-indigo-950/20 text-indigo-950 dark:text-indigo-300 border border-indigo-100/40 dark:border-indigo-950/20' 
                      : 'bg-white dark:bg-zinc-800 text-gray-800 dark:text-zinc-200 border border-gray-150 dark:border-zinc-700/60 ml-4'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
          </div>
        </div>

         {/* Credit Upgrade alert */}
        <div className="p-3 bg-zinc-100 dark:bg-zinc-950 border-t border-gray-200 dark:border-zinc-800 shrink-0 space-y-2">
          {credits < 200 ? (
            <div className="bg-amber-50 dark:bg-amber-950/25 p-2.5 rounded-lg border border-amber-200/40">
              <div className="flex gap-1.5 items-start text-amber-700 dark:text-amber-400">
                <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                <div className="text-[10.5px] font-medium">
                  Low credit reserve warning. You need more computing credits to execute container deployments.
                </div>
              </div>
              <button 
                onClick={async () => {
                  const redirectUrl = await checkoutCreditsPack("price_reserves_pack", 300);
                  if (redirectUrl) {
                    window.location.href = redirectUrl;
                  }
                }}
                className="w-full text-center py-1.5 mt-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs rounded-md transition-colors cursor-pointer"
              >
                Replenish +300 Credits
              </button>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-gray-400 dark:text-zinc-550">Prompt sync sandbox</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold font-mono">{credits} Cr</span>
              </div>
              
              <div className="flex bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg p-1 items-center gap-1">
                <input
                  type="text"
                  placeholder="Ask agent to write schema, add billing..."
                  value={userPrompt}
                  onChange={(e) => setUserPrompt(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleChatSend()}
                  className="w-full bg-transparent border-none outline-none font-sans text-xs px-1.5 text-gray-800 dark:text-zinc-100"
                />
                <button
                  type="button"
                  onClick={handleChatSend}
                  className="p-1 px-1.5 rounded-md bg-indigo-600 text-indigo-50 hover:bg-indigo-500 transition-colors cursor-pointer"
                >
                  <Send className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* 2. MAIN WORKSPACE (Tab selections, File hierarchy, Code edit canvas) */}
      <div className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-zinc-950">
        
        {/* Workspace Toolbar Tabs bar */}
        <div className="h-10 border-b border-gray-200 dark:border-zinc-850 bg-gray-50 dark:bg-zinc-950 flex items-center px-2 gap-1.5 shrink-0 justify-between select-none">
          <div className="flex items-center gap-1 overflow-x-auto">
            <button
              onClick={() => setActiveTab('code')}
              className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === 'code' 
                  ? 'border-indigo-600 text-indigo-600 font-bold dark:border-indigo-400 dark:text-indigo-400' 
                  : 'border-transparent text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              Code Editor
            </button>
            
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === 'preview' 
                  ? 'border-indigo-600 text-indigo-600 font-bold dark:border-indigo-400 dark:text-indigo-400' 
                  : 'border-transparent text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              Web Preview
            </button>

            <button
              onClick={() => setActiveTab('hist')}
              className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === 'hist' 
                  ? 'border-indigo-600 text-indigo-600 font-bold dark:border-indigo-400 dark:text-indigo-400' 
                  : 'border-transparent text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              Backups Log
            </button>

            <button
              onClick={() => setActiveTab('table')}
              className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === 'table' 
                  ? 'border-indigo-600 text-indigo-600 font-bold dark:border-indigo-400 dark:text-indigo-400' 
                  : 'border-transparent text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              SQL Database Tables
            </button>

            <button
              onClick={() => setActiveTab('doc')}
              className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === 'doc' 
                  ? 'border-indigo-600 text-indigo-600 font-bold dark:border-indigo-400 dark:text-indigo-400' 
                  : 'border-transparent text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              Documentation
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Quick deployment triggers */}
            <button
              onClick={() => alert("📤 Production Git merge pipeline triggered. Bundling NextJS structures and publishing to static container registry...")}
              className="bg-indigo-600 text-indigo-50 text-[11px] font-bold px-3 py-1.5 rounded-md hover:bg-indigo-500 transition-colors cursor-pointer"
            >
              Publish Live
            </button>

            {/* Extra action dropdown toggle */}
            <div className="relative">
              <button
                onClick={() => setIsMoreOpen(!isMoreOpen)}
                className="p-1 px-1.5 rounded-md border border-gray-250 dark:border-zinc-800 text-gray-400 hover:text-gray-650 dark:text-zinc-500 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-all cursor-pointer"
              >
                <MoreVertical className="w-3.5 h-3.5" />
              </button>

              {isMoreOpen && (
                <div className="absolute right-0 top-7.5 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg p-1.5 w-44 shadow-lg z-50 text-left">
                  <button 
                    onClick={() => { setIsMoreOpen(false); alert("📥 Generating ZIP package containing App.tsx, schemas, and configurations."); }}
                    className="w-full text-left px-2 py-1.5 text-xs text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-md transition-colors flex items-center gap-2"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download ZIP</span>
                  </button>
                  <button 
                    onClick={() => { setIsMoreOpen(false); handleDuplicateProject(); }}
                    className="w-full text-left px-2 py-1.5 text-xs text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-md transition-colors flex items-center gap-2"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Create workspace copy</span>
                  </button>
                  <button 
                    onClick={() => { setIsMoreOpen(false); setScreen('ps'); }}
                    className="w-full text-left px-2 py-1.5 text-xs text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-md transition-colors flex items-center gap-2"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>Project configurations</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Outer Editor Pane Layout split by Tree and Canvas */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* FILE TREE VIEW (Active only during editor workspace mapping) */}
          {activeTab === 'code' && (
            <div 
              className="bg-gray-100/50 dark:bg-zinc-950/80 border-r border-gray-200 dark:border-zinc-850 p-1.5 overflow-y-auto shrink-0 select-none h-full relative"
              style={{ width: `${fileTreeWidth}px` }}
            >
              <div 
                onClick={() => {
                  isDraggingTree.current = true;
                  document.body.classList.add('select-none');
                }}
                className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-indigo-500 z-50 transition-colors"
              />

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 px-1.5 py-1 text-xs font-semibold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">
                  Repository files
                </div>
                
                {/* Virtual tree nesting */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-[11.5px] text-gray-505 dark:text-zinc-400 px-1 py-0.5 font-medium">
                    <Folder className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span>client/src</span>
                  </div>
                  
                  <div className="pl-3.5 space-y-0.5">
                    {/* Source files interactive mapping */}
                    {Object.keys(filesCode).filter(v => v.endsWith('.tsx') || v.endsWith('.css')).map(fKey => {
                      const isActiveFile = selectedFile === fKey;
                      return (
                        <div
                          key={fKey}
                          onClick={() => setSelectedFile(fKey)}
                          className={`flex items-center gap-1 text-xs truncate px-2 py-1 rounded-md cursor-pointer transition-all ${
                            isActiveFile 
                              ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-semibold' 
                              : 'text-gray-500 dark:text-zinc-455 hover:bg-gray-200/50 dark:hover:bg-zinc-900/60'
                          }`}
                        >
                          <File className="w-3 h-3 text-gray-400 shrink-0" />
                          <span>{fKey}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1 text-[11.5px] text-gray-505 dark:text-zinc-400 px-1 py-0.5 font-medium">
                    <Folder className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span>drizzle/schema</span>
                  </div>

                  <div className="pl-3.5 space-y-0.5">
                    {/* Drizzle Table definitions schema map */}
                    {Object.keys(filesCode).filter(v => v.includes('schema')).map(fKey => {
                      const isActiveFile = selectedFile === fKey;
                      return (
                        <div
                          key={fKey}
                          onClick={() => setSelectedFile(fKey)}
                          className={`flex items-center gap-1 text-xs truncate px-2 py-1 rounded-md cursor-pointer transition-all ${
                            isActiveFile 
                              ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-semibold' 
                              : 'text-gray-500 dark:text-zinc-455 hover:bg-gray-200/50 dark:hover:bg-zinc-900/60'
                          }`}
                        >
                          <File className="w-3 h-3 text-gray-400 shrink-0" />
                          <span>{fKey}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1 text-[11.5px] text-gray-505 dark:text-zinc-400 px-1 py-0.5 font-medium mt-2">
                    <Folder className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span>sandbox/config</span>
                  </div>

                  <div className="pl-3.5 space-y-0.5">
                    {/* Config files interactive mapping */}
                    {Object.keys(filesCode).filter(v => v.endsWith('.json') || v.endsWith('.md') || v.includes('schedule')).map(fKey => {
                      const isActiveFile = selectedFile === fKey;
                      return (
                        <div
                          key={fKey}
                          onClick={() => setSelectedFile(fKey)}
                          className={`flex items-center gap-1 text-xs truncate px-2 py-1 rounded-md cursor-pointer transition-all ${
                            isActiveFile 
                              ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-semibold' 
                              : 'text-gray-500 dark:text-zinc-455 hover:bg-gray-200/50 dark:hover:bg-zinc-900/60'
                          }`}
                        >
                          <File className="w-3 h-3 text-gray-400 shrink-0" />
                          <span>{fKey}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2A. TAB: CODE EDITOR CANVAS */}
          {activeTab === 'code' && (
            <div className="flex-1 flex flex-col overflow-hidden bg-gray-50 dark:bg-zinc-950">
              <div className="p-1 px-3 bg-white dark:bg-zinc-900 border-b border-gray-150 dark:border-zinc-800 text-[10.5px] font-mono text-gray-400 dark:text-zinc-500 flex justify-between items-center select-none shrink-0">
                <span>Working directory: client / src / {selectedFile}</span>
                <span className="text-indigo-500 font-semibold font-sans">Editable Playground File</span>
              </div>
              
              <div className="flex-1 flex font-mono text-xs relative overflow-hidden bg-white dark:bg-[#0D0D0B]">
                {/* Visual Line Numbers decor */}
                <div className="w-9 bg-[#FAF9F5]/30 dark:bg-zinc-900/40 text-gray-300 dark:text-zinc-700 text-right pr-2 select-none pt-4 flex flex-col space-y-0.5 border-r border-gray-100 dark:border-zinc-850">
                  {Array.from({ length: 25 }, (_, i) => (
                    <span key={i} className="text-[10px] leading-relaxed">{i + 1}</span>
                  ))}
                </div>

                {/* Editable Code Box */}
                <textarea
                  value={filesCode[selectedFile]}
                  onChange={handleCodeChange}
                  className="flex-1 bg-transparent text-gray-800 dark:text-zinc-200 p-4 pt-4 outline-none border-none resize-none font-mono text-xs leading-relaxed focus:ring-0 whitespace-pre overflow-auto"
                  spellCheck="false"
                />
              </div>
            </div>
          )}

          {/* 2B. TAB: WEB PREVIEW */}
          {activeTab === 'preview' && (
            <div className="flex-1 flex flex-col overflow-hidden bg-gray-950 select-text">
              <div className="h-9 bg-zinc-900 border-b border-zinc-800 flex items-center px-3.5 gap-2 shrink-0 select-none">
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                
                <div className="flex-1 mx-4 bg-zinc-950 rounded border border-zinc-800 text-[10.5px] text-zinc-400 px-3 py-1 font-mono truncate max-w-sm">
                  masidy.ai/app/novadesk-sandbox-live
                </div>
                
                <button 
                  onClick={() => alert("🔗 Copied simulated site URL to clipboard!")}
                  className="p-1 rounded text-zinc-500 hover:text-indigo-400 hover:bg-zinc-800 transition-all cursor-pointer"
                  title="Copy Site Link"
                >
                  <Copy className="w-3 h-3" />
                </button>
              </div>

              {/* RENDERED WEB PREVIEW CONTAINER */}
              <div className="flex-1 bg-[#0A0A18] text-white flex flex-col justify-between overflow-y-auto">
                
                {/* Nav bar */}
                <div className="p-4 px-6 border-b border-white/5 flex justify-between items-center select-none shrink-0">
                  <div className="flex items-center gap-1.5 font-bold tracking-tight text-white">
                    <div className="w-4.5 h-4.5 rounded bg-indigo-600 flex items-center justify-center font-bold text-[9px]">N</div>
                    <span>{previewTitle}</span>
                  </div>
                  <div className="flex items-center gap-3.5 text-xs text-slate-400">
                    <span className="hover:text-white cursor-pointer transition-colors">Platform</span>
                    <span className="hover:text-white cursor-pointer transition-colors">Features</span>
                    <span className="hover:text-white cursor-pointer transition-colors">Pricing</span>
                    <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-md px-3 py-1 text-[11px] cursor-pointer transition-colors">
                      {previewCta}
                    </button>
                  </div>
                </div>

                {/* Hero Body */}
                <div className="py-20 md:py-28 text-center max-w-2xl mx-auto px-6 flex flex-col items-center justify-center flex-1">
                  <div className="text-[10px] uppercase tracking-widest bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 rounded-full px-3 py-1 font-bold mb-5 flex items-center gap-1 shadow-sm">
                    <Sparkles className="w-3 h-3 animate-pulse" />
                    <span>{previewTitle} PROTOTYPE STATUS</span>
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight tracking-tight text-white drop-shadow-xs">
                    {previewHeadline}
                  </h1>
                  
                  <p className="text-xs md:text-sm text-slate-400 mb-8 max-w-lg leading-relaxed font-sans">
                    {previewSub}
                  </p>

                  <div className="flex gap-3 shrink-0">
                    <button className="bg-gradient-to-r from-indigo-600 to-indigo-500 hover:opacity-90 text-white text-xs font-bold px-5 py-3 rounded-lg transition-transform hover:scale-[1.01] active:scale-95 cursor-pointer shadow-lg shadow-indigo-600/30">
                      {previewCta} →
                    </button>
                    <button className="border border-white/10 text-slate-300 hover:bg-white/5 text-xs font-bold px-5 py-3 rounded-lg transition-colors cursor-pointer">
                      Core Integrations
                    </button>
                  </div>
                </div>

                {/* Footer and dynamic watermark */}
                <div className="p-4 border-t border-white/5 flex items-center justify-between text-[10px] text-zinc-550 select-none shrink-0 px-6 font-sans">
                  <span>© 2026 {previewTitle}. All rights virtual.</span>
                  <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded px-2 py-0.5">
                    <span className="text-zinc-500">Rendered with</span>
                    <span className="text-indigo-400 hover:text-indigo-300 cursor-pointer font-bold font-mono transition-colors">Masidy AI ✕</span>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 2C. TAB: BACKUPS/CHECKPOINTS HISTORY */}
          {activeTab === 'hist' && (
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-1.5">
                  <History className="w-4.5 h-4.5 text-indigo-500" />
                  <span>Version Backup Log History</span>
                </h3>
                <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">
                  Revert, restore, or fork any previous automated task checkpoints. Masidy saves a backup with each edit sequence.
                </p>
              </div>

              <div className="space-y-3 max-w-2xl">
                {[
                  {
                    cp: 3,
                    title: "Checkpoint 3 — Interactive custom Hero elements",
                    time: "Today · 13:48",
                    changes: ["App.tsx hero updates done", "live-hero parameter edits sync"],
                    codeId: 3
                  },
                  {
                    cp: 2,
                    title: "Checkpoint 2 — Relational schema modeling",
                    time: "Today · 13:45",
                    changes: ["drizzle pgTable structure setup", "users dynamic table creation"],
                    codeId: 2
                  },
                  {
                    cp: 1,
                    title: "Checkpoint 1 — Project Initializer structures",
                    time: "Today · 13:42",
                    changes: ["folder scaffold constructed", "nextjs default template setup"],
                    codeId: 1
                  }
                ].map((item) => (
                  <div 
                    key={item.cp} 
                    className="border border-gray-200 dark:border-zinc-800 rounded-xl p-4 bg-gray-50 dark:bg-zinc-900/40 flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs font-bold text-gray-950 dark:text-zinc-100">{item.title}</div>
                      <div className="text-[10px] font-mono text-gray-400 dark:text-zinc-500 mt-0.5">{item.time}</div>
                      
                      <div className="mt-2 text-[10.5px] space-y-1">
                        {item.changes.map((ch, id) => (
                          <div key={id} className="text-gray-500 dark:text-zinc-455 flex items-center gap-1.5">
                            <span className="w-1 h-1 bg-indigo-500 rounded-full" />
                            <span>{ch}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleRestoreCheckpoint(item.codeId)}
                      className="px-2.5 py-1.5 rounded-lg border border-gray-250 dark:border-zinc-800 text-[11px] font-semibold text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 cursor-pointer transition-colors"
                    >
                      Restore Backup
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2D. TAB: SQL TABLE DATA PREVIEW */}
          {activeTab === 'table' && (
            <div className="flex-1 overflow-y-auto p-5 space-y-5 select-text">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <Table className="w-4.5 h-4.5 text-indigo-500" />
                    <span>Drizzle Schema PostgreSQL Tables</span>
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">
                    Real-time tables query results. Dynamic streaming updates from Vercel Postgres or sandbox memory buffers!
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsDbLoading(true);
                    Promise.all([fetchUsersTable(), fetchSubscriptionsTable()])
                      .then(([users, subs]) => {
                        setUsersRows(users || []);
                        setSubscriptionsRows(subs || []);
                      })
                      .catch(err => console.error(err))
                      .finally(() => setIsDbLoading(false));
                  }}
                  disabled={isDbLoading}
                  className="px-2.5 py-1 text-xs bg-indigo-600 hover:bg-indigo-500 text-white rounded font-bold transition-all flex items-center gap-1 cursor-pointer disabled:opacity-40"
                >
                  {isDbLoading ? "Reloading..." : "Sync DB"}
                </button>
              </div>

              {/* Users table */}
              <div className="border border-gray-200 dark:border-zinc-800 rounded-xl overflow-hidden max-w-3xl bg-white dark:bg-zinc-950">
                <div className="bg-gray-50 dark:bg-zinc-900 p-2.5 px-4 font-mono font-bold text-[11px] text-gray-700 dark:text-zinc-300 border-b border-gray-200 dark:border-zinc-800 flex justify-between items-center">
                  <span>drizzle_entity: users</span>
                  <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider font-sans">
                    {process.env.POSTGRES_URL ? "✓ PostgreSQL Linked" : "Sim Ready"}
                  </span>
                </div>
                
                <table className="w-full text-left text-xs text-gray-600 dark:text-zinc-400 border-collapse">
                  <thead>
                    <tr className="border-b border-gray-150 dark:border-zinc-800 text-gray-400">
                      <th className="p-3">id (serial)</th>
                      <th className="p-3">email (text)</th>
                      <th className="p-3">created_at (timestamp)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersRows.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="p-4 text-center text-gray-400">
                          {isDbLoading ? "Querying database..." : "No rows found in users table."}
                        </td>
                      </tr>
                    ) : (
                      usersRows.map((row, idx) => (
                        <tr key={row.id || idx} className="border-b border-gray-100 dark:border-zinc-850 hover:bg-gray-50 dark:hover:bg-zinc-900/30">
                          <td className="p-3 font-mono">{row.id}</td>
                          <td className="p-3 font-mono font-semibold text-gray-800 dark:text-zinc-200">{row.email}</td>
                          <td className="p-3 font-mono text-gray-400">{row.created_at || row.createdAt || "2026-05-24 01:50"}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Subscriptions table */}
              <div className="border border-gray-200 dark:border-zinc-800 rounded-xl overflow-hidden max-w-3xl bg-white dark:bg-zinc-950">
                <div className="bg-gray-50 dark:bg-zinc-900 p-2.5 px-4 font-mono font-bold text-[11px] text-gray-700 dark:text-zinc-300 border-b border-gray-200 dark:border-zinc-800 flex justify-between items-center">
                  <span>drizzle_entity: subscriptions</span>
                  <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider font-sans">
                    {process.env.POSTGRES_URL ? "✓ PostgreSQL Linked" : "Sim Ready"}
                  </span>
                </div>

                <table className="w-full text-left text-xs text-gray-600 dark:text-zinc-400 border-collapse">
                  <thead>
                    <tr className="border-b border-gray-150 dark:border-zinc-800 text-gray-400">
                      <th className="p-3">id (serial)</th>
                      <th className="p-3">user_id (integer)</th>
                      <th className="p-3">plan (text)</th>
                      <th className="p-3">credits (integer)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscriptionsRows.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="p-4 text-center text-gray-400">
                          {isDbLoading ? "Querying database..." : "No rows found in subscriptions table."}
                        </td>
                      </tr>
                    ) : (
                      subscriptionsRows.map((row, idx) => (
                        <tr key={row.id || idx} className="border-b border-gray-100 dark:border-zinc-850 hover:bg-gray-50 dark:hover:bg-zinc-900/30">
                          <td className="p-3 font-mono">{row.id}</td>
                          <td className="p-3 font-mono">{row.user_id || row.userId || 1}</td>
                          <td className="p-3"><span className="px-2 py-0.5 rounded text-[10px] bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400 font-bold uppercase">{row.plan}</span></td>
                          <td className="p-3 font-mono font-bold text-gray-800 dark:text-zinc-200">{row.credits}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* 2E. TAB: WORKSPACE DOCUMENTATION */}
          {activeTab === 'doc' && (
            <div className="flex-1 overflow-y-auto p-5 space-y-4 select-text max-w-3xl leading-relaxed">
              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-1.5">
                  <FileText className="w-4.5 h-4.5 text-indigo-500" />
                  <span>NovaDesk Architectural Blueprint</span>
                </h3>
                <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">
                  Draft documentation generated automatically for your review.
                </p>
              </div>

              <div className="markdown-body text-xs text-gray-600 dark:text-zinc-400 space-y-3 font-sans">
                <h4 className="font-bold text-xs uppercase text-indigo-500 tracking-wider">Project Overview</h4>
                <p>
                  NovaDesk represents a modular Next.js application designed to streamline multi-agent workflows across PG-hosted databases. The server endpoints utilize custom secure billing triggers to map subscriptions directly.
                </p>

                <h4 className="font-bold text-xs uppercase text-indigo-500 tracking-wider">Technology Stack Configurations</h4>
                <ul className="list-disc pl-4 space-y-1">
                  <li><strong>Core framework:</strong> Next.js 15 App routers</li>
                  <li><strong>Styling layout:</strong> Tailwind CSS & Lucide vector vectors</li>
                  <li><strong>Database ORM:</strong> Postgres via Drizzle models</li>
                  <li><strong>Deployment Node:</strong> Managed Edge server hosting</li>
                </ul>

                <h4 className="font-bold text-xs uppercase text-indigo-500 tracking-wider">Agent Checklist Progress</h4>
                <p>
                  The current deployment status maps at Checkpoint 3. The billing integration triggers and pull requests schedules are currently queued pending client credit topups.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
