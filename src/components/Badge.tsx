import React from 'react';

export const Badge = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-label text-white/60">
      {children}
    </div>
  );
};
