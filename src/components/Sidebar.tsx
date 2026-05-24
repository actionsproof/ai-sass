import React from 'react';
import { Bot, Layers, Calendar, BookOpen, Plus, Settings, Grid, Copy, Cpu, Compass } from 'lucide-react';
import { ScreenId, Project } from '../types';

interface SidebarProps {
  currentScreen: ScreenId;
  setScreen: (scr: ScreenId) => void;
  projects: Project[];
  activeProject: Project | null;
  setActiveProject: (p: Project) => void;
  onNewProject: () => void;
  addCredits: (amt: number) => void;
}

export default function Sidebar({
  currentScreen,
  setScreen,
  projects,
  activeProject,
  setActiveProject,
  onNewProject,
  addCredits
}: SidebarProps) {

  const handleShareReferral = () => {
    addCredits(500);
    alert("🎉 Referral link copied! 500 Promo credits have been instantly added to your account simulation.");
  };

  return (
    <div className="w-54 bg-gray-50 dark:bg-zinc-950 border-r border-gray-200 dark:border-zinc-800 flex flex-col shrink-0 overflow-y-auto select-none h-full font-sans">
      <div className="flex flex-col flex-1 h-full min-w-[216px]">
        
        {/* Top Actions Link */}
        <div className="p-2 flex-1 overflow-y-auto shrink-0 space-y-0.5">
          <div
            onClick={() => setScreen('dashboard')}
            className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              currentScreen === 'dashboard'
                ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold'
                : 'text-gray-700 dark:text-zinc-300 hover:bg-gray-200/50 dark:hover:bg-zinc-900'
            }`}
          >
            <Plus className="w-3.5 h-3.5 stroke-[2]" />
            <span>New Task Command</span>
          </div>

          <div
            onClick={() => setScreen('ide')}
            className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              currentScreen === 'ide'
                ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold'
                : 'text-gray-700 dark:text-zinc-300 hover:bg-gray-200/50 dark:hover:bg-zinc-900'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Active Workspace</span>
          </div>

          <div
            onClick={() => setScreen('agents')}
            className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              currentScreen === 'agents'
                ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-semibold'
                : 'text-gray-500 hover:bg-gray-200/50 dark:text-zinc-400 dark:hover:bg-zinc-900'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI Agents Suite</span>
          </div>

          <div
            onClick={() => setScreen('mcp')}
            className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              currentScreen === 'mcp'
                ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-semibold'
                : 'text-gray-500 hover:bg-gray-200/50 dark:text-zinc-400 dark:hover:bg-zinc-900'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>MCP Hub Integrations</span>
          </div>

          <div
            onClick={() => setScreen('plugins')}
            className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              currentScreen === 'plugins'
                ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-semibold'
                : 'text-gray-500 hover:bg-gray-200/50 dark:text-zinc-400 dark:hover:bg-zinc-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Plugins Repository</span>
          </div>

          <div
            onClick={() => setScreen('triggers')}
            className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              currentScreen === 'triggers'
                ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-semibold'
                : 'text-gray-500 hover:bg-gray-200/50 dark:text-zinc-400 dark:hover:bg-zinc-900'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Triggers & cron tables</span>
          </div>

          <div
            onClick={() => setScreen('knowledge')}
            className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              currentScreen === 'knowledge'
                ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-semibold'
                : 'text-gray-500 hover:bg-gray-200/50 dark:text-zinc-400 dark:hover:bg-zinc-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Knowledge Library</span>
          </div>

          {/* Section: Projects list */}
          <div className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase pt-4 pb-1 px-2.5">
            Active Projects
          </div>

          <div
            onClick={onNewProject}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-500 dark:text-zinc-400 hover:bg-gray-200/50 dark:hover:bg-zinc-900 cursor-pointer transition-all hover:text-indigo-600"
          >
            <span className="font-bold text-sm">+</span>
            <span>Create new project</span>
          </div>

          {/* Section: Recent list */}
          <div className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase pt-4 pb-1 px-2.5">
            Recent Workspaces
          </div>

          <div className="space-y-0.5">
            {projects.map((proj) => {
              const isSelected = activeProject?.id === proj.id && currentScreen === 'ide';
              return (
                <div
                  key={proj.id}
                  onClick={() => {
                    setActiveProject(proj);
                    setScreen('ide');
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs truncate cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-semibold border-l-2 border-indigo-600 dark:border-indigo-400 pl-2'
                      : 'text-gray-500 dark:text-zinc-400 hover:bg-gray-200/50 dark:hover:bg-zinc-900'
                  }`}
                  title={proj.name}
                >
                  {proj.name}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Banner and Referral Option */}
        <div className="p-2 shrink-0 border-t border-gray-200/50 dark:border-zinc-800 bg-gray-100/40 dark:bg-zinc-950/40">
          <div
            onClick={handleShareReferral}
            className="group m-0.5 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg p-2.5 cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-900/40 transition-all hover:shadow-xs text-left"
          >
            <div className="text-[11px] font-semibold text-gray-800 dark:text-zinc-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              Refer friends, earn credits
            </div>
            <div className="text-[10px] text-gray-400 dark:text-zinc-500 mt-0.5">
              Receive 500 promo credits instantly per referral →
            </div>
          </div>

          {/* Sidebar footer toolbar */}
          <div className="flex items-center gap-1.5 mt-2.5 px-1.5">
            <button
              onClick={() => setScreen('settings')}
              className="w-7 h-7 rounded-md hover:bg-gray-200/60 dark:hover:bg-zinc-950 text-gray-400 hover:text-gray-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors flex items-center justify-center cursor-pointer"
              title="Global settings"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setScreen('projects')}
              className="w-7 h-7 rounded-md hover:bg-gray-200/60 dark:hover:bg-zinc-950 text-gray-400 hover:text-gray-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors flex items-center justify-center cursor-pointer"
              title="All projects dashboard"
            >
              <Grid className="w-3.5 h-3.5" />
            </button>
            <div className="ml-auto text-[9.5px] text-gray-300 dark:text-zinc-700 font-medium whitespace-nowrap pr-1">
              v1.4 build
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
