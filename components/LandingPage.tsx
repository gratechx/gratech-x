
import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, Shield, RefreshCw, Container, Cpu, Code, Layers, Globe } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

declare global {
  interface Window {
    Chart: any;
  }
}

const COLORS = {
  voidDark: '#020617',
  neonPurple: '#8b5cf6',
  neonCyan: '#06b6d4',
  neonPink: '#ec4899',
};

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  const [activeLobe, setActiveLobe] = useState<'executive' | 'sensory' | 'cognitive' | null>(null);
  const routerCanvasRef = useRef<HTMLCanvasElement>(null);
  const radarChartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<any>(null);
  const particlesRef = useRef<any[]>([]);
  const animationRef = useRef<number | null>(null);

  // --- Radar Chart Initialization ---
  useEffect(() => {
    if (radarChartRef.current && window.Chart) {
      if (chartInstance.current) chartInstance.current.destroy();

      const ctx = radarChartRef.current.getContext('2d');
      if (ctx) {
        chartInstance.current = new window.Chart(ctx, {
          type: 'radar',
          data: {
            labels: ['Security', 'Local Inference', 'CI/CD Automation', 'Dockerization', 'Sovereignty'],
            datasets: [{
                label: 'CometX Platform',
                data: [9, 8, 10, 9, 10],
                backgroundColor: 'rgba(139, 92, 246, 0.2)',
                borderColor: '#8b5cf6',
                pointBackgroundColor: '#8b5cf6',
                pointBorderColor: '#fff',
            }, {
                label: 'Traditional SaaS',
                data: [6, 2, 5, 4, 3],
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: '#475569',
                pointBackgroundColor: '#475569',
                pointBorderColor: '#fff',
            }]
          },
          options: {
            maintainAspectRatio: false,
            responsive: true,
            scales: {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    pointLabels: { color: '#94a3b8', font: { size: 10, family: 'Inter' } },
                    ticks: { display: false, backdropColor: 'transparent' }
                }
            },
            plugins: {
                legend: { 
                    labels: { color: '#e2e8f0', font: { family: 'Inter', size: 11 } },
                    position: 'bottom'
                }
            }
          }
        });
      }
    }
    return () => {
      if (chartInstance.current) chartInstance.current.destroy();
    };
  }, []);

  // --- Router Canvas Animation ---
  useEffect(() => {
    const canvas = routerCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize handling
    const resizeCanvas = () => {
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Packet {
        x: number;
        y: number;
        type: string;
        speed: number;
        stage: number;
        targetY: number;
        color: string;
        timer: number;

        constructor(type: string) {
            this.x = 50;
            this.y = 200;
            this.type = type;
            this.speed = 3 + Math.random();
            this.stage = 0;
            this.targetY = 200;
            this.timer = 0;

            if (type === 'arabic') this.targetY = 100;
            if (type === 'code') this.targetY = 200;
            if (type === 'simple') this.targetY = 300;

            this.color = type === 'arabic' ? COLORS.neonCyan : type === 'code' ? COLORS.neonPurple : COLORS.neonPink;
        }

        update() {
            if (this.stage === 0) {
                this.x += this.speed;
                this.y += (200 - this.y) * 0.1;
                if (this.x >= 300) {
                    this.x = 300;
                    this.stage = 1;
                    this.timer = 20;
                }
            } else if (this.stage === 1) {
                this.timer--;
                if (this.timer <= 0) this.stage = 2;
            } else if (this.stage === 2) {
                const dy = this.targetY - this.y;
                this.x += this.speed;
                this.y += dy * 0.1;
            }
        }

        draw(ctx: CanvasRenderingContext2D) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 0;
        }
    }

    // Drawing Helpers
    const drawRouterNode = (x: number, y: number, label: string) => {
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        // Fallback if roundRect is not defined in TS types or browser
        if (typeof ctx.roundRect === 'function') {
             ctx.roundRect(x, y, 120, 40, 10);
        } else {
             ctx.rect(x, y, 120, 40);
        }
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fff';
        ctx.font = '12px Inter, sans-serif';
        ctx.fillText(label, x + 10, y + 25);
    };

    const animate = () => {
        ctx.fillStyle = COLORS.voidDark;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw Connections
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(50, 220); // Gateway
        ctx.lineTo(300, 220); // Router
        ctx.lineTo(500, 120); // Arabic
        ctx.moveTo(300, 220);
        ctx.lineTo(500, 220); // Code
        ctx.moveTo(300, 220);
        ctx.lineTo(500, 320); // Simple
        ctx.stroke();

        // Spawn Packets
        if (Math.random() < 0.05) particlesRef.current.push(new Packet(Math.random() > 0.6 ? 'arabic' : Math.random() > 0.5 ? 'code' : 'simple'));

        // Update & Draw Packets
        particlesRef.current.forEach((p, index) => {
            p.update();
            p.draw(ctx);
            if (p.x > 500) particlesRef.current.splice(index, 1);
        });

        // Draw Nodes
        drawRouterNode(10, 200, "Secure Gateway");
        drawRouterNode(240, 200, "Neural Router");
        
        // Destinations
        ctx.fillStyle = COLORS.neonCyan;
        ctx.fillText("Arabic NLP", 510, 125);
        ctx.fillStyle = COLORS.neonPurple;
        ctx.fillText("Code Engine", 510, 225);
        ctx.fillStyle = COLORS.neonPink;
        ctx.fillText("Reasoning", 510, 325);

        animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
        window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden relative font-sans">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[120px]"></div>
          <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] rounded-full bg-violet-600/10 blur-[120px]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12 flex flex-col items-center justify-center min-h-screen">
          
          {/* Header */}
          <div className="text-center mb-16 animate-in fade-in slide-in-from-top-10 duration-700">
              <div className="flex items-center justify-center gap-3 mb-6">
                  <div className="relative">
                      <div className="absolute inset-0 bg-indigo-500 blur-lg opacity-50 animate-pulse"></div>
                      <Shield size={48} className="text-white relative z-10" />
                  </div>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-indigo-400 mb-6">
                  GraTech <span className="text-indigo-500">CometX</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                  Sovereign AI Infrastructure • Azure Foundry Core • Enterprise Security
              </p>
          </div>

          {/* Interactive Vis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full max-w-6xl mb-16">
              {/* Traffic Router */}
              <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-6 relative group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
                      <RefreshCw size={18} className="text-indigo-400" /> Neural Traffic Router
                  </h3>
                  <div className="h-[300px] w-full bg-[#020617] rounded-xl overflow-hidden border border-slate-800 shadow-inner">
                      <canvas ref={routerCanvasRef} className="w-full h-full"></canvas>
                  </div>
              </div>

              {/* Radar Stats */}
              <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-6 relative group">
                  <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
                      <Layers size={18} className="text-violet-400" /> Platform Capability
                  </h3>
                   <div className="h-[300px] w-full flex items-center justify-center">
                      <canvas ref={radarChartRef}></canvas>
                  </div>
              </div>
          </div>

          {/* Enter Button */}
          <button 
              onClick={onEnter}
              className="group relative px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-bold text-lg tracking-wide transition-all shadow-[0_0_20px_rgba(79,70,229,0.5)] hover:shadow-[0_0_40px_rgba(79,70,229,0.7)] hover:-translate-y-1"
          >
              <span className="flex items-center gap-2">
                  Initialize System <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 animate-ping opacity-20"></div>
          </button>

          <div className="mt-12 flex gap-8 text-slate-500 text-xs font-mono uppercase tracking-widest">
              <span className="flex items-center gap-2"><Container size={12}/> Kubernetes Ready</span>
              <span className="flex items-center gap-2"><Cpu size={12}/> Multi-Model</span>
              <span className="flex items-center gap-2"><Code size={12}/> TypeScript</span>
              <span className="flex items-center gap-2"><Globe size={12}/> Sovereign Cloud</span>
          </div>
      </div>
    </div>
  );
};
