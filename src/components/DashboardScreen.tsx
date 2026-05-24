import React, { useState } from 'react';
import { Paperclip, Github, Monitor, Mic, ArrowRight, Sparkles } from 'lucide-react';

interface DashboardScreenProps {
  onAddTask: (taskTitle: string) => void;
  credits: number;
}

export default function DashboardScreen({ onAddTask, credits }: DashboardScreenProps) {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    onAddTask(inputText.trim());
    setInputText('');
  };

  const handleChipClick = (title: string) => {
    onAddTask(title);
  };

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 flex flex-col items-center justify-center p-6 md:p-12 overflow-y-auto font-sans relative">
      
      {/* Absolute floating graphics */}
      <div className="absolute w-72 h-72 bg-indigo-500/5 dark:bg-indigo-500/3 rounded-full blur-3xl top-1/4 left-1/4 pointer-events-none" />
      <div className="absolute w-96 h-96 bg-purple-500/5 dark:bg-purple-500/3 rounded-full blur-3xl bottom-1/4 right-1/4 pointer-events-none" />

      <div className="z-10 w-full max-w-xl text-center space-y-6">
        
        {/* Tier Upgrade Mini widget */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs">
          <span className="text-gray-400 dark:text-zinc-500 font-medium">Free Sim Account Tier</span>
          <div className="h-3 w-[1px] bg-gray-200 dark:bg-zinc-800" />
          <button 
            type="button" 
            onClick={() => alert("💎 Real payment options are disabled in the prototype simulation. You can click '+ credits' on the navigation bar to replenish credit balances instantly!")}
            className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 font-semibold cursor-pointer"
          >
            Upgrade Plan
          </button>
        </div>

        {/* Brand Banner */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-zinc-100">
            What can I do for you?
          </h1>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1.5">
            Type out code directives, system designs, or request research tables
          </p>
        </div>

      {/* Input box */}
      <form onSubmit={handleSubmit} className="w-full bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-3 shadow-md hover:shadow-lg dark:shadow-black/70 transition-all focus-within:ring-2 focus-within:ring-indigo-100 dark:focus-within:ring-indigo-950/40 focus-within:border-indigo-500 dark:focus-within:border-indigo-500 mb-3 text-left">
        <input
          type="text"
          placeholder="Build a developer portal SaaS with billing hooks..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="w-full bg-transparent outline-none border-none py-1.5 px-1 text-sm text-gray-800 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-650"
        />
        
        <div className="flex items-center justify-between border-t border-gray-100 dark:border-zinc-800/80 mt-2.5 pt-2">
          <div className="flex items-center gap-1">
            <button type="button" className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 dark:text-zinc-500 dark:hover:text-indigo-400 hover:bg-gray-50 dark:hover:bg-zinc-800/60 transition-all" title="Add design mockups or asset source files">
              <Paperclip className="w-3.5 h-3.5" />
            </button>
            <button type="button" className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 dark:text-zinc-500 dark:hover:text-indigo-400 hover:bg-gray-50 dark:hover:bg-zinc-800/60 transition-all" title="Import secure code repositories">
              <Github className="w-3.5 h-3.5" />
            </button>
            <button type="button" className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 dark:text-zinc-500 dark:hover:text-indigo-400 hover:bg-gray-50 dark:hover:bg-zinc-800/60 transition-all" title="Record screen preview">
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button type="button" className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 dark:text-zinc-500 dark:hover:text-indigo-400 hover:bg-gray-50 dark:hover:bg-zinc-800/60 transition-all" title="Audio voice commands">
              <Mic className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="submit"
            disabled={!inputText.trim()}
            className={`p-1.5 rounded-lg transition-all flex items-center justify-center ${
              inputText.trim() 
                ? 'bg-indigo-600 text-white hover:bg-indigo-500 cursor-pointer transform scale-102 shadow-xs' 
                : 'bg-gray-100 dark:bg-zinc-800 text-gray-400 dark:text-zinc-650 cursor-not-allowed border border-gray-150 dark:border-zinc-800'
            }`}
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>

      {/* Prompt suggestion chips */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-gray-400 max-w-lg mx-auto pt-2">
        {[
          "Create modern nextjs SaaS",
          "Build offline audio web app",
          "Configure primary database schema",
          "Write standard drizzle code models"
        ].map((chipValue, index) => (
            <button
              key={index}
              onClick={() => handleChipClick(chipValue)}
              type="button"
              className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-900/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/25 hover:border-indigo-200 dark:hover:border-indigo-900/40 text-gray-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all cursor-pointer"
            >
              {chipValue}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
