
export interface SystemMetrics {
  totalRequests: number;
  totalTokens: number;
  errors: number;
  averageLatency: number;
  requestsByModel: Record<string, number>;
  history: { timestamp: number; latency: number; tokens: number }[];
}

class MonitoringService {
  private metrics: SystemMetrics = {
    totalRequests: 0,
    totalTokens: 0,
    errors: 0,
    averageLatency: 0,
    requestsByModel: {},
    history: []
  };

  private listeners: ((metrics: SystemMetrics) => void)[] = [];

  public logRequest(model: string, latency: number, tokens: number, isError: boolean) {
    this.metrics.totalRequests++;
    if (isError) this.metrics.errors++;
    this.metrics.totalTokens += tokens;
    
    // Update average latency
    const currentTotalLatency = this.metrics.averageLatency * (this.metrics.totalRequests - 1);
    this.metrics.averageLatency = (currentTotalLatency + latency) / this.metrics.totalRequests;

    // Update model counts
    this.metrics.requestsByModel[model] = (this.metrics.requestsByModel[model] || 0) + 1;

    // Add to history (keep last 50 data points for charts)
    this.metrics.history.push({ timestamp: Date.now(), latency, tokens });
    if (this.metrics.history.length > 50) this.metrics.history.shift();

    this.notify();
  }

  public getMetrics() {
    return { ...this.metrics };
  }

  public subscribe(listener: (metrics: SystemMetrics) => void) {
    this.listeners.push(listener);
    listener(this.metrics);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l(this.metrics));
  }
}

export const monitoringService = new MonitoringService();
