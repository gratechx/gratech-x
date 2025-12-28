
import React from 'react';

export const SkeletonLoader: React.FC = () => {
  return (
    <div className="animate-pulse space-y-4">
      {[1, 2, 3].map(i => (
        <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-48 w-full opacity-50">
           <div className="h-4 bg-slate-800 rounded w-1/4 mb-4"></div>
           <div className="h-6 bg-slate-800 rounded w-3/4 mb-4"></div>
           <div className="h-4 bg-slate-800 rounded w-full mb-2"></div>
           <div className="h-4 bg-slate-800 rounded w-2/3"></div>
        </div>
      ))}
    </div>
  );
};
