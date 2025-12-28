
import React, { useState, useEffect, useRef } from 'react';
import { Play, Terminal, Layers, FileCode, Cpu, ShieldCheck, Activity, RefreshCw } from 'lucide-react';
import { orchestratorService, AIAgent, ProjectFile, LogEntry } from '../../services/orchestratorService';
import { AgentCard } from './AgentCard';

export const OrchestratorUI: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [isRunning, setIsRunning] = useState(false);
    const [agents, setAgents] = useState<AIAgent[]>(orchestratorService.getAgents());
    const [files, setFiles] = useState<ProjectFile[]>([]);
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [progress, setProgress] = useState(0);

    const logEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const unsub = orchestratorService.subscribeToLogs((newLogs) => {
            setLogs([...newLogs]);
        });
        return unsub;
    }, []);

    const updateAgentStatus = (id: string, status: any) => {
        setAgents(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    };

    const handleFileGenerated = (file: ProjectFile) => {
        setFiles(prev => [...prev, file]);
        setProgress(prev => Math.min(prev + 15, 95));
    };

    const startOrchestration = async () => {
        if (!prompt.trim()) return;
        setIsRunning(true);
        setFiles([]);
        setProgress(5);
        
        // Reset agents
        setAgents(orchestratorService.getAgents());

        try {
            await orchestratorService.buildProject(prompt, updateAgentStatus, handleFileGenerated);
            setProgress(100);
        } catch (e) {
            console.error(e);
        } finally {
            setIsRunning(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-[#020617] text-white p-6 md:p-8 overflow-hidden">
            
            {/* Header */}
            <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 mb-2">
                        GraTech Orchestrator
                    </h1>
                    <p className="text-slate-400 text-sm">Autonomous Multi-Agent Project Synthesis • Claude • GPT-4 • Gemini</p>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
                    <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-emerald-500"/> SOVEREIGN MODE</span>
                    <span className="flex items-center gap-1"><Activity size={12} className="text-indigo-500"/> {isRunning ? 'RUNNING' : 'IDLE'}</span>
                </div>
            </div>

            {/* Input Section */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <label className="block text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">Project Directive</label>
                <div className="flex gap-4">
                    <input 
                        type="text" 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., Build a Python FastAPI backend with Redis caching and JWT auth..."
                        className="flex-1 bg-slate-950 border border-slate-700 text-white rounded-xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-medium placeholder-slate-600"
                        disabled={isRunning}
                        onKeyDown={(e) => e.key === 'Enter' && startOrchestration()}
                    />
                    <button 
                        onClick={startOrchestration}
                        disabled={isRunning || !prompt}
                        className={`px-8 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg ${
                            isRunning 
                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20 hover:scale-105'
                        }`}
                    >
                        {isRunning ? <RefreshCw className="animate-spin" size={20} /> : <Play size={20} />}
                        {isRunning ? 'BUILDING...' : 'INITIATE'}
                    </button>
                </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
                
                {/* Left Col: Agents Status */}
                <div className="space-y-4 lg:col-span-2 flex flex-col min-h-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {agents.map(agent => (
                            <AgentCard key={agent.id} agent={agent} />
                        ))}
                    </div>

                    {/* Live Log Console */}
                    <div className="flex-1 bg-black rounded-xl border border-slate-800 p-4 font-mono text-xs overflow-hidden flex flex-col relative">
                        <div className="flex items-center gap-2 text-slate-500 mb-3 pb-2 border-b border-slate-800">
                            <Terminal size={14} /> SYSTEM LOGS
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                            {logs.length === 0 && <div className="text-slate-600 italic">Ready for input...</div>}
                            {logs.map((log, i) => (
                                <div key={i} className="flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300">
                                    <span className="text-slate-600 min-w-[60px]">{log.timestamp.toLocaleTimeString([], {hour12:false, hour:'2-digit', minute:'2-digit', second:'2-digit'})}</span>
                                    <span className={`font-bold min-w-[80px] ${
                                        log.agentId === 'planner' ? 'text-fuchsia-400' :
                                        log.agentId === 'coder' ? 'text-blue-400' :
                                        log.agentId === 'reviewer' ? 'text-green-400' :
                                        log.agentId === 'executor' ? 'text-indigo-400' : 'text-slate-400'
                                    }`}>
                                        [{log.agentId.toUpperCase()}]
                                    </span>
                                    <span className="text-slate-300">{log.message}</span>
                                </div>
                            ))}
                            <div ref={logEndRef} />
                        </div>
                        {/* Matrix Rain Effect Overlay */}
                        <div className="absolute inset-0 pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/1/17/CRT_monitor_flicker.gif')] opacity-[0.02]"></div>
                    </div>
                </div>

                {/* Right Col: Output Files */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-0 flex flex-col overflow-hidden">
                    <div className="p-4 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
                        <h3 className="font-bold text-white flex items-center gap-2 text-sm">
                            <FileCode size={16} className="text-indigo-400" /> GENERATED ARTIFACTS
                        </h3>
                        <span className="text-xs text-slate-500">{files.length} Files</span>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-2 space-y-2">
                        {files.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-4 opacity-50">
                                <Layers size={48} />
                                <p className="text-sm">No artifacts generated yet.</p>
                            </div>
                        ) : (
                            files.map((file, idx) => (
                                <div key={idx} className="bg-slate-950 border border-slate-800 p-3 rounded-lg group hover:border-indigo-500/50 transition-colors">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <FileCode size={14} className={file.language === 'python' ? 'text-yellow-400' : 'text-blue-400'} />
                                            <span className="text-sm font-bold text-slate-200">{file.name}</span>
                                        </div>
                                        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20 uppercase">
                                            Generated
                                        </span>
                                    </div>
                                    <div className="bg-black/50 p-2 rounded text-[10px] font-mono text-slate-400 h-16 overflow-hidden relative">
                                        {file.content}
                                        <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-black to-transparent"></div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="p-4 border-t border-slate-800 bg-slate-950">
                        <div className="flex justify-between text-xs text-slate-400 mb-2">
                            <span>TOTAL PROGRESS</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 transition-all duration-500 ease-out"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
