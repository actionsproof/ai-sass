import React, { useState } from 'react';
import { Project, ScreenId } from '../types';
import { Sparkles, Layout, Globe, Plus, SlidersHorizontal, Eye } from 'lucide-react';

interface ProjectsScreenProps {
  projects: Project[];
  setScreen: (scr: ScreenId) => void;
  setActiveProject: (p: Project) => void;
  onNewProject: () => void;
}

export default function ProjectsScreen({
  projects,
  setScreen,
  setActiveProject,
  onNewProject
}: ProjectsScreenProps) {
  const [filter, setFilter] = useState<'All' | 'Live' | 'Draft'>('All');

  const filteredProjects = projects.filter(p => {
    if (filter === 'All') return true;
    return p.status === filter;
  });

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 p-6 md:p-8 overflow-y-auto select-none font-sans">
      
      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-zinc-100">
            Developer Projects
          </h1>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            Monitor deployments, active workspace settings, and Git code branches.
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-2">
          {/* Segment Filter pills */}
          <div className="flex bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg p-0.5 text-xs text-gray-500">
            {(['All', 'Live', 'Draft'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  filter === f
                    ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 font-semibold shadow-xs'
                    : 'hover:text-gray-800 dark:hover:text-zinc-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            onClick={onNewProject}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-1 cursor-pointer transition-all shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create new</span>
          </button>
        </div>
      </div>

      {/* Grid containing items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        
        {/* Create new dashed trigger */}
        <div
          onClick={onNewProject}
          className="border-2 border-dashed border-gray-200 hover:border-indigo-400 dark:border-zinc-800 dark:hover:border-zinc-700 bg-white dark:bg-zinc-900/40 rounded-xl p-5 flex flex-col items-center justify-center gap-2.5 cursor-pointer hover:bg-indigo-50/20 dark:hover:bg-indigo-950/10 transition-all text-center min-h-[160px] group"
        >
          <div className="w-9 h-9 rounded-full bg-gray-50 group-hover:bg-indigo-50 dark:bg-zinc-900 flex items-center justify-center border border-gray-100 dark:border-zinc-800 transition-colors">
            <Plus className="w-4.5 h-4.5 text-gray-400 dark:text-zinc-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
          </div>
          <span className="text-xs font-semibold text-gray-400 dark:text-zinc-550 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            New Workspace Draft
          </span>
        </div>

        {/* Existing Projects card rendering */}
        {filteredProjects.map((p) => (
          <div
            key={p.id}
            onClick={() => {
              setActiveProject(p);
              setScreen('ide');
            }}
            className="relative bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-4 cursor-pointer hover:border-gray-300 dark:hover:border-zinc-700 hover:shadow-sm transition-all flex flex-col min-h-[160px] group"
          >
            {/* Visual Header box simulating wireframe previews */}
            <div className={`h-22 rounded-lg mb-3 flex items-center justify-center overflow-hidden border border-gray-100 dark:border-zinc-850 bg-gradient-to-br ${p.previewColor || 'from-[#0F0A2A] to-[#1A1040]'}`}>
              <div className="flex flex-col items-center gap-1 text-center p-3">
                <Layout className="w-5 h-5 text-indigo-400 drop-shadow-sm" />
                <span className="text-[10px] font-mono text-indigo-200/80 truncate max-w-[150px]">{p.name}</span>
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="text-xs font-bold text-gray-900 dark:text-zinc-100 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {p.name}
              </h3>
              
              <div className="flex items-center gap-2 text-[10.5px] text-gray-400 dark:text-zinc-500">
                <div className="flex items-center gap-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${p.status === 'Live' ? 'bg-emerald-500' : 'bg-gray-400'}`} />
                  <span className={p.status === 'Live' ? 'text-emerald-600 dark:text-emerald-400 font-medium' : ''}>{p.status}</span>
                </div>
                <span>·</span>
                <span>{p.updatedAt}</span>
              </div>
            </div>

            {/* Badge Indicator */}
            <span className={`absolute top-2.5 right-2.5 text-[9px] font-semibold px-2 py-0.5 rounded-md ${
              p.status === 'Live' 
                ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-400 border border-emerald-200/30' 
                : 'bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-400'
            }`}>
              {p.status}
            </span>
          </div>
        ))}

      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12 text-gray-400 dark:text-zinc-650">
          No projects found in this category. Click 'Create new' to start one!
        </div>
      )}

    </div>
  );
}
