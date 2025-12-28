
import React, { useEffect, useRef, useState } from 'react';
import { Server, Globe, Users, Shield, Activity, Cpu, HardDrive, Lock, AlertTriangle, LineChart, Archive, DollarSign, Brain, Container } from 'lucide-react';
import { monitoringService, SystemMetrics } from '../services/monitoringService';

declare global {
  interface Window {
    Chart: any;
  }
}

export const Dashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<SystemMetrics>({
    totalRequests: 0,
    totalTokens: 0,
    errors: 0,
    averageLatency: 0,
    requestsByModel: {},
    history: []
  });
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<any>(null);

  useEffect(() => {
    // Subscribe to monitoring service updates
    const unsubscribe = monitoringService.subscribe(setMetrics);
    return () => unsubscribe();
  }, []);

  // Initialize and Update Chart
  useEffect(() => {
    if (chartRef.current && window.Chart) {
      const ctx = chartRef.current.getContext('2d');
      if (!ctx) return;

      const labels = metrics.history.map(h => new Date(h.timestamp).toLocaleTimeString());
      const latencyData = metrics.history.map(h => h.latency);
      const tokenData = metrics.history.map(h => h.tokens);

      if (chartInstance.current) {
        chartInstance.current.data.labels = labels;
        chartInstance.current.data.datasets[0].data = latencyData;
        chartInstance.current.data.datasets[1].data = tokenData;
        chartInstance.current.update();
      } else {
        chartInstance.current = new window.Chart(ctx, {
          type: 'line',
          data: {
            labels: labels,
            datasets: [
              {
                label: 'Latency (ms)',
                data: latencyData,
                borderColor: '#10b981', // Emerald
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                yAxisID: 'y',
                tension: 0.4
              },
              {
                label: 'Tokens',
                data: tokenData,
                borderColor: '#8b5cf6', // Violet
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                yAxisID: 'y1',
                tension: 0.4
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
              mode: 'index',
              intersect: false,
            },
            plugins: {
              legend: { 
                  display: true,
                  labels: { color: '#9ca3af' } 
              },
              tooltip: {
                backgroundColor: '#18181b',
                titleColor: '#fff',
                bodyColor: '#a1a1aa',
                borderColor: '#27272a',
                borderWidth: 1
              }
            },
            scales: {
              x: {
                grid: { display: false, color: '#334155' },
                ticks: { color: '#9ca3af', maxTicksLimit: 10 }
              },
              y: {
                type: 'linear',
                display: true,
                position: 'left',
                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                ticks: { color: '#10b981' },
                title: { display: true, text: 'Latency (ms)', color: '#10b981' }
              },
              y1: {
                type: 'linear',
                display: true,
                position: 'right',
                grid: { drawOnChartArea: false },
                ticks: { color: '#8b5cf6' },
                title: { display: true, text: 'Tokens', color: '#8b5cf6' }
              }
            }
          }
        });
      }
    }
    
    return () => {
      // Cleanup handled by ref check
    };
  }, [metrics]);

  return (
    <div className="h-full overflow-hidden bg-[#050505] text-[#e4e4e7] font-['Tajawal'] flex flex-col" dir="rtl">
      
      {/* Header */}
      <header className="h-16 bg-[#0a0a0a] border-b border-white/5 flex items-center justify-between px-6 z-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 rounded-full bg-[#10b981] animate-[pulse_2s_infinite]"></div>
          <div>
            <h1 className="text-lg font-bold tracking-widest text-white">GraTech <span className="text-[#10b981]">OS</span></h1>
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">Real-time Monitor</span>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="text-center hidden md:block">
            <span className="block text-[10px] text-zinc-500 uppercase">Requests</span>
            <span className="block text-sm font-bold text-white">{metrics.totalRequests}</span>
          </div>
          <div className="w-px h-8 bg-white/5 hidden md:block"></div>
          <div className="text-center hidden sm:block">
            <span className="block text-[10px] text-zinc-500 uppercase">Avg Latency</span>
            <span className={`block text-sm font-bold ${metrics.averageLatency > 1000 ? 'text-amber-500' : 'text-emerald-500'}`}>
                {metrics.averageLatency.toFixed(0)} ms
            </span>
          </div>
          <div className="w-px h-8 bg-white/5 hidden sm:block"></div>
          <div className="text-center hidden sm:block">
            <span className="block text-[10px] text-zinc-500 uppercase">Errors</span>
            <span className={`block text-sm font-bold ${metrics.errors > 0 ? 'text-red-500' : 'text-zinc-400'}`}>
                {metrics.errors}
            </span>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar: Navigation & HUD */}
        <aside className="w-72 bg-[#050505] border-l border-white/5 flex flex-col hidden lg:flex">
          <div className="p-4">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 px-2">Active Models</h3>
            <nav className="space-y-1">
               {Object.entries(metrics.requestsByModel).map(([model, count]) => (
                   <div key={model} className="bg-zinc-900/30 border-r-2 border-[#10b981] p-3 mb-2">
                       <div className="flex items-center justify-between mb-1">
                           <div className="flex items-center gap-2">
                               <Brain size={14} className="text-[#10b981]" />
                               <span className="text-white font-bold text-xs truncate max-w-[120px]">{model}</span>
                           </div>
                           <span className="text-xs font-mono text-zinc-400">{count} reqs</span>
                       </div>
                   </div>
               ))}
               {Object.keys(metrics.requestsByModel).length === 0 && (
                   <div className="text-xs text-zinc-600 p-2 italic">No active models yet.</div>
               )}
            </nav>
          </div>

          {/* Connected Identities */}
          <div className="mt-auto p-4 border-t border-white/5">
             <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 px-2">Token Usage</h3>
             <div className="space-y-2">
                 <div className="flex justify-between items-center text-xs text-zinc-400">
                    <span className="flex items-center gap-2"><Cpu size={12} className="text-purple-500"/> Total Consumed</span>
                    <span className="font-mono text-white">{metrics.totalTokens.toLocaleString()}</span>
                 </div>
             </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-black relative p-6 lg:p-10">
          
            <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
              <div className="border-b border-white/10 pb-6 mb-6">
                <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-[#10b981]/10 text-[#10b981] rounded text-sm">01</span>
                  لوحة المراقبة الحية (Live System Monitor)
                </h2>
                <div className="flex items-center gap-4 mt-2">
                    <span className="text-zinc-400 text-sm">Session ID: <span className="font-mono text-xs bg-zinc-900 px-1 py-0.5 rounded">{Date.now().toString().slice(-8)}</span></span>
                    <span className="flex items-center gap-1 text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded text-xs border border-emerald-500/20">
                        <Activity size={12} /> System Online
                    </span>
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {/* Data Visualization */}
                <div className="lg:col-span-2 bg-[#0a0a0a] border border-white/5 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <LineChart size={16} className="text-[#10b981]" />
                      <span>الأداء والرموز (Performance & Tokens)</span>
                    </h3>
                  </div>
                  <div className="relative w-full h-[300px]">
                    <canvas ref={chartRef}></canvas>
                  </div>
                </div>

                {/* Status Cards */}
                <div className="space-y-6">
                    <div className="bg-[#0a0a0a] border border-white/5 rounded-xl p-6 flex flex-col justify-center items-center text-center h-[140px]">
                        <div className="text-3xl font-bold text-white mb-1">{metrics.totalRequests}</div>
                        <div className="text-xs text-zinc-500 uppercase tracking-widest">Total API Calls</div>
                    </div>
                    <div className="bg-[#0a0a0a] border border-white/5 rounded-xl p-6 flex flex-col justify-center items-center text-center h-[140px]">
                        <div className="text-3xl font-bold text-purple-400 mb-1">{metrics.totalTokens.toLocaleString()}</div>
                        <div className="text-xs text-zinc-500 uppercase tracking-widest">Total Tokens Processed</div>
                    </div>
                     <div className="bg-[#0a0a0a] border border-white/5 rounded-xl p-6 flex flex-col justify-center items-center text-center h-[140px]">
                        <div className={`text-3xl font-bold mb-1 ${metrics.errors > 0 ? 'text-red-500' : 'text-emerald-500'}`}>{metrics.errors}</div>
                        <div className="text-xs text-zinc-500 uppercase tracking-widest">Failed Requests</div>
                    </div>
                </div>
              </div>
            </div>

        </main>
      </div>
    </div>
  );
};
