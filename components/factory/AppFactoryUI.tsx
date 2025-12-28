
import React, { useState, useEffect, useRef } from 'react';
import { Factory, Play, Code, Smartphone, Monitor, Database, Terminal, CheckCircle, Package, Cloud, Cpu, ArrowRight, Download, Activity } from 'lucide-react';
import { appFactoryService, FactoryAgent, BuildArtifact } from '../../services/appFactoryService';

export const AppFactoryUI: React.FC = () => {
    const [description, setDescription] = useState('');
    const [isBuilding, setIsBuilding] = useState(false);
    const [agents, setAgents] = useState<FactoryAgent[]>([]);
    const [logs, setLogs] = useState<string[]>([]);
    const [artifacts, setArtifacts] = useState<BuildArtifact[]>([]);
    const logEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const unsub = appFactoryService.subscribe((updatedAgents, updatedLogs, updatedArtifacts) => {
            setAgents(updatedAgents);
            setLogs(updatedLogs);
            setArtifacts(updatedArtifacts);
        });
        return unsub;
    }, []);

    const handleBuild = async () => {
        if (!description.trim()) return;
        setIsBuilding(true);
        await appFactoryService.startProduction(description);
        setIsBuilding(false);
    };

    return (
        <div className="flex flex-col h-full bg-[#050505] text-white p-6 overflow-hidden relative">
            
            {/* Background Industrial Effect */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[100px] pointer-events-none"></div>

            {/* Header */}
            <div className="mb-8 flex justify-between items-end z-10">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-tighter flex items-center gap-3 text-amber-500">
                        <Factory size={36} /> GraTech App Factory
                    </h1>
                    <p className="text-slate-500 font-mono text-sm mt-2">Sovereign Multi-Platform Manufacturing Plant • Backend API Stream</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-500 text-xs font-bold animate-pulse">
                    <Activity size={14} /> FACTORY ONLINE
                </div>
            </div>

            {/* Input Control */}
            <div className="bg-slate-900 border border-slate-800 p-1 rounded-2xl flex gap-2 shadow-2xl mb-8 z-10">
                <input 
                    type="text" 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your app (e.g., 'A delivery app with map tracking and payments')"
                    className="flex-1 bg-transparent px-6 py-4 text-white placeholder-slate-600 outline-none font-medium"
                    disabled={isBuilding}
                    onKeyDown={(e) => e.key === 'Enter' && handleBuild()}
                />
                <button 
                    onClick={handleBuild}
                    disabled={isBuilding || !description}
                    className={`px-8 py-2 rounded-xl font-bold flex items-center gap-2 transition-all ${
                        isBuilding 
                        ? 'bg-slate-800 text-slate-500' 
                        : 'bg-amber-600 hover:bg-amber-500 text-black shadow-[0_0_20px_rgba(217,119,6,0.4)]'
                    }`}
                >
                    {isBuilding ? 'STREAMING BUILD...' : 'START PRODUCTION'}
                    {!isBuilding && <Play size={18} fill="currentColor" />}
                </button>
            </div>

            <div className="flex-1 grid grid-cols-12 gap-6 min-h-0 z-10">
                
                {/* LEFT: Production Line (Agents) */}
                <div className="col-span-12 lg:col-span-3 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Production Crew</h3>
                    {agents.map(agent => (
                        <div key={agent.id} className={`p-4 rounded-xl border transition-all relative overflow-hidden ${
                            agent.status === 'working' ? 'bg-amber-950/20 border-amber-500/50 shadow-lg shadow-amber-900/20' : 
                            agent.status === 'done' ? 'bg-slate-900 border-emerald-500/30' : 
                            'bg-slate-900 border-slate-800 opacity-70'
                        }`}>
                            {agent.status === 'working' && (
                                <div className="absolute bottom-0 left-0 h-1 bg-amber-500 transition-all duration-300" style={{ width: `${agent.progress}%` }}></div>
                            )}
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${
                                        agent.id === 'claude' ? 'bg-fuchsia-500/20 text-fuchsia-400' :
                                        agent.id === 'gpt4' ? 'bg-green-500/20 text-green-400' :
                                        agent.id === 'deepseek' ? 'bg-blue-500/20 text-blue-400' :
                                        agent.id === 'gemini' ? 'bg-indigo-500/20 text-indigo-400' :
                                        'bg-slate-700/50 text-slate-300'
                                    }`}>
                                        <Cpu size={18} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm text-white">{agent.name}</h4>
                                        <span className="text-[10px] text-slate-400 uppercase">{agent.role}</span>
                                    </div>
                                </div>
                                {agent.status === 'done' && <CheckCircle size={16} className="text-emerald-500" />}
                            </div>
                            <div className="text-xs font-mono text-slate-300 truncate">
                                {agent.currentAction}
                            </div>
                        </div>
                    ))}
                </div>

                {/* CENTER: The Holodeck (Live Preview) */}
                <div className="col-span-12 lg:col-span-6 bg-slate-900/50 border border-slate-800 rounded-2xl p-6 flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent opacity-20"></div>
                    
                    <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
                        <div className="flex items-center gap-2 text-amber-500 font-bold text-sm">
                            <Activity size={16} className={isBuilding ? "animate-spin" : ""} />
                            LIVE ASSEMBLY FEED
                        </div>
                        <div className="flex gap-2">
                            <span className="px-2 py-0.5 bg-slate-800 rounded text-[10px] text-slate-400 font-mono">FRAME: 60FPS</span>
                            <span className="px-2 py-0.5 bg-slate-800 rounded text-[10px] text-slate-400 font-mono">LATENCY: 12ms</span>
                        </div>
                    </div>

                    <div className="flex-1 flex items-center justify-center gap-8 min-h-0">
                        {/* Mobile Preview */}
                        <div className="relative w-[280px] h-[500px] bg-black border-4 border-slate-800 rounded-[3rem] shadow-2xl flex flex-col overflow-hidden ring-4 ring-black">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-b-xl z-20"></div>
                            
                            {/* Mobile Screen Content */}
                            <div className="flex-1 bg-slate-100 relative overflow-hidden">
                                {isBuilding ? (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                         <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                                         <span className="text-xs text-slate-500 font-mono animate-pulse">STREAMING FROM BACKEND...</span>
                                    </div>
                                ) : (
                                    <div className="flex flex-col h-full">
                                        <div className="h-16 bg-indigo-600 shadow-md"></div>
                                        <div className="p-4 space-y-3">
                                            <div className="h-24 bg-white rounded-xl shadow-sm"></div>
                                            <div className="h-24 bg-white rounded-xl shadow-sm"></div>
                                            <div className="h-24 bg-white rounded-xl shadow-sm"></div>
                                        </div>
                                        <div className="mt-auto h-16 bg-white border-t flex justify-around items-center px-4">
                                            <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                                            <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                                            <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT: Output & Logs */}
                <div className="col-span-12 lg:col-span-3 flex flex-col gap-6 min-h-0">
                    
                    {/* Artifacts */}
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Package size={14} /> Shipping Manifest
                        </h3>
                        <div className="space-y-2">
                            {artifacts.map(art => (
                                <div key={art.platform} className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800">
                                    <div className="flex items-center gap-2">
                                        {art.platform === 'ios' || art.platform === 'android' ? <Smartphone size={14} className="text-slate-400"/> : 
                                         art.platform === 'web' ? <Cloud size={14} className="text-slate-400"/> :
                                         art.platform === 'backend' ? <Database size={14} className="text-slate-400"/> :
                                         <Monitor size={14} className="text-slate-400"/>}
                                        <span className="text-xs font-bold uppercase text-slate-300">{art.platform}</span>
                                    </div>
                                    {art.status === 'complete' ? (
                                        <button className="text-[10px] bg-amber-500 hover:bg-amber-400 text-black px-2 py-0.5 rounded font-bold flex items-center gap-1">
                                            <Download size={10} /> {art.size}
                                        </button>
                                    ) : (
                                        <span className={`text-[10px] font-mono ${art.status === 'building' ? 'text-amber-500 animate-pulse' : 'text-slate-600'}`}>
                                            {art.status.toUpperCase()}
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Matrix Logs */}
                    <div className="flex-1 bg-black border border-slate-800 rounded-xl p-3 font-mono text-[10px] text-green-500/80 overflow-y-auto custom-scrollbar flex flex-col relative">
                        <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/1/17/CRT_monitor_flicker.gif')] opacity-[0.05] pointer-events-none"></div>
                        <div className="mb-2 text-slate-500 border-b border-slate-800 pb-1 sticky top-0 bg-black z-10">
                            >_ FACTORY_STREAM.tail -f
                        </div>
                        <div className="space-y-1">
                            {logs.map((log, i) => (
                                <div key={i} className="break-all opacity-80 hover:opacity-100">{log}</div>
                            ))}
                            <div ref={logEndRef} />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
