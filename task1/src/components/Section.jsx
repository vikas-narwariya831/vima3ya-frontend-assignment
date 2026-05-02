import React from 'react';
import FormField from './FormField';

// Each section of the form is wrapped here. 
// I've used a thick left border for the header to give it a nice structural feel.
const Section = ({ section }) => (
  <div id={section.id} className="mb-32 scroll-mt-24 min-h-[70vh] flex flex-col justify-start">
    <header className="mb-12 border-l-4 border-violet-600 pl-6">
      <h2 className="text-3xl font-black text-slate-900 tracking-tight">{section.title}</h2>
      {section.description && (
        <p className="mt-4 text-slate-500 text-sm leading-relaxed max-w-[700px]">
          {section.description}
        </p>
      )}
    </header>
    
    {/* Using a responsive grid so the form fields sit side-by-side on larger screens */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      {section.fields.map(f => (
        <FormField
          key={f.name}
          {...f}
        />
      ))}
    </div>
  </div>
);

export default Section;
