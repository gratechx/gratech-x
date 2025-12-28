

export interface Message {
  id: string;
  sender: 'user' | 'agent' | 'system';
  role?: 'user' | 'assistant' | 'system'; // Compatibility alias
  text: string;
  content?: { text: string }; // Compatibility alias
  timestamp: Date;
  createdAt?: Date; // Compatibility alias
  agentName?: string;
  image?: string;
  video?: string; // Added for Veo
  isThinking?: boolean;
  modelUsed?: string;
  status?: 'sent' | 'delivered' | 'read' | 'failed';
  context?: {
    model: string;
    tokens: { prompt: number; completion: number; total: number };
  };
  metadata?: {
    processingTime?: number;
    memoryAccessed?: boolean;
    sources?: string[];
  };
  type?: MessageType;
}

export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  AUDIO = 'audio',
  VIDEO = 'video' // Added for Veo
}

export interface AgentStatus {
  name: string;
  status: 'active' | 'idle' | 'disconnected' | 'thinking';
  latency: number; // in ms
  model: string;
}

export interface NotificationItem {
  id: number;
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  time: string;
}

export type ViewState = 'dashboard' | 'chat' | 'live' | 'tasks' | 'portal' | 'resources' | 'about' | 'performance' | 'notifications' | 'settings' | 'ide' | 'orchestrator' | 'app-factory';

export interface PerformanceData {
  time: string;
  cpu: number;
  memory: number;
  network: number;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  dueDate: string | null;
  priority: 'low' | 'medium' | 'high';
  createdAt: number;
}

export interface MemoryEntry {
  id: string;
  content: string;
  type: 'conversation' | 'fact' | 'system_log' | 'github_issue' | 'github_pr';
  timestamp: number;
  tags: string[];
  metadata?: any;
  category?: 'FACT' | 'PREF' | 'TASK'; // Added for UI compatibility
}

// Compatibility interface for ChatBot UI
export interface MemoryItem {
  id: string;
  category: 'FACT' | 'PREF' | 'TASK';
  content: string;
  timestamp: number;
}

export interface KnowledgeNode {
  key: string;
  value: string;
  confidence: number;
  extractedAt: number;
}

export type Language = 'en' | 'ar';

export type ModelType = 'fast' | 'standard' | 'smart';

export enum AppMode {
  CHAT_FAST = 'fast',
  CHAT_SMART = 'smart',
  CHAT_STANDARD = 'standard'
}

export interface GeminiConfig {
  temperature: number;
  topK: number;
  topP: number;
  maxTokens: number;
  systemInstruction?: string;
  thinkingBudget?: number;
}

export type ChatRole = 'user' | 'model';