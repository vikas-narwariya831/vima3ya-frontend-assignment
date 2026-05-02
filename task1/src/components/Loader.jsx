import React from 'react';

// This is a simple skeleton loader that shows up when the form is "processing"
const Loader = () => (
  <div className="fixed inset-0 bg-white/60 backdrop-blur-md flex items-center justify-center z-[1000]">
    <div className="w-[350px] bg-white rounded-2xl p-10 border border-slate-100 shadow-2xl">
      <div className="animate-pulse flex flex-col gap-4">
        {/* These grey boxes simulate a "loading" state for content */}
        <div className="h-3 bg-slate-100 rounded w-3/4" />
        <div className="h-3 bg-slate-100 rounded w-full" />
        <div className="h-3 bg-slate-100 rounded w-5/6" />
      </div>
      <p className="text-center mt-8 text-slate-900 font-black uppercase text-[10px] tracking-[0.3em]">
        Processing Data...
      </p>
    </div>
  </div>
);

export default Loader;
