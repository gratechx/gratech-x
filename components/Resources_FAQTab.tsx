
import React, { useState, useMemo } from 'react';
import { Search, X, HelpCircle, ChevronUp, ChevronDown, Check } from 'lucide-react';
import { FAQS } from './Resources_data';
import { useDebounce } from './useDebounce';
import { useTranslation } from './useTranslation';
import { Language } from '../types';

interface FAQTabProps {
  language: Language;
}

export const FAQTab: React.FC<FAQTabProps> = ({ language }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaqId, setExpandedFaqId] = useState<number | null>(null);
  const { t } = useTranslation(language);
  
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const filteredFAQs = useMemo(() => {
    return FAQS.filter(item => 
      item.q.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) || 
      item.a.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
    );
  }, [debouncedSearchQuery]);

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500" size={20} />
        <input 
          type="text" 
          placeholder={t('findAnswers')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-900 border border-slate-800 text-white pl-12 pr-4 py-4 rounded-2xl outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all shadow-lg"
        />
        {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-white"
            >
              <X size={16} />
            </button>
        )}
      </div>

      <div className="space-y-4">
        {filteredFAQs.length > 0 ? filteredFAQs.map((faq) => (
          <div 
            key={faq.id} 
            className={`bg-slate-900 border rounded-2xl overflow-hidden transition-all duration-300 ${
                expandedFaqId === faq.id 
                ? 'border-indigo-500/50 shadow-lg shadow-indigo-500/10' 
                : 'border-slate-800 hover:border-slate-700'
            }`}
          >
            <button 
              onClick={() => setExpandedFaqId(expandedFaqId === faq.id ? null : faq.id)}
              className="w-full px-6 py-5 flex justify-between items-center text-left"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${expandedFaqId === faq.id ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-500'}`}>
                    <HelpCircle size={20} />
                </div>
                <div>
                    <h3 className={`font-medium transition-colors ${expandedFaqId === faq.id ? 'text-white' : 'text-slate-300'}`}>
                        {faq.q}
                    </h3>
                    <span className="text-xs text-slate-500 mt-1 block">{faq.category}</span>
                </div>
              </div>
              {expandedFaqId === faq.id ? <ChevronUp size={20} className="text-slate-500" /> : <ChevronDown size={20} className="text-slate-500" />}
            </button>
            
            {expandedFaqId === faq.id && (
              <div className="px-6 pb-6 pt-0 ml-[3.25rem]">
                <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-slate-800 pl-4">
                  {faq.a}
                </p>
                <div className="flex gap-4 mt-4 pl-4">
                    <button className="text-xs text-slate-500 hover:text-indigo-400 flex items-center gap-1 transition-colors">
                        <Check size={12} /> {t('helpful')}
                    </button>
                    <button className="text-xs text-slate-500 hover:text-red-400 flex items-center gap-1 transition-colors">
                        <X size={12} /> {t('notHelpful')}
                    </button>
                </div>
              </div>
            )}
          </div>
        )) : (
            <div className="text-center py-12 text-slate-500">
                <p>{t('noFaqsFound')} "{searchQuery}"</p>
            </div>
        )}
      </div>
    </div>
  );
};
