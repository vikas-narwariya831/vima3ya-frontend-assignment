import { useState, useEffect } from 'react';

// This hook tracks which sections are currently visible on the screen.
// We use IntersectionObserver because it's way more efficient than listening to scroll events.
export const useScrollSpy = (ids) => {
  // We start with the first section active by default
  const [activeIds, setActiveIds] = useState(new Set([ids[0]]));

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // If a section comes into view (even just a little bit), we mark it as "active"
        if (entry.isIntersecting) {
          const index = ids.indexOf(entry.target.id);
          
          // When you scroll to a section, we mark that section and everything above it as active.
          // This creates that "progress" feel in the sidebar.
          setActiveIds(prev => {
            const next = new Set(prev);
            for (let i = 0; i <= index; i++) {
              next.add(ids[i]);
            }
            return next;
          });
        }
      });
    }, { 
      // We removed the tight margins so that sections trigger as soon as they enter the screen
      threshold: 0.1,
      rootMargin: '0px 0px -10% 0px' 
    });

    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return activeIds;
};
