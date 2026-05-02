import React from 'react';

const HUD = ({ loadTime, activeTab, onTabChange }) => {
  return (
    <>
      <div className="absolute top-8 left-8 z-30 pointer-events-none">
        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          GEOMETRIC<br /><span className="text-violet-600">VOYAGER</span>
        </h1>
        <p className="text-slate-500 text-sm mt-2 tracking-wide">
          A Draco-compressed 3D exploration.
        </p>
        
        {/* Simple tab switcher to toggle between the cube and cylinder views */}
        <div className="mt-8 flex gap-2 pointer-events-auto">
          <button 
            onClick={() => onTabChange('model')}
            className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 shadow-sm border ${
              activeTab === 'model' 
                ? 'bg-violet-600 text-white border-violet-600 shadow-violet-200' 
                : 'bg-white text-slate-400 border-slate-100 hover:border-slate-200 hover:text-slate-600'
            }`}
          >
            Model (Cube)
          </button>
          <button 
            onClick={() => onTabChange('cylinder')}
            className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 shadow-sm border ${
              activeTab === 'cylinder' 
                ? 'bg-violet-600 text-white border-violet-600 shadow-violet-200' 
                : 'bg-white text-slate-400 border-slate-100 hover:border-slate-200 hover:text-slate-600'
            }`}
          >
            Cylinder
          </button>
        </div>

        {loadTime && (
          <div className="mt-6 inline-flex items-center gap-2 bg-slate-900/5 border border-slate-900/10 px-3 py-1.5 rounded-full text-[10px] font-bold text-slate-600 uppercase tracking-wider backdrop-blur-sm">
            <span className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-pulse" />
            Rendered in {loadTime}ms
          </div>
        )}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/60 backdrop-blur-xl px-6 py-3 rounded-full border border-slate-200 text-[10px] text-slate-500 flex gap-6 tracking-[0.1em] z-20 pointer-events-none shadow-sm">
        <span>LEFT CLICK TO ROTATE</span>
        <span className="opacity-20">|</span>
        <span>SCROLL TO ZOOM</span>
      </div>
    </>
  );
};

export default HUD;
