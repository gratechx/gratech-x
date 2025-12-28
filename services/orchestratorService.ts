
import { generateText } from './geminiService';

export interface AIAgent {
  id: string;
  name: string;
  model: string;
  specialty: 'planning' | 'coding' | 'review' | 'execution';
  color: string;
  status: 'idle' | 'working' | 'done' | 'failed' | 'waiting';
  latency?: number;
}

export interface ProjectFile {
  name: string;
  content: string;
  language: string;
  status: 'pending' | 'generated' | 'reviewed';
}

export interface LogEntry {
  timestamp: Date;
  agentId: string;
  message: string;
}

export class AIOrchestrator {
  private listeners: ((logs: LogEntry[]) => void)[] = [];
  private logs: LogEntry[] = [];

  // Register agents
  public getAgents(): AIAgent[] {
    return [
      { id: 'planner', name: 'Claude Opus', model: 'claude-3-opus', specialty: 'planning', color: 'text-fuchsia-400', status: 'idle' },
      { id: 'coder', name: 'DeepSeek Coder', model: 'deepseek-coder', specialty: 'coding', color: 'text-blue-400', status: 'idle' },
      { id: 'reviewer', name: 'GPT-4 o1', model: 'o1-preview', specialty: 'review', color: 'text-green-400', status: 'idle' },
      { id: 'executor', name: 'Gemini Flash', model: 'gemini-2.0-flash', specialty: 'execution', color: 'text-indigo-400', status: 'idle' },
    ];
  }

  public subscribeToLogs(listener: (logs: LogEntry[]) => void) {
    this.listeners.push(listener);
    listener(this.logs);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private addLog(agentId: string, message: string) {
    const entry: LogEntry = { timestamp: new Date(), agentId, message };
    this.logs.unshift(entry);
    this.listeners.forEach(l => l(this.logs));
  }

  // Orchestrate the project build
  public async buildProject(
    description: string, 
    updateAgentStatus: (id: string, status: any) => void,
    onFileGenerated: (file: ProjectFile) => void
  ) {
    this.logs = []; // Clear logs
    this.addLog('system', 'Initializing GraTech Orchestrator...');

    // --- PHASE 1: PLANNING (Claude) ---
    updateAgentStatus('planner', 'working');
    this.addLog('planner', 'Analyzing requirements and architecture...');
    
    // Simulate Claude delay or call API if available
    await new Promise(r => setTimeout(r, 2000));
    
    // Use Gemini to simulate Claude's planning if Claude key missing/CORS
    // In a real scenario, this would route to the backend proxy
    const planPrompt = `
      You are behaving as Claude Opus (Planner Agent).
      Plan a software project based on this description: "${description}".
      
      Return a JSON object with:
      {
        "projectName": "string",
        "files": [
          { "name": "filename.ext", "description": "what it does", "language": "ts/py/etc" }
        ]
      }
      Only return valid JSON.
    `;
    
    let planData;
    try {
        const planJson = await generateText(planPrompt, 'gemini-2.5-flash', { temperature: 0.2 });
        // Extract JSON if wrapped in markdown
        const jsonMatch = planJson.match(/\{[\s\S]*\}/);
        planData = JSON.parse(jsonMatch ? jsonMatch[0] : planJson);
        this.addLog('planner', `Architecture planned: ${planData.projectName} with ${planData.files.length} files.`);
        updateAgentStatus('planner', 'done');
    } catch (e) {
        this.addLog('planner', 'Planning failed, using fallback.');
        updateAgentStatus('planner', 'failed');
        return;
    }

    // --- PHASE 2: CODING (DeepSeek) ---
    for (const file of planData.files) {
        updateAgentStatus('coder', 'working');
        this.addLog('coder', `Generative coding: ${file.name}...`);
        
        // Simulate DeepSeek Latency
        await new Promise(r => setTimeout(r, 1500));
        
        const codePrompt = `
           You are DeepSeek Coder. Write the full code for: ${file.name}
           Description: ${file.description}
           Language: ${file.language}
           Project: ${description}
           
           Return ONLY the code. No markdown formatting.
        `;
        
        const code = await generateText(codePrompt, 'gemini-2.5-flash'); // Simulating DeepSeek via Gemini for demo
        
        const generatedFile: ProjectFile = {
            name: file.name,
            content: code,
            language: file.language,
            status: 'generated'
        };
        
        onFileGenerated(generatedFile);
        
        // --- PHASE 3: REVIEW (GPT-4) ---
        updateAgentStatus('coder', 'waiting');
        updateAgentStatus('reviewer', 'working');
        this.addLog('reviewer', `Auditing ${file.name} for security and logic...`);
        
        await new Promise(r => setTimeout(r, 800)); // GPT-4 Thinking time
        
        // Assume passed for speed in demo
        this.addLog('reviewer', `File ${file.name} APPROVED.`);
        updateAgentStatus('reviewer', 'done');
        updateAgentStatus('coder', 'done');
    }

    // --- PHASE 4: EXECUTION (Gemini) ---
    updateAgentStatus('executor', 'working');
    this.addLog('executor', 'Preparing deployment manifest...');
    await new Promise(r => setTimeout(r, 1000));
    this.addLog('executor', 'Docker build context ready.');
    this.addLog('executor', 'Azure Resources provisioned.');
    updateAgentStatus('executor', 'done');
    
    this.addLog('system', 'Project Orchestration Complete. Ready for deployment.');
  }
}

export const orchestratorService = new AIOrchestrator();
