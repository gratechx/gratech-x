
import React from 'react';
import { Language } from '../types';

const translations = {
  en: {
    knowledgeHub: 'Knowledge Hub',
    hubDescription: 'Enterprise documentation, updates, and resource management.',
    latestNews: 'Latest News',
    faqDatabase: 'FAQ Database',
    planAndPricing: 'Plan & Pricing',
    searchArticles: 'Search articles via Neural Index...',
    all: 'All',
    saved: 'Saved',
    clearFilters: 'Clear Filters',
    noArticlesFound: 'No articles found matching',
    page: 'Page',
    of: 'of',
    findAnswers: 'Find answers...',
    noFaqsFound: 'No FAQs found matching',
    monthly: 'Monthly',
    yearly: 'Yearly',
    save: 'SAVE',
    readNow: 'Read Now',
    helpful: 'Helpful',
    notHelpful: 'Not Helpful'
  },
  ar: {
    knowledgeHub: 'مركز المعرفة',
    hubDescription: 'وثائق المؤسسة والتحديثات وإدارة الموارد.',
    latestNews: 'آخر الأخبار',
    faqDatabase: 'قاعدة الأسئلة',
    planAndPricing: 'الخطط والأسعار',
    searchArticles: 'ابحث في المقالات عبر الفهرس العصبي...',
    all: 'الكل',
    saved: 'المحفوظة',
    clearFilters: 'مسح الفلاتر',
    noArticlesFound: 'لم يتم العثور على مقالات تطابق',
    page: 'صفحة',
    of: 'من',
    findAnswers: 'ابحث عن إجابات...',
    noFaqsFound: 'لم يتم العثور على أسئلة تطابق',
    monthly: 'شهريًا',
    yearly: 'سنويًا',
    save: 'خصم',
    readNow: 'اقرأ الآن',
    helpful: 'مفيد',
    notHelpful: 'غير مفيد'
  }
};

export const useTranslation = (language: Language) => {
  const t = (key: keyof typeof translations.en): string => {
    return translations[language][key] || key;
  };
  return { t };
};
