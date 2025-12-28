
import React from 'react';
import { CheckCircle, AlertTriangle, Info, AlertOctagon, ShieldAlert } from 'lucide-react';
import { NotificationItem } from '../types';

export const Notifications: React.FC = () => {
  const notifications: NotificationItem[] = [
    { id: 0, type: 'success', message: 'Role Assignment created for Service Principal on gratechkvprod by admin@gratech.sa.', time: 'Today 00:38' },
    { id: 10, type: 'warning', message: 'Azure Compliance: 11% Score. 51 Policies failed in Subscription dde8...2c44.', time: '26/11/2025' },
    { id: 1, type: 'success', message: 'Deployment to Azure East US 2 completed successfully.', time: '2 mins ago' },
    { id: 2, type: 'warning', message: 'High latency detected on Bing Search API connection.', time: '15 mins ago' },
    { id: 3, type: 'info', message: 'Backup of Vector Store completed.', time: '1 hour ago' },
    { id: 4, type: 'error', message: 'Failed authentication attempt from unknown IP.', time: '3 hours ago' },
    { id: 5, type: 'success', message: 'Llama 3.1 model successfully fine-tuned on new dataset.', time: '5 hours ago' },
  ];

  const getIcon = (type: string) => {
    switch(type) {
      case 'success': return <CheckCircle className="text-emerald-500" />;
      case 'warning': return <AlertTriangle className="text-amber-500" />;
      case 'error': return <AlertOctagon className="text-red-500" />;
      default: return <Info className="text-indigo-500" />;
    }
  };

  const getBorderColor = (type: string) => {
    switch(type) {
      case 'success': return 'border-emerald-500/50';
      case 'warning': return 'border-amber-500/50';
      case 'error': return 'border-red-500/50';
      default: return 'border-indigo-500/50';
    }
  };

  return (
    <div className="p-8 h-full overflow-y-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">System Notifications</h1>
        <button className="text-sm text-indigo-400 hover:text-indigo-300">Mark all as read</button>
      </div>

      <div className="space-y-4 max-w-4xl">
        {notifications.map((note) => (
          <div 
            key={note.id} 
            className={`bg-slate-900/80 p-5 rounded-xl border-l-4 ${getBorderColor(note.type)} shadow-md flex items-start gap-4 hover:bg-slate-800 transition-colors`}
          >
            <div className="mt-1 flex-shrink-0">
                {getIcon(note.type)}
            </div>
            <div className="flex-1">
                <p className="text-slate-200 font-medium">{note.message}</p>
                <p className="text-xs text-slate-500 mt-1">{note.time}</p>
            </div>
            <button className="text-slate-600 hover:text-white">&times;</button>
          </div>
        ))}
      </div>
    </div>
  );
};
