import React from 'react';
import { CheckCircle2 } from 'lucide-react';

// The sidebar helps users jump between sections quickly. 
// I've used a sticky layout so it stays with them as they scroll.
const Sidebar = ({ sections, activeIds, onSectionClick }) => (
  <aside className="w-[300px] fixed left-0 top-0 bottom-0 bg-white border-r border-slate-100 p-12 flex flex-col gap-12 z-[100] hidden md:flex">
    <h1 className="text-2xl font-black text-violet-600 tracking-tighter">TASK ONE</h1>
    
    <nav>
      <ul className="flex flex-col gap-6">
        {sections.map((s, i) => {
          // Checking if this section is currently visible in the viewport
          const isActive = activeIds.has(s.id);
          
          return (
            <li 
              key={s.id} 
              className={`flex items-center gap-4 font-semibold cursor-pointer transition-all duration-300 ${isActive ? 'text-slate-900' : 'text-slate-400'}`}
              onClick={() => onSectionClick(s.id)}
            >
              {/* This dot animates to violet when the section is active */}
              <div className={`w-3 h-3 rounded-full transition-all duration-500 ${isActive ? 'bg-violet-600 shadow-[0_0_15px_rgba(139,92,246,0.5)] scale-110' : 'bg-slate-200'}`} />
              
              <span className={isActive ? 'translate-x-1 transition-transform' : ''}>
                Section {String.fromCharCode(65 + i)}
              </span>
              
              {/* A little checkmark appears as a "completed" hint */}
              {isActive && <CheckCircle2 size={14} className="ml-auto text-violet-600" />}
            </li>
          );
        })}
      </ul>
    </nav>
  </aside>
);

export default Sidebar;
