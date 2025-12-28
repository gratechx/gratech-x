
import React, { useState, useEffect } from 'react';
import { toastService, ToastMessage } from '../services/toastService';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    return toastService.subscribe(setToasts);
  }, []);

  const getIcon = (type: string) => {
    switch(type) {
      case 'success': return <CheckCircle size={18} className="text-emerald-400" />;
      case 'error': return <AlertCircle size={18} className="text-rose-400" />;
      case 'warning': return <AlertTriangle size={18} className="text-amber-400" />;
      default: return <Info size={18} className="text-indigo-400" />;
    }
  };

  const getBorderColor = (type: string) => {
    switch(type) {
      case 'success': return 'border-emerald-500/50 bg-slate-900/90 shadow-emerald-500/10';
      case 'error': return 'border-rose-500/50 bg-slate-900/90 shadow-rose-500/10';
      case 'warning': return 'border-amber-500/50 bg-slate-900/90 shadow-amber-500/10';
      default: return 'border-indigo-500/50 bg-slate-900/90 shadow-indigo-500/10';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
      {toasts.map(toast => (
        <div 
          key={toast.id}
          className={`pointer-events-auto min-w-[300px] max-w-md p-4 rounded-xl border shadow-2xl backdrop-blur-md flex items-start gap-3 animate-in slide-in-from-right-10 fade-in duration-300 ${getBorderColor(toast.type)}`}
        >
          <div className="mt-0.5">{getIcon(toast.type)}</div>
          <div className="flex-1 text-sm text-slate-200 leading-relaxed font-medium">
            {toast.message}
          </div>
          <button 
            onClick={() => toastService.remove(toast.id)}
            className="text-slate-500 hover:text-white transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};
