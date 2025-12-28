
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, Command, FileCode, GitBranch, Cloud, Terminal } from 'lucide-react';
import { toastService } from '../../services/toastService';

interface CommandItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    action: () => void;
    category: 'Command' | 'File';
    subLabel?: string;
}

interface CommandPaletteProps {
    onClose: () => void;
    onFileSelect: (file: any) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ onClose, onFileSelect }) => {
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const paletteRef = useRef<HTMLDivElement>(null);

    // Static list of commands and a few representative files
    const allItems: CommandItem[] = useMemo(() => [
        { id: 'git-status', label: 'Git: Status', icon: <GitBranch size={16} />, category: 'Command', action: () => toastService.info('Running git status...') },
        { id: 'git-commit', label: 'Git: Commit', icon: <GitBranch size={16} />, category: 'Command', action: () => toastService.info('Opening commit dialog...') },
        { id: 'azure-deploy', label: 'Azure: Deploy to Production', icon: <Cloud size={16} />, category: 'Command', action: () => toastService.success('Deployment initiated!') },
        { id: 'term-clear', label: 'Terminal: Clear', icon: <Terminal size={16} />, category: 'Command', action: () => toastService.info('Terminal cleared.') },
        { id: 'file-main-py', label: 'main.py', icon: <FileCode size={16} className="text-yellow-400" />, category: 'File', subLabel: 'backend/main.py', action: () => onFileSelect({ name: 'main.py', language: 'python', content: 'from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/")\ndef read_root():\n    return {"Hello": "World"}' }) },
        { id: 'file-app-tsx', label: 'App.tsx', icon: <FileCode size={16} className="text-blue-400" />, category: 'File', subLabel: 'frontend/src/App.tsx', action: () => onFileSelect({ name: 'App.tsx', language: 'typescript', content: 'import React from "react";\n\nexport default function App() {\n  return <h1>Hello Nexus</h1>;\n}' }) },
        { id: 'file-docker', label: 'docker-compose.yml', icon: <FileCode size={16} />, category: 'File', subLabel: '.', action: () => onFileSelect({ name: 'docker-compose.yml', language: 'yaml', content: 'services:\n  web:\n    build: .\n    ports:\n      - "8000:8000"' }) },
    ], [onFileSelect]);

    const filteredItems = useMemo(() => {
        const lowerQuery = query.toLowerCase();
        return allItems.filter(item => 
            item.label.toLowerCase().includes(lowerQuery) || 
            item.subLabel?.toLowerCase().includes(lowerQuery)
        );
    }, [allItems, query]);

    useEffect(() => {
        inputRef.current?.focus();
        
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex(prev => (prev + 1) % filteredItems.length);
            }
            if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
            }
            if (e.key === 'Enter') {
                e.preventDefault();
                if (filteredItems[selectedIndex]) {
                    filteredItems[selectedIndex].action();
                    onClose();
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose, filteredItems, selectedIndex]);

    useEffect(() => {
        setSelectedIndex(0);
    }, [query]);

    return (
        <div 
            className="fixed inset-0 z-[100] flex items-start justify-center pt-20 bg-black/40 backdrop-blur-[1px]"
            onClick={onClose}
        >
            <div 
                ref={paletteRef}
                className="w-full max-w-xl bg-[#252526] rounded-lg shadow-2xl border border-[#333333] overflow-hidden animate-in fade-in zoom-in-95 duration-100"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex items-center px-4 py-3 border-b border-[#333333]">
                    <Search className="text-slate-500 mr-3" size={18} />
                    <input 
                        ref={inputRef}
                        type="text" 
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        placeholder="Type a command or file name..."
                        className="flex-1 bg-transparent text-[#cccccc] outline-none text-sm font-medium"
                    />
                    <div className="flex items-center gap-1 ml-4 opacity-50">
                        <kbd className="px-1.5 py-0.5 bg-[#333333] rounded text-[10px] font-mono">ESC</kbd>
                    </div>
                </div>

                <div className="max-h-[400px] overflow-y-auto py-2 custom-scrollbar">
                    {filteredItems.length === 0 ? (
                        <div className="px-4 py-8 text-center text-slate-500 text-sm italic">
                            No matching commands or files found.
                        </div>
                    ) : (
                        filteredItems.map((item, index) => (
                            <button
                                key={item.id}
                                onMouseEnter={() => setSelectedIndex(index)}
                                onClick={() => { item.action(); onClose(); }}
                                className={`w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors ${
                                    index === selectedIndex ? 'bg-indigo-600 text-white' : 'text-[#cccccc] hover:bg-[#2a2d2e]'
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <span className={index === selectedIndex ? 'text-white' : 'text-slate-400'}>
                                        {item.icon}
                                    </span>
                                    <div>
                                        <div className="text-sm font-medium leading-none mb-1">{item.label}</div>
                                        {item.subLabel && (
                                            <div className={`text-[10px] font-mono leading-none ${index === selectedIndex ? 'text-indigo-200' : 'text-slate-500'}`}>
                                                {item.subLabel}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <span className={`text-[10px] font-bold uppercase tracking-wider ${index === selectedIndex ? 'text-indigo-200' : 'text-slate-600'}`}>
                                    {item.category}
                                </span>
                            </button>
                        ))
                    )}
                </div>

                <div className="bg-[#1e1e1e] border-t border-[#333333] px-4 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-4 text-[10px] text-slate-500">
                        <span className="flex items-center gap-1"><kbd className="px-1 bg-[#333333] rounded">↑↓</kbd> to navigate</span>
                        <span className="flex items-center gap-1"><kbd className="px-1 bg-[#333333] rounded">Enter</kbd> to select</span>
                    </div>
                    <div className="text-[10px] text-slate-600 font-mono">
                        NEXUS COMMAND CENTER v1.0
                    </div>
                </div>
            </div>
        </div>
    );
};
