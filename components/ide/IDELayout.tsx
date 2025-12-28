
import React, { useState, useEffect } from 'react';
import { TerminalSquare, FolderOpen, GitBranch, Play, Search, Settings, Cloud } from 'lucide-react';
import { FileExplorer } from './FileExplorer';
import { Editor } from './Editor';
import { TerminalComponent } from './TerminalComponent';
import { CommandPalette } from './CommandPalette';

export const IDELayout: React.FC = () => {
  const [activeSidePanel, setActiveSidePanel] = useState<'files' | 'git' | 'azure'>('files');
  const [activeFile, setActiveFile] = useState<{name: string, content: string, language: string} | null>(null);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  
  const handleFileSelect = (file: {name: string, content: string, language: string}) => {
      setActiveFile(file);
      setIsPaletteOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setIsPaletteOpen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activityBarItems = [
      { id: 'files', icon: <FolderOpen size={24} /> },
      { id: 'search', icon: <Search size={24} /> },
      { id: 'git', icon: <GitBranch size={24} /> },
      { id: 'azure', icon: <Cloud size={24} /> },
  ];

  return (
    <div className="flex h-full bg-[#1e1e1e] text-[#cccccc] font-sans overflow-hidden relative">
        {/* Activity Bar */}
        <div className="w-12 bg-[#333333] flex flex-col items-center py-4 gap-4 border-r border-[#2b2b2b]">
            {activityBarItems.map(item => (
                <button 
                    key={item.id}
                    onClick={() => setActiveSidePanel(item.id as any)}
                    className={`p-2 rounded hover:text-white transition-colors ${activeSidePanel === item.id ? 'text-white border-l-2 border-indigo-500 bg-[#2b2b2b]' : 'text-[#858585]'}`}
                >
                    {item.icon}
                </button>
            ))}
            <div className="mt-auto flex flex-col gap-4">
                 <button className="p-2 text-[#858585] hover:text-white"><Settings size={24} /></button>
            </div>
        </div>

        {/* Side Panel (Explorer/Git/Azure) */}
        <div className="w-64 bg-[#252526] border-r border-[#2b2b2b] flex flex-col">
            <div className="p-2 text-xs font-bold text-[#bbbbbb] uppercase tracking-wider pl-4 bg-[#252526] h-10 flex items-center">
                {activeSidePanel === 'files' ? 'Explorer' : activeSidePanel === 'git' ? 'Source Control' : 'Azure Resources'}
            </div>
            <div className="flex-1 overflow-y-auto">
                {activeSidePanel === 'files' && <FileExplorer onFileSelect={handleFileSelect} />}
                {activeSidePanel === 'git' && (
                    <div className="p-4 text-sm text-[#858585] text-center mt-10">
                        <GitBranch size={48} className="mx-auto mb-4 opacity-50" />
                        <p>No active repository found.</p>
                        <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500 text-xs">Initialize Repo</button>
                    </div>
                )}
                {activeSidePanel === 'azure' && (
                     <div className="p-4 text-sm text-[#858585]">
                        <div className="mb-4">
                            <h3 className="font-bold text-white mb-2">Connected Resources</h3>
                            <ul className="space-y-2 text-xs">
                                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div> gratech-openai</li>
                                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div> vm-gratech-prod</li>
                                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div> gratechkvprod</li>
                            </ul>
                        </div>
                        <button className="w-full px-3 py-2 bg-[#3c3c3c] hover:bg-[#4c4c4c] text-white rounded text-xs flex items-center justify-center gap-2">
                             <Cloud size={14} /> Deploy to Azure
                        </button>
                    </div>
                )}
            </div>
        </div>

        {/* Main Editor Area */}
        <div className="flex-1 flex flex-col bg-[#1e1e1e]">
            {/* Editor Tabs */}
            <div className="flex bg-[#252526] h-9 border-b border-[#2b2b2b]">
                {activeFile ? (
                     <div className="bg-[#1e1e1e] text-white px-3 py-1.5 text-xs border-t-2 border-indigo-500 flex items-center gap-2 min-w-[120px]">
                        <span className={activeFile.language === 'python' ? 'text-blue-400' : 'text-yellow-400'}>
                             {activeFile.language === 'python' ? 'PY' : 'TS'}
                        </span>
                        {activeFile.name}
                        <button className="ml-auto text-[#858585] hover:text-white">×</button>
                     </div>
                ) : (
                    <div className="px-4 py-2 text-xs text-[#858585] italic">No file open</div>
                )}
            </div>

            {/* Monaco Editor */}
            <div className="flex-1 relative">
                 {activeFile ? (
                     <Editor language={activeFile.language} content={activeFile.content} />
                 ) : (
                     <div className="absolute inset-0 flex items-center justify-center flex-col text-[#3c3c3c] gap-4">
                         <div className="text-6xl font-black opacity-10">NEXUS IDE</div>
                         <div className="text-sm font-mono text-[#858585]">Use the Explorer to open a file or <span className="text-indigo-400">Ctrl+Shift+P</span> for command palette</div>
                     </div>
                 )}
            </div>

            {/* Bottom Panel (Terminal) */}
            <div className="h-48 border-t border-[#2b2b2b] bg-[#1e1e1e] flex flex-col">
                <div className="flex items-center gap-4 px-4 py-1 bg-[#252526] text-[11px] font-bold text-[#858585] uppercase tracking-wide border-b border-[#2b2b2b]">
                    <button className="hover:text-white text-white border-b border-white pb-0.5">Terminal</button>
                    <button className="hover:text-white">Output</button>
                    <button className="hover:text-white">Problems</button>
                    <button className="hover:text-white">Debug Console</button>
                    <div className="ml-auto flex gap-2">
                        <button className="hover:text-white"><Plus size={14}/></button>
                        <button className="hover:text-white"><Trash2 size={14}/></button>
                    </div>
                </div>
                <div className="flex-1 p-2 bg-[#000000]">
                    <TerminalComponent />
                </div>
            </div>
        </div>

        {/* Command Palette */}
        {isPaletteOpen && (
            <CommandPalette 
                onClose={() => setIsPaletteOpen(false)} 
                onFileSelect={handleFileSelect}
            />
        )}
    </div>
  );
};

// Simple Icon Helpers
const Plus = ({size}: {size:number}) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>;
const Trash2 = ({size}: {size:number}) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>;
