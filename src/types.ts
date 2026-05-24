export type ScreenId = 'landing' | 'auth' | 'dashboard' | 'projects' | 'ide' | 'agents' | 'ps' | 'settings' | 'mcp' | 'plugins' | 'triggers' | 'knowledge';

export interface Project {
  id: string;
  name: string;
  status: 'Live' | 'Draft';
  updatedAt: string;
  previewColor?: string;
  customText?: string;
  domain?: string | null;
  databaseAttached?: boolean;
  storageUsed?: number;
}

export interface WebPageContent {
  headline: string;
  description: string;
  primaryCta: string;
}

export interface TaskStep {
  id: string;
  label: string;
  status: 'done' | 'active' | 'pending';
}

export interface McpTool {
  name: string;
  description: string;
  category: 'Dev' | 'Ops' | 'Data' | 'Productivity';
  badgeStyle?: string;
}
