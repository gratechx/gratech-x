
import React from 'react';
import { Bot, Loader2, CheckCircle, XCircle, Clock } from 'lucide-react';
import { AIAgent } from '../../services/orchestratorService';

interface AgentCardProps {
    agent: AIAgent;
}

export const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
    const getStatusIcon = () => {
        switch (agent.status) {
            case 'working': return <Loader2 size={18} className="animate-spin text-white" />;
            case 'done': return <CheckCircle size={18} className="text-emerald-400" />;
            case 'failed': return <XCircle size={18} className="text-red-400" />;
            case 'waiting': return <Clock size={18} className="text-amber-400" />;
            default: return <Bot size={18} className="text-slate-500" />;
        }
    };

    const getStatusBorder = () => {
        switch (agent.status) {
            case 'working': return 'border-indigo-500 shadow-lg shadow-indigo-500/20';
            case 'done': return 'border-emerald-500/50 bg-emerald-500/5';
            case 'failed': return 'border-red-500/50';
            default: return 'border-slate-800';
        }
    };

    return (
        <div className={`p-4 rounded-xl border bg-slate-900/50 backdrop-blur-sm transition-all duration-300 ${getStatusBorder()}`}>
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-slate-950 border border-slate-800 ${agent.color}`}>
                        <Bot size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-white text-sm">{agent.name}</h3>
                        <p className="text-[10px] text-slate-400 font-mono uppercase">{agent.model}</p>
                    </div>
                </div>
                <div>{getStatusIcon()}</div>
            </div>
            
            <div className="flex justify-between items-center text-[10px] text-slate-500 font-medium">
                <span className="uppercase tracking-wider">{agent.specialty}</span>
                {agent.status === 'working' && <span className="text-indigo-400 animate-pulse">PROCESSING...</span>}
                {agent.status === 'done' && <span className="text-emerald-500">COMPLETE</span>}
            </div>
        </div>
    );
};
