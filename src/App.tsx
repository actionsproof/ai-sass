import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import LandingScreen from './components/LandingScreen';
import AuthScreen from './components/AuthScreen';
import DashboardScreen from './components/DashboardScreen';
import ProjectsScreen from './components/ProjectsScreen';
import WorkspaceIDE from './components/WorkspaceIDE';
import AgentsScreen from './components/AgentsScreen';
import ProjectSettings from './components/ProjectSettings';
import SettingsMain from './components/SettingsMain';
import McpHubScreen from './components/McpHubScreen';
import PluginsScreen from './components/PluginsScreen';
import TriggersScreen from './components/TriggersScreen';
import KnowledgeScreen from './components/KnowledgeScreen';
import { ScreenId, Project } from './types';
import { fetchCreditsBalance, addCreditsServer } from './utils/apiService';

export default function App() {
  const [currentScreen, setScreen] = useState<ScreenId>('landing');
  const [credits, setCredits] = useState(300);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [userEmail, setUserEmail] = useState('masidyfoundation@gmail.com');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isPremiumSubscription, setIsPremiumSubscription] = useState(() => {
    return localStorage.getItem('masidy_premium') === 'true';
  });

  // Initial mock projects registry
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 'proj_novadesk',
      name: 'Build NovaDesk Platform with Next.js',
      status: 'Live',
      updatedAt: '2 hrs ago',
      previewColor: 'from-[#0F0A2A] to-[#1A1040]'
    },
    {
      id: 'proj_unified_platform',
      name: 'Unified Hybrid-Developer Platform',
      status: 'Draft',
      updatedAt: '3 days ago',
      previewColor: 'from-zinc-900 to-zinc-950'
    },
    {
      id: 'proj_kiro',
      name: 'Kiro Agentic AI Development',
      status: 'Draft',
      updatedAt: '1 week ago',
      previewColor: 'from-blue-950 to-indigo-950'
    },
    {
      id: 'proj_typografical',
      name: 'Correcting Typographical Errors',
      status: 'Draft',
      updatedAt: '2 weeks ago',
      previewColor: 'from-slate-900 to-rose-950/40'
    }
  ]);

  const [activeProject, setActiveProject] = useState<Project | null>(projects[0]);

  // Handle credits replenish limits
  const addCredits = (amount: number) => {
    setCredits((prev) => prev + amount);
  };

  const handleUpdateProjectName = (newName: string) => {
    if (!activeProject) return;
    
    // Update name dynamically across states
    setActiveProject(prev => prev ? { ...prev, name: newName } : null);
    setProjects(prev => prev.map(p => {
      if (p.id === activeProject.id) {
        return { ...p, name: newName };
      }
      return p;
    }));
  };

  const handleAddTask = (taskTitle: string) => {
    const newProj: Project = {
      id: `proj_${Math.random().toString(36).substr(2, 9)}`,
      name: taskTitle,
      status: 'Draft',
      updatedAt: 'Just now',
      previewColor: 'from-indigo-950 via-purple-950 to-[#0A0A18]'
    };

    setProjects(prev => [newProj, ...prev]);
    setActiveProject(newProj);
    setScreen('ide');
  };

  const handleNewProject = () => {
    handleAddTask('Untitled Developer Sandbox Project');
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Synchronise system settings initial data
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Dynamically load real balance from server-side ledger and process Stripe responses
  useEffect(() => {
    async function syncCreditsAndCheckout() {
      const searchParams = new URLSearchParams(window.location.search);
      if (searchParams.get('checkout') === 'credits_success') {
        const addedAmount = Number(searchParams.get('amount')) || 120;
        const currentCredits = await addCreditsServer(addedAmount);
        if (currentCredits !== null) {
          setCredits(currentCredits);
        } else {
          setCredits(prev => prev + addedAmount);
        }
        // Clean URL params gracefully
        window.history.replaceState({}, document.title, window.location.pathname);
        alert(`🎈 Billing Success: Succeeded processing. Added ${addedAmount} Masidy credits to your balance!`);
      } else if (searchParams.get('checkout') === 'subscription_success') {
        const addedAmount = 2500; // Credit them 2500 credits for premium membership
        const currentCredits = await addCreditsServer(addedAmount);
        if (currentCredits !== null) {
          setCredits(currentCredits);
        } else {
          setCredits(prev => prev + addedAmount);
        }
        localStorage.setItem('masidy_premium', 'true');
        setIsPremiumSubscription(true);
        window.history.replaceState({}, document.title, window.location.pathname);
        alert('🎉 Subscription Active: Welcome to Masidy Premium! Serverless Postgres has been synchronized, and 2,500 credits are loaded.');
      } else {
        const currentBal = await fetchCreditsBalance();
        setCredits(currentBal);
      }
    }
    syncCreditsAndCheckout();
  }, [currentScreen]);

  // Is layout rendering full sidebar shell (App Screens)
  const isAppShellPage = currentScreen !== 'landing' && currentScreen !== 'auth';

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-white dark:bg-zinc-950 text-gray-950 dark:text-zinc-50 transition-colors">
      
      {/* 1. Global Navigation header aligned with specifications */}
      <Header
        currentScreen={currentScreen}
        setScreen={setScreen}
        credits={credits}
        addCredits={addCredits}
        theme={theme}
        toggleTheme={toggleTheme}
        userEmail={userEmail}
        isSidebarCollapsed={isSidebarCollapsed}
        setIsSidebarCollapsed={setIsSidebarCollapsed}
        projectName={activeProject?.name}
        isPremiumSubscription={isPremiumSubscription}
      />

      <div className="flex-1 flex overflow-hidden relative">
        
        {/* 2. Global application Sidebar left rail */}
        {isAppShellPage && !isSidebarCollapsed && (
          <Sidebar
            currentScreen={currentScreen}
            setScreen={setScreen}
            projects={projects}
            activeProject={activeProject}
            setActiveProject={setActiveProject}
            onNewProject={handleNewProject}
            addCredits={addCredits}
          />
        )}

        {/* 3. Outer Screen switch routing */}
        {currentScreen === 'landing' && (
          <LandingScreen 
            setScreen={setScreen} 
            onSearchSubmit={handleAddTask} 
            userEmail={userEmail}
          />
        )}

        {currentScreen === 'auth' && (
          <AuthScreen 
            setScreen={setScreen} 
            setUserEmail={setUserEmail} 
          />
        )}

        {currentScreen === 'dashboard' && (
          <DashboardScreen 
            onAddTask={handleAddTask} 
            credits={credits} 
          />
        )}

        {currentScreen === 'projects' && (
          <ProjectsScreen
            projects={projects}
            setScreen={setScreen}
            setActiveProject={setActiveProject}
            onNewProject={handleNewProject}
          />
        )}

        {currentScreen === 'ide' && (
          <WorkspaceIDE
            activeProject={activeProject}
            addCredits={addCredits}
            credits={credits}
            setScreen={setScreen}
            onUpdateProjectName={handleUpdateProjectName}
          />
        )}

        {currentScreen === 'agents' && (
          <AgentsScreen 
            setScreen={setScreen} 
          />
        )}

        {currentScreen === 'mcp' && (
          <McpHubScreen 
            setScreen={setScreen} 
          />
        )}

        {currentScreen === 'plugins' && (
          <PluginsScreen 
            setScreen={setScreen} 
          />
        )}

        {currentScreen === 'triggers' && (
          <TriggersScreen 
            setScreen={setScreen} 
          />
        )}

        {currentScreen === 'knowledge' && (
          <KnowledgeScreen 
            setScreen={setScreen} 
          />
        )}

        {currentScreen === 'ps' && (
          <ProjectSettings
            activeProject={activeProject}
            onUpdateProjectName={handleUpdateProjectName}
            setScreen={setScreen}
          />
        )}

        {currentScreen === 'settings' && (
          <SettingsMain
            setScreen={setScreen}
            theme={theme}
            setTheme={setTheme}
            userEmail={userEmail}
          />
        )}

      </div>

      {/* 4. Bottom Screen Navigation Switcher to jump between sandbox features */}
      {isAppShellPage && (
        <div 
          className="fixed bottom-3.5 left-1/2 -translate-x-1/2 z-50 bg-gray-900/95 dark:bg-zinc-900/95 backdrop-blur-md rounded-xl p-1 shadow-2xl flex gap-1.5 border border-white/5 select-none"
          role="navigation"
          aria-label="Screen switcher demo rail"
        >
          {[
            { id: 'landing', label: 'Landing' },
            { id: 'auth', label: 'Auth' },
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'projects', label: 'Projects' },
            { id: 'ide', label: 'IDE' },
            { id: 'agents', label: 'Agents' },
            { id: 'settings', label: 'Settings' }
          ].map((item) => {
            const isActive = currentScreen === item.id || (item.id === 'ide' && currentScreen === 'ps');
            return (
              <button
                key={item.id}
                onClick={() => {
                  setScreen(item.id as ScreenId);
                  // Expand sidebar if switching back into workspace actions
                  if (item.id !== 'landing' && item.id !== 'auth') {
                    setIsSidebarCollapsed(false);
                  }
                }}
                className={`px-3 py-1 text-[11px] font-bold rounded-lg cursor-pointer transition-all ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'text-gray-400 dark:text-zinc-500 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

    </div>
  );
}
