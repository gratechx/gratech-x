
import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from './Resources_data';
import { useTranslation } from './useTranslation';
import { Language } from '../types';

interface PricingTabProps {
  language: Language;
}

export const PricingTab: React.FC<PricingTabProps> = ({ language }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const { t } = useTranslation(language);

  return (
    <div className="animate-in fade-in zoom-in duration-500">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 p-1 rounded-xl mb-4">
          <button 
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${billingCycle === 'monthly' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
          >
            {t('monthly')}
          </button>
          <button 
            onClick={() => setBillingCycle('yearly')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${billingCycle === 'yearly' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-white'}`}
          >
            {t('yearly')} <span className="text-[10px] ml-1 bg-white/20 px-1 rounded">{t('save')} 20%</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {PRICING_PLANS.map((plan) => {
          const price = billingCycle === 'yearly' ? Math.floor(plan.price * 0.8) : plan.price;
          return (
            <div key={plan.name} className={`relative bg-slate-900 border rounded-2xl p-8 flex flex-col ${plan.popular ? 'border-indigo-500 shadow-2xl shadow-indigo-500/10 transform scale-105 z-10' : 'border-slate-800 hover:border-slate-700'}`}>
              {plan.popular && (
                <div className="absolute top-0 right-0">
                  <div className="bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl">
                    MOST POPULAR
                  </div>
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">${price}</span>
                  <span className="text-sm text-slate-500">/mo</span>
                </div>
                {billingCycle === 'yearly' && plan.price > 0 && (
                  <p className="text-xs text-emerald-400 mt-1 font-medium">Billed ${price * 12} yearly</p>
                )}
                <p className="text-sm text-slate-400 mt-4 h-10">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`p-1 rounded-full ${feature.included ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-600'}`}>
                      {feature.included ? <Check size={12} /> : <div className="w-3 h-3" />}
                    </div>
                    <span className={`text-sm ${feature.included ? 'text-slate-300' : 'text-slate-600'}`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-3 rounded-xl font-semibold transition-all ${
                plan.popular 
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25' 
                : 'bg-slate-800 hover:border-slate-700 text-white border border-slate-700'
              }`}>
                {plan.price === 0 ? 'Start Building' : 'Upgrade Plan'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
