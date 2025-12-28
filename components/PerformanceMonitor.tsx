
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { PerformanceData } from '../types';

const data: PerformanceData[] = [
  { time: '00:00', cpu: 20, memory: 40, network: 10 },
  { time: '04:00', cpu: 35, memory: 45, network: 25 },
  { time: '08:00', cpu: 55, memory: 60, network: 45 },
  { time: '12:00', cpu: 85, memory: 75, network: 80 },
  { time: '16:00', cpu: 65, memory: 70, network: 60 },
  { time: '20:00', cpu: 45, memory: 55, network: 30 },
  { time: '24:00', cpu: 30, memory: 45, network: 20 },
];

export const PerformanceMonitor: React.FC = () => {
  return (
    <div className="p-8 h-full overflow-y-auto">
      <h1 className="text-3xl font-bold text-white mb-6">System Performance</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* CPU & Memory Area Chart */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold text-slate-200 mb-6">Resource Utilization</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMem" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }}
                />
                <Legend />
                <Area type="monotone" dataKey="cpu" stroke="#6366f1" fillOpacity={1} fill="url(#colorCpu)" name="CPU Usage %" />
                <Area type="monotone" dataKey="memory" stroke="#10b981" fillOpacity={1} fill="url(#colorMem)" name="Memory Usage %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Network Latency Bar Chart */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold text-slate-200 mb-6">Network Latency (ms)</h2>
          <div className="h-[300px] w-full">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                     cursor={{fill: '#1e293b'}}
                     contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }}
                />
                <Bar dataKey="network" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Latency" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

         {/* Detailed Metrics Table */}
         <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <h2 className="text-xl font-bold text-slate-200 mb-4">Node Status</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-400">
                    <thead className="bg-slate-800 text-slate-200 uppercase font-medium">
                        <tr>
                            <th className="px-6 py-3">Node ID</th>
                            <th className="px-6 py-3">Service</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Load</th>
                            <th className="px-6 py-3">Uptime</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        <tr className="hover:bg-slate-800/50 transition">
                            <td className="px-6 py-4 font-mono">vm-gratech-prod</td>
                            <td className="px-6 py-4">Compute Core</td>
                            <td className="px-6 py-4 text-emerald-500">Healthy</td>
                            <td className="px-6 py-4">42%</td>
                            <td className="px-6 py-4">14d 2h</td>
                        </tr>
                        <tr className="hover:bg-slate-800/50 transition">
                            <td className="px-6 py-4 font-mono">workspace-rggra...</td>
                            <td className="px-6 py-4">Log Ingestion</td>
                            <td className="px-6 py-4 text-emerald-500">Active</td>
                            <td className="px-6 py-4">24 eps</td>
                            <td className="px-6 py-4">--</td>
                        </tr>
                         <tr className="hover:bg-slate-800/50 transition">
                            <td className="px-6 py-4 font-mono">stgratechcometweb</td>
                            <td className="px-6 py-4">Diagnostic Storage</td>
                            <td className="px-6 py-4 text-emerald-500">Healthy</td>
                            <td className="px-6 py-4">15%</td>
                            <td className="px-6 py-4">99.9%</td>
                        </tr>
                    </tbody>
                </table>
            </div>
         </div>
      </div>
    </div>
  );
};
