import React, { Suspense, lazy, useState } from 'react';
import Loader from '../components/Loader';
import HUD from '../components/HUD';

// We lazy load the 3D viewer so the page feels instant. The browser only grabs the 3D engine when it's needed.
const ModelViewer = lazy(() => import('../components/ModelViewer'));

const HomePage = () => {
  const [loadTime, setLoadTime] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [activeTab, setActiveTab] = useState('model'); // keeping track of whether we're looking at the cube or the cylinder

  const handleLoaded = React.useCallback((time) => {
    setLoadTime(time);
    setIsReady(true);
  }, []);

  return (
    <div className="w-screen h-screen relative bg-[#f8fafc]">
      <HUD 
        loadTime={loadTime} 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />
      
      <Loader isReady={isReady} />

      <Suspense fallback={null}>
        <ModelViewer 
          onLoaded={handleLoaded} 
          activeTab={activeTab} 
        />
      </Suspense>
    </div>
  );
};

export default HomePage;
