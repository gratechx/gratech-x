
import React, { useState } from 'react';
import { Copy, Activity, Terminal, Network, HardDrive, FileText, GitBranch, Github, AlertTriangle, CheckCircle, Server, Database, Globe, Cpu, Bot, Code, Zap, Search, Eye, Lock, Smartphone, Layout, Box, Key, LineChart, Archive, Brain, Container, Layers } from 'lucide-react';

type Category = 'AI & Foundry' | 'Compute' | 'Containers' | 'Storage & Data' | 'Security' | 'Monitoring' | 'Networking';

interface ResourceData {
  id: string;
  name: string;
  type: string;
  category: Category;
  location: string;
  resourceGroup: string;
  status: 'Succeeded' | 'Failed' | 'Creating';
  details?: any;
}

export const Portal: React.FC = () => {
  const [selectedResourceId, setSelectedResourceId] = useState<string>('gratech-openai');
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  // Parsed from Azure Resource Graph Export
  const resources: ResourceData[] = [
    // AI & Foundry
    { id: 'gratech-openai', name: 'gratech-openai', type: 'Azure AI Services', category: 'AI & Foundry', location: 'East US', resourceGroup: 'rg-gratech-prod', status: 'Succeeded', details: { sku: 'S0', endpoint: 'https://gratech-openai.openai.azure.com/', models: 'gpt-4o, gpt-4.1' } },
    { id: 'cometx-openai', name: 'cometx-openai', type: 'Azure OpenAI', category: 'AI & Foundry', location: 'East US 2', resourceGroup: 'rg-gratech-comet', status: 'Succeeded', details: { sku: 'S0', endpoint: 'https://eastus2.api.cognitive.microsoft.com/' } },
    { id: 'admin-1533-resource', name: 'admin-1533-resource', type: 'Azure AI Services', category: 'AI & Foundry', location: 'East US 2', resourceGroup: 'rg-admin-1533', status: 'Succeeded', details: { sku: 'S0', endpoint: 'https://admin-1533-resource.cognitiveservices.azure.com/', models: 'claude-sonnet-4-5, claude-opus-4-5' } },
    { id: 'gratechagent-1-resource', name: 'gratechagent-1-resource', type: 'Azure AI Services', category: 'AI & Foundry', location: 'East US 2', resourceGroup: 'rg-gratechagent-1', status: 'Succeeded', details: { sku: 'S0', endpoint: 'https://gratechagent-1-resource.cognitiveservices.azure.com/', models: 'DeepSeek-R1' } },
    { id: 'admin-0242-resource', name: 'admin-0242-resource', type: 'Azure AI Services', category: 'AI & Foundry', location: 'Australia East', resourceGroup: 'rg-gratechagent-1', status: 'Succeeded', details: { sku: 'S0', endpoint: 'https://admin-0242-resource.cognitiveservices.azure.com/', models: 'Llama-4-Maverick-17B' } },

    // Compute
    { id: 'vm-gratech-prod', name: 'vm-gratech-prod', type: 'Virtual Machine', category: 'Compute', location: 'West US', resourceGroup: 'rg-gratech-prod', status: 'Succeeded', details: { size: 'Standard_B2s', os: 'Ubuntu 24.04', publicIp: '104.42.143.26' } },
    { id: 'vm-ubuntu-edge', name: 'VM-UBUNTU-EDGE', type: 'Virtual Machine', category: 'Compute', location: 'West US', resourceGroup: 'rg-ubuntu-edge', status: 'Succeeded', details: { size: 'Standard_B2s', os: 'Ubuntu 22.04', publicIp: '20.59.71.1', zone: 'EdgeZone (Los Angeles)' } },
    
    // Containers
    { id: 'cometx-web', name: 'cometx-web', type: 'Container App', category: 'Containers', location: 'East US 2', resourceGroup: 'rg-cometx-prod', status: 'Succeeded', details: { ingress: 'ai.gratech.sa', image: 'nginx:alpine' } },
    { id: 'cometx-api', name: 'cometx-api', type: 'Container App', category: 'Containers', location: 'East US', resourceGroup: 'rg-gratech-comet', status: 'Succeeded', details: { ingress: 'api.gratech.sa', image: 'cometxreg.azurecr.io/cometx-api:latest' } },
    { id: 'gratech-ai-backend', name: 'gratech-ai-backend', type: 'Container App', category: 'Containers', location: 'East US', resourceGroup: 'rg-gratech-comet', status: 'Succeeded', details: { image: 'ghcr.io/grar00t/gratech-comet-x-backend:latest' } },
    { id: 'gratech-ai-frontend', name: 'gratech-ai-frontend', type: 'Container App', category: 'Containers', location: 'East US', resourceGroup: 'rg-gratech-comet', status: 'Succeeded', details: { image: 'ghcr.io/grar00t/gratech-comet-x-frontend:latest' } },
    { id: 'cometx-ui', name: 'cometx-ui', type: 'Static Web App', category: 'Containers', location: 'East US 2', resourceGroup: 'rg-gratech-comet', status: 'Succeeded', details: { tier: 'Free', url: 'ai.gratech.sa' } },
    { id: 'gratechacr', name: 'gratechacr', type: 'Container Registry', category: 'Containers', location: 'East US 2', resourceGroup: 'rg-cometx-prod', status: 'Succeeded', details: { sku: 'Basic', server: 'gratechacr.azurecr.io' } },

    // Storage & Data
    { id: 'deepseek-memory', name: 'deepseek-memory', type: 'Azure Cosmos DB', category: 'Storage & Data', location: 'East US', resourceGroup: 'deepseek-rg', status: 'Succeeded', details: { api: 'GlobalDocumentDB', consistency: 'Session' } },
    { id: 'stgratechcometweb', name: 'stgratechcometweb', type: 'Storage Account', category: 'Storage & Data', location: 'East US', resourceGroup: 'rg-gratech-comet', status: 'Succeeded', details: { tier: 'Standard_LRS', kind: 'StorageV2' } },
    { id: 'gratechstorage1624', name: 'gratechstorage1624', type: 'Storage Account', category: 'Storage & Data', location: 'West US', resourceGroup: 'rg-gratech-prod', status: 'Succeeded', details: { tier: 'Standard_LRS', kind: 'StorageV2' } },
    { id: 'vm-gratech-prod_disk', name: 'vm-gratech-prod_disk1', type: 'Disk', category: 'Storage & Data', location: 'West US', resourceGroup: 'rg-gratech-prod', status: 'Succeeded', details: { size: '30GB', tier: 'Premium_LRS' } },

    // Security
    { id: 'gratechkvprod', name: 'gratechkvprod', type: 'Key Vault', category: 'Security', location: 'East US 2', resourceGroup: 'rg-cometx-prod', status: 'Succeeded', details: { sku: 'Standard', rbac: true } },
    { id: 'gratech-kv-prod', name: 'gratech-kv-prod', type: 'Key Vault', category: 'Security', location: 'East US 2', resourceGroup: 'rg-cometx-prod', status: 'Succeeded', details: { sku: 'Standard', rbac: true } },
    { id: 'graprod', name: 'graprod', type: 'SSH Key', category: 'Security', location: 'West US', resourceGroup: 'rg-gratech-prod', status: 'Succeeded', details: { type: 'RSA' } },

    // Monitoring
    { id: 'workspace-rggratechcomet8eal', name: 'workspace-rggratechcomet8eal', type: 'Log Analytics', category: 'Monitoring', location: 'East US', resourceGroup: 'rg-gratech-comet', status: 'Succeeded', details: { retention: '30 Days' } },
    { id: 'gratech-ai-appins', name: 'gratech-ai-appins', type: 'Application Insights', category: 'Monitoring', location: 'UAE North', resourceGroup: 'gratech-ai-rg', status: 'Succeeded', details: { type: 'web' } },
    { id: 'cometx-insights', name: 'cometx-insights', type: 'Application Insights', category: 'Monitoring', location: 'East US 2', resourceGroup: 'rg-cometx-prod', status: 'Succeeded', details: { type: 'web' } },
    { id: 'NetworkWatcher_westus', name: 'NetworkWatcher_westus', type: 'Network Watcher', category: 'Networking', location: 'West US', resourceGroup: 'networkwatcherrg', status: 'Succeeded', details: {} },
    { id: 'gratech.sa', name: 'gratech.sa', type: 'DNS Zone', category: 'Networking', location: 'Global', resourceGroup: 'rg-gratech-prod', status: 'Succeeded', details: { records: 5 } },
  ];

  const filteredResources = activeCategory === 'All' ? resources : resources.filter(r => r.category === activeCategory);
  const selectedResource = resources.find(r => r.id === selectedResourceId) || resources[0];

  return (
    <div className="flex h-full bg-[#020617] text-slate-300">
      {/* Sidebar - Inventory */}
      <div className="w-80 border-r border-slate-800 flex flex-col bg-slate-950/50">
        <div className="p-4 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <Layout size={14} className="text-indigo-500" /> Resource Graph
            </h2>
            <div className="flex flex-wrap gap-1.5">
                {['All', 'AI & Foundry', 'Compute', 'Containers', 'Storage & Data', 'Security', 'Monitoring'].map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat as any)}
                        className={`text-[10px] px-2 py-1 rounded-md transition-colors ${
                            activeCategory === cat 
                            ? 'bg-indigo-600 text-white' 
                            : 'bg-slate-900 text-slate-500 hover:text-slate-300'
                        }`}
                    >
                        {cat === 'AI & Foundry' ? 'AI' : cat === 'Storage & Data' ? 'Storage' : cat}
                    </button>
                ))}
            </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredResources.map(res => (
                <button
                    key={res.id}
                    onClick={() => setSelectedResourceId(res.id)}
                    className={`w-full text-left p-3 rounded-lg border flex items-start gap-3 transition-all ${
                        selectedResourceId === res.id 
                        ? 'bg-indigo-900/20 border-indigo-500/50 shadow-lg' 
                        : 'bg-transparent border-transparent hover:bg-slate-900 hover:border-slate-800'
                    }`}
                >
                    <div className={`mt-1 ${selectedResourceId === res.id ? 'text-indigo-400' : 'text-slate-500'}`}>
                        {res.category === 'AI & Foundry' ? <Brain size={16} /> :
                         res.category === 'Compute' ? <Server size={16} /> :
                         res.category === 'Containers' ? <Container size={16} /> :
                         res.category === 'Security' ? <Lock size={16} /> :
                         res.category === 'Monitoring' ? <Activity size={16} /> :
                         <Box size={16} />}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-0.5">
                            <span className={`text-xs font-bold truncate ${selectedResourceId === res.id ? 'text-white' : 'text-slate-300'}`}>
                                {res.name}
                            </span>
                            {res.status === 'Succeeded' && <CheckCircle size={10} className="text-emerald-500" />}
                        </div>
                        <div className="text-[10px] text-slate-500 flex justify-between">
                            <span>{res.type}</span>
                            <span>{res.location}</span>
                        </div>
                    </div>
                </button>
            ))}
        </div>
        <div className="p-2 text-center text-[10px] text-slate-600 border-t border-slate-800">
            Total Resources: {resources.length} • Source: Azure Resource Graph
        </div>
      </div>

      {/* Main Content - Inspector */}
      <div className="flex-1 overflow-y-auto p-8">
         <div className="max-w-4xl mx-auto space-y-6">
            
            {/* Header Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-start justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center">
                        {selectedResource.category === 'AI & Foundry' ? <Brain size={32} className="text-indigo-400" /> :
                         selectedResource.category === 'Compute' ? <Server size={32} className="text-emerald-400" /> :
                         selectedResource.category === 'Security' ? <Key size={32} className="text-amber-400" /> :
                         <Box size={32} className="text-slate-400" />}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white mb-1">{selectedResource.name}</h1>
                        <div className="flex items-center gap-2 text-sm text-slate-400">
                            <span className="bg-slate-800 px-2 py-0.5 rounded text-xs border border-slate-700">{selectedResource.type}</span>
                            <span>•</span>
                            <span>{selectedResource.location}</span>
                            <span>•</span>
                            <span className="font-mono text-xs">{selectedResource.resourceGroup}</span>
                        </div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-xs text-slate-500 mb-1">Provisioning State</div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold border border-emerald-500/20">
                        <CheckCircle size={12} /> Succeeded
                    </div>
                </div>
            </div>

            {/* AI Specific Details */}
            {selectedResource.category === 'AI & Foundry' && (
                <div className="bg-gradient-to-r from-indigo-900/20 to-purple-900/20 border border-indigo-500/30 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <Zap size={18} className="text-yellow-400" /> Foundry Configuration
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="text-xs text-indigo-300 font-bold uppercase tracking-wider mb-1.5 block">Endpoint URL</label>
                            <div className="flex items-center gap-2 bg-black/40 p-3 rounded-lg border border-indigo-500/20 font-mono text-xs text-indigo-200 break-all">
                                {selectedResource.details.endpoint}
                                <Copy size={12} className="text-slate-500 cursor-pointer hover:text-white ml-auto" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-indigo-300 font-bold uppercase tracking-wider mb-1.5 block">SKU / Tier</label>
                                <div className="bg-black/40 p-3 rounded-lg border border-indigo-500/20 font-mono text-sm text-white">
                                    {selectedResource.details.sku} (Standard)
                                </div>
                            </div>
                            {selectedResource.details.models && (
                                <div>
                                    <label className="text-xs text-indigo-300 font-bold uppercase tracking-wider mb-1.5 block">Deployed Models</label>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedResource.details.models.split(',').map((m: string) => (
                                            <span key={m} className="px-2 py-1 bg-indigo-500/20 text-indigo-300 text-xs rounded border border-indigo-500/30">
                                                {m.trim()}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* General Properties Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Resource Details</h3>
                    <div className="space-y-4">
                        {Object.entries(selectedResource.details || {}).map(([key, value]) => (
                            <div key={key} className="flex justify-between items-center border-b border-slate-800/50 pb-2 last:border-0 last:pb-0">
                                <span className="text-slate-500 text-sm capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                <span className="text-white text-sm font-mono text-right max-w-[200px] truncate" title={String(value)}>
                                    {String(value)}
                                </span>
                            </div>
                        ))}
                        <div className="flex justify-between items-center border-b border-slate-800/50 pb-2">
                            <span className="text-slate-500 text-sm">Subscription</span>
                            <span className="text-white text-sm font-mono">Azure subscription 1</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-500 text-sm">Subscription ID</span>
                            <span className="text-white text-sm font-mono">dde8...2c44</span>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">JSON View</h3>
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto">
                        <pre className="text-[10px] font-mono text-emerald-300 leading-relaxed">
{JSON.stringify({
    name: selectedResource.name,
    id: `/subscriptions/dde8...2c44/resourceGroups/${selectedResource.resourceGroup}/providers/.../${selectedResource.name}`,
    type: selectedResource.type,
    location: selectedResource.location,
    properties: {
        provisioningState: selectedResource.status,
        ...selectedResource.details
    }
}, null, 2)}
                        </pre>
                    </div>
                </div>
            </div>

         </div>
      </div>
    </div>
  );
};
