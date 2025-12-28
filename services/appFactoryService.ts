
import { generateText } from './geminiService';

export interface FactoryAgent {
    id: string;
    name: string;
    role: string;
    model: string;
    status: 'idle' | 'working' | 'done' | 'failed';
    currentAction: string;
    progress: number;
}

export interface BuildArtifact {
    platform: 'ios' | 'android' | 'web' | 'desktop' | 'backend';
    status: 'pending' | 'building' | 'complete' | 'failed';
    version: string;
    size?: string;
}

const BASE_URL = localStorage.getItem('gratech_backend_url') || 'http://localhost:8000';

export class AppFactory {
    private listeners: ((agents: FactoryAgent[], logs: string[], artifacts: BuildArtifact[]) => void)[] = [];
    private agents: FactoryAgent[] = [
        { id: 'claude', name: 'Claude Opus', role: 'Chief Architect', model: 'claude-3-opus', status: 'idle', currentAction: 'Waiting for orders...', progress: 0 },
        { id: 'gpt4', name: 'GPT-4 o1', role: 'Database Engineer', model: 'gpt-4-o1', status: 'idle', currentAction: 'Waiting for architecture...', progress: 0 },
        { id: 'deepseek', name: 'DeepSeek V3', role: 'Backend Dev', model: 'deepseek-coder', status: 'idle', currentAction: 'Ready to code...', progress: 0 },
        { id: 'gemini', name: 'Gemini 1.5', role: 'Frontend/UI', model: 'gemini-1.5-pro', status: 'idle', currentAction: 'Ready to design...', progress: 0 },
        { id: 'mistral', name: 'Mistral Large', role: 'QA & Testing', model: 'mistral-large', status: 'idle', currentAction: 'Ready to test...', progress: 0 },
    ];
    private logs: string[] = [];
    private artifacts: BuildArtifact[] = [
        { platform: 'ios', status: 'pending', version: '1.0.0' },
        { platform: 'android', status: 'pending', version: '1.0.0' },
        { platform: 'web', status: 'pending', version: '1.0.0' },
        { platform: 'backend', status: 'pending', version: '1.0.0' },
        { platform: 'desktop', status: 'pending', version: '1.0.0' },
    ];

    public subscribe(listener: (agents: FactoryAgent[], logs: string[], artifacts: BuildArtifact[]) => void) {
        this.listeners.push(listener);
        listener(this.agents, this.logs, this.artifacts);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    private emit() {
        this.listeners.forEach(l => l([...this.agents], [...this.logs], [...this.artifacts]));
    }

    private updateAgent(id: string, updates: Partial<FactoryAgent>) {
        this.agents = this.agents.map(a => a.id === id ? { ...a, ...updates } : a);
        this.emit();
    }

    private updateArtifact(platform: string, updates: Partial<BuildArtifact>) {
        this.artifacts = this.artifacts.map(a => a.platform === platform ? { ...a, ...updates } : a);
        this.emit();
    }

    private addLog(msg: string) {
        const time = new Date().toLocaleTimeString();
        this.logs.unshift(`[${time}] ${msg}`);
        this.emit();
    }

    public async startProduction(description: string) {
        this.logs = [];
        this.agents.forEach(a => { a.status = 'working'; a.progress = 5; a.currentAction = 'Initializing...'; });
        this.emit();

        try {
            // Call Backend to start build job
            const response = await fetch(`${BASE_URL}/api/v1/factory/generate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ description })
            });

            if (!response.ok) throw new Error('Failed to initiate factory job');

            const reader = response.body?.getReader();
            if (!reader) throw new Error('No response stream');

            // Stream progress updates from backend
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                
                const chunk = new TextDecoder().decode(value);
                const lines = chunk.split('\n');
                
                for (const line of lines) {
                    if (!line.trim()) continue;
                    try {
                        const event = JSON.parse(line);
                        
                        // Handle Log Events
                        if (event.type === 'log') {
                            this.addLog(event.message);
                        }
                        
                        // Handle Agent Updates
                        if (event.type === 'agent_update') {
                            this.updateAgent(event.agentId, { 
                                status: event.status, 
                                currentAction: event.action, 
                                progress: event.progress 
                            });
                        }

                        // Handle Artifact Updates
                        if (event.type === 'artifact_update') {
                            this.updateArtifact(event.platform, { 
                                status: event.status, 
                                size: event.size 
                            });
                        }

                    } catch (e) {
                        console.warn("Failed to parse factory event", line);
                    }
                }
            }

            this.agents.forEach(a => { a.status = 'done'; a.progress = 100; a.currentAction = 'Idle'; });
            this.emit();

        } catch (error: any) {
            this.addLog(`CRITICAL FAILURE: ${error.message}`);
            this.agents.forEach(a => a.status = 'failed');
            this.emit();
        }
    }
}

export const appFactoryService = new AppFactory();
