
import React, { useState, useMemo } from 'react';
import { Search, X, ChevronRight, Bookmark, Filter } from 'lucide-react';
import { BLOG_POSTS } from './Resources_data';
import { useDebounce } from './useDebounce';
import { useTranslation } from './useTranslation';
import { Language } from '../types';

interface BlogTabProps {
  bookmarkedPosts: number[];
  onToggleBookmark: (id: number) => void;
  language: Language;
}

export const BlogTab: React.FC<BlogTabProps> = ({ bookmarkedPosts, onToggleBookmark, language }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;
  const { t } = useTranslation(language);

  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const categories = ['All', 'Saved', 'AI UPDATE', 'TUTORIAL', 'SECURITY', 'GUIDE', 'NEWS'];

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) || 
                            post.excerpt.toLowerCase().includes(debouncedSearchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' ? true : 
                              activeCategory === 'Saved' ? bookmarkedPosts.includes(post.id) : 
                              post.tag === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [debouncedSearchQuery, activeCategory, bookmarkedPosts]);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const currentPosts = filteredPosts.slice((currentPage - 1) * postsPerPage, currentPage * postsPerPage);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder={t('searchArticles')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 text-white pl-10 pr-4 py-2.5 rounded-xl outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-white"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setCurrentPage(1); }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors border ${
                activeCategory === cat 
                ? 'bg-indigo-600 text-white border-indigo-500' 
                : 'bg-slate-950 text-slate-400 border-slate-700 hover:border-slate-500 hover:text-slate-200'
              }`}
            >
              {cat === 'All' ? t('all') : cat === 'Saved' ? t('saved') : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentPosts.map((post) => (
            <div key={post.id} className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col h-full">
              <div className={`h-40 bg-gradient-to-br ${post.imageGradient} p-6 relative`}>
                <div className="absolute top-4 right-4">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onToggleBookmark(post.id); }}
                    className={`p-2 rounded-lg backdrop-blur-md transition-colors ${bookmarkedPosts.includes(post.id) ? 'bg-white text-indigo-600' : 'bg-black/20 text-white hover:bg-black/40'}`}
                  >
                    <Bookmark size={16} fill={bookmarkedPosts.includes(post.id) ? "currentColor" : "none"} />
                  </button>
                </div>
                <div className="absolute bottom-4 left-6">
                  <span className="px-2 py-1 bg-black/30 backdrop-blur-md text-white text-[10px] font-bold rounded uppercase tracking-wider border border-white/10">
                    {post.tag}
                  </span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-center text-xs text-slate-500 mb-3">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-indigo-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-400 text-sm mb-6 line-clamp-3 flex-1">
                  {post.excerpt}
                </p>
                
                <button className="flex items-center text-indigo-400 text-sm font-medium hover:text-indigo-300 transition-colors group/btn">
                  {t('readNow')} <ChevronRight size={16} className="ml-1 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800 border-dashed">
          <div className="inline-flex p-4 rounded-full bg-slate-800 mb-4">
            <Filter size={24} className="text-slate-500" />
          </div>
          <h3 className="text-lg font-bold text-white mb-1">{t('noArticlesFound')}</h3>
          <p className="text-slate-500 text-sm">{t('clearFilters')}</p>
          <button 
            onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
            className="mt-4 px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-500 transition-colors"
          >
            {t('clearFilters')}
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                currentPage === page 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' 
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
