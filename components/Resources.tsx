
import React, { useState, useEffect } from 'react';
import { Book, HelpCircle, Tag, FileText, Menu, X } from 'lucide-react';
import { Language } from '../types';

// Sub-components
import { SkeletonLoader } from './Resources_SkeletonLoader';
import { BlogTab } from './Resources_BlogTab';
import { FAQTab } from './Resources_FAQTab';
import { PricingTab } from './Resources_PricingTab';
import { useTranslation } from './useTranslation';
import { DOCUMENTATION } from './Resources_data';

interface ResourcesProps {
  language: Language;
}

export const Resources: React.FC<ResourcesProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState<'docs' | 'blog' | 'faq' | 'pricing'>('docs');
  const [isLoading, setIsLoading] = useState(false);
  const [activeDocSection, setActiveDocSection] = useState(DOCUMENTATION[0].id);
  const [isDocSidebarOpen, setIsDocSidebarOpen] = useState(false);
  const { t } = useTranslation(language);
  
  const [bookmarkedPosts, setBookmarkedPosts] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('gratech_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleBookmark = (id: number) => {
    setBookmarkedPosts(prev => {
      const newBookmarks = prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id];
      try {
        localStorage.setItem('gratech_bookmarks', JSON.stringify(newBookmarks));
      } catch (e) {
        console.error('Failed to persist bookmarks:', e);
      }
      return newBookmarks;
    });
  };

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const tabs = [
     { id: 'docs', label: 'Documentation', icon: <FileText size={16} /> },
     { id: 'blog', label: t('latestNews'), icon: <Book size={16} /> },
     { id: 'faq', label: t('faqDatabase'), icon: <HelpCircle size={16} /> },
     { id: 'pricing', label: t('planAndPricing'), icon: <Tag size={16} /> }
  ];

  const currentDoc = DOCUMENTATION.find(d => d.id === activeDocSection) || DOCUMENTATION[0];

  return (
    <div className="flex flex-col h-full bg-[#020617]">
        {/* Header */}
        <div className="p-4 md:p-8 pb-0 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{t('knowledgeHub')}</h1>
                <p className="text-sm md:text-base text-slate-400">{t('hubDescription')}</p>
            </div>
            
            {/* Tabs Navigation */}
            <div className="flex gap-1 bg-slate-900/50 p-1 rounded-xl border border-slate-800 backdrop-blur-sm overflow-x-auto scrollbar-hide">
                {tabs.map(tab => (
                    <button 
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`px-3 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2 whitespace-nowrap ${
                        activeTab === tab.id 
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                    >
                        {tab.icon}
                        {tab.label}
                    </button>
                ))}
            </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden p-4 md:p-8">
          {isLoading ? (
            <SkeletonLoader />
          ) : (
            <div className="h-full">
              {activeTab === 'docs' && (
                  <div className="flex h-full border border-slate-800 rounded-2xl bg-slate-900/30 overflow-hidden relative">
                      {/* Mobile Sidebar Toggle */}
                      <button 
                        onClick={() => setIsDocSidebarOpen(!isDocSidebarOpen)}
                        className="md:hidden absolute top-4 right-4 z-20 p-2 bg-slate-800 rounded-lg text-white"
                      >
                         {isDocSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                      </button>

                      {/* Docs Sidebar */}
                      <div className={`
                        absolute inset-y-0 left-0 z-10 w-64 bg-slate-950 border-r border-slate-800 p-4 transform transition-transform duration-300 md:relative md:translate-x-0
                        ${isDocSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                      `}>
                          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Core Concepts</h3>
                          <div className="space-y-1">
                              {DOCUMENTATION.map(doc => (
                                  <button
                                    key={doc.id}
                                    onClick={() => { setActiveDocSection(doc.id); setIsDocSidebarOpen(false); }}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                                        activeDocSection === doc.id 
                                        ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                                    }`}
                                  >
                                      {doc.title}
                                  </button>
                              ))}
                          </div>
                      </div>

                      {/* Docs Content */}
                      <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-[#0B1120]">
                           <div className="prose prose-invert prose-indigo max-w-3xl mx-auto">
                                <div dangerouslySetInnerHTML={{ 
                                    __html: currentDoc.content
                                        .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold text-white mb-6">$1</h1>')
                                        .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-indigo-300 mt-8 mb-4 border-b border-indigo-500/20 pb-2">$1</h2>')
                                        .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold text-white mt-6 mb-3">$1</h3>')
                                        .replace(/\*\*(.*)\*\*/gim, '<strong class="text-white font-bold">$1</strong>')
                                        .replace(/`(.*?)`/gim, '<code class="bg-slate-800 text-pink-400 px-1.5 py-0.5 rounded font-mono text-sm">$1</code>')
                                        .replace(/```bash([\s\S]*?)```/gim, '<pre class="bg-slate-950 border border-slate-800 p-4 rounded-xl text-slate-300 font-mono text-sm overflow-x-auto my-4">$1</pre>')
                                        .replace(/\n/gim, '<br/>')
                                }} />
                           </div>
                      </div>
                  </div>
              )}

              {activeTab === 'blog' && (
                <div className="h-full overflow-y-auto">
                    <BlogTab 
                    bookmarkedPosts={bookmarkedPosts} 
                    onToggleBookmark={handleBookmark}
                    language={language}
                    />
                </div>
              )}
              {activeTab === 'faq' && <div className="h-full overflow-y-auto"><FAQTab language={language} /></div>}
              {activeTab === 'pricing' && <div className="h-full overflow-y-auto"><PricingTab language={language} /></div>}
            </div>
          )}
        </div>
    </div>
  );
};
