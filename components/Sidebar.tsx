
import React from 'react';
import { LayoutDashboard, MessageSquare, Activity, Bell, Settings, LogOut, Cpu, Users, BookOpen, Info, ChevronRight, Zap, CheckSquare, X, TerminalSquare, Network, Factory, Mic } from 'lucide-react';
import { ViewState, Language } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  onLogout: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, onLogout, language, onLanguageChange, isOpen, onClose }) => {
  const menuItems: { id: ViewState; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'dashboard', label: 'Control Panel', icon: <LayoutDashboard size={20} /> },
    { id: 'chat', label: 'Neural Chat', icon: <MessageSquare size={20} /> },
    { id: 'live', label: 'Live Session', icon: <Mic size={20} />, badge: 'Voice' },
    { id: 'orchestrator', label: 'AI Orchestrator', icon: <Network size={20} /> },
    { id: 'app-factory', label: 'App Factory', icon: <Factory size={20} />, badge: 'Beta' },
    { id: 'ide', label: 'Nexus IDE', icon: <TerminalSquare size={20} />, badge: 'Dev' },
    { id: 'tasks', label: 'Task Operations', icon: <CheckSquare size={20} /> },
    { id: 'portal', label: 'Client Portal', icon: <Users size={20} /> },
    { id: 'resources', label: 'Knowledge Hub', icon: <BookOpen size={20} /> },
    { id: 'performance', label: 'System Monitor', icon: <Activity size={20} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> },
    { id: 'settings', label: 'Configuration', icon: <Settings size={20} /> },
    { id: 'about', label: 'System Info', icon: <Info size={20} /> },
  ];

  const handleItemClick = (id: ViewState) => {
    onChangeView(id);
    onClose(); // Close sidebar on mobile when item is clicked
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-72 bg-[#020617] border-r border-slate-800/60 
        flex flex-col h-full shadow-2xl transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        
        {/* Background Ambience */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-40 h-40 bg-indigo-600/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-40 h-40 bg-emerald-600/5 rounded-full blur-3xl"></div>
        </div>

        {/* Brand Header */}
        <div className="p-6 pb-8 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-violet-600 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                <div className="relative bg-slate-950 p-2.5 rounded-xl border border-slate-800 shadow-xl">
                    <Cpu size={26} className="text-indigo-400" />
                </div>
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight text-white leading-none font-display">CometX</h1>
              <div className="flex items-center gap-1.5 mt-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <p className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">Secure Platform</p>
              </div>
            </div>
          </div>
          {/* Mobile Close Button */}
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto scrollbar-hide relative z-10">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2 mt-2">Main Module</div>
          {menuItems.slice(0, 7).map((item) => renderMenuItem(item, currentView, handleItemClick))}
          
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2 mt-6">System</div>
          {menuItems.slice(7).map((item) => renderMenuItem(item, currentView, handleItemClick))}
        </nav>

        {/* Footer / User Controls */}
        <div className="p-4 border-t border-slate-800/60 bg-slate-950/30 backdrop-blur-sm relative z-10">
          <div className="mb-4 bg-slate-900/50 p-3 rounded-xl border border-slate-800/50">
              <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">Interface Language</label>
                  <LanguagesIcon size={12} className="text-slate-500"/>
              </div>
              <div className="grid grid-cols-2 gap-2">
                  <button 
                      onClick={() => onLanguageChange('en')}
                      className={`text-xs py-1.5 rounded-lg transition-colors ${language === 'en' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                  >
                      English
                  </button>
                  <button 
                      onClick={() => onLanguageChange('ar')}
                      className={`text-xs py-1.5 rounded-lg transition-colors ${language === 'ar' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                  >
                      العربية
                  </button>
              </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-slate-400 hover:bg-rose-500/10 hover:text-rose-400 transition-all border border-transparent hover:border-rose-500/20 group"
          >
            <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium text-sm">Terminate Session</span>
          </button>
        </div>
      </aside>
    </>
  );
};

const renderMenuItem = (
    item: { id: ViewState; label: string; icon: React.ReactNode; badge?: string }, 
    currentView: ViewState, 
    onClick: (id: ViewState) => void
) => {
    const isActive = currentView === item.id;
    return (
        <button
            key={item.id}
            onClick={() => onClick(item.id)}
            className={`group w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 relative overflow-hidden mb-1 ${
            isActive
                ? 'text-white'
                : 'text-slate-400 hover:bg-slate-900/50 hover:text-slate-100'
            }`}
        >
            {/* Active Background & Glow */}
            {isActive && (
                <>
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-transparent" />
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-indigo-500 rounded-r-full shadow-[0_0_12px_rgba(99,102,241,0.6)]" />
                </>
            )}

            <div className="flex items-center gap-3 relative z-10">
                <span className={`transition-all duration-300 ${isActive ? 'text-indigo-400 scale-110' : 'group-hover:text-indigo-400'}`}>
                    {item.icon}
                </span>
                <span className={`font-medium text-sm tracking-wide ${isActive ? 'font-semibold' : ''}`}>{item.label}</span>
            </div>

            <div className="flex items-center gap-2 relative z-10">
                {item.badge && !isActive && (
                    <span className="px-1.5 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[9px] font-bold uppercase rounded tracking-wider">
                        {item.badge}
                    </span>
                )}
                {isActive && (
                    <ChevronRight size={14} className="text-indigo-500 animate-in fade-in slide-in-from-left-2 duration-300" />
                )}
            </div>
        </button>
    );
};

const LanguagesIcon = ({size, className}: {size: number, className?: string}) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        className={className}
    >
        <path d="m5 8 6 6" />
        <path d="m4 14 6-6 2-3" />
        <path d="M2 5h12" />
        <path d="M7 2h1" />
        <path d="m22 22-5-10-5 10" />
        <path d="M14 18h6" />
    </svg>
);