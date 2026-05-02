import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { 
  OrbitControls, 
  ContactShadows, 
  PerspectiveCamera,
  useGLTF,
  Float,
  Environment,
  PresentationControls
} from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';

// Preloading the model so it's ready to go as soon as the component mounts
useGLTF.preload('/model-compressed.glb');

const Model = ({ url, onLoaded }) => {
  const startTime = useMemo(() => performance.now(), []);
  const hasLoaded = useRef(false);

  const { scene } = useGLTF(url, 'https://www.gstatic.com/draco/versioned/decoders/1.5.6/');

  useEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          if (child.material) {
            child.material.roughness = 0.4;
            child.material.metalness = 0.3;
            child.material.color.set('#6366f1');
          }
        }
      });

      if (!hasLoaded.current) {
        const loadTime = (performance.now() - startTime).toFixed(2);
        if (onLoaded) onLoaded(loadTime);
        hasLoaded.current = true;
      }
    }
  }, [scene, onLoaded, startTime]);

  return (
    <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.5}>
      <primitive object={scene} scale={0.7} position={[0, 0, 0]} />
    </Float>
  );
};

const CylinderObject = () => {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.8, 0.8, 1.2, 64]} />
        <meshStandardMaterial color="#8b5cf6" metalness={0.5} roughness={0.2} />
      </mesh>
    </Float>
  );
};

const ModelViewer = ({ onLoaded, activeTab }) => {
  return (
    <div className="w-full h-full bg-[#f8fafc]">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 1, 5], fov: 40 }}>
        <color attach="background" args={['#f8fafc']} />
        
        <ambientLight intensity={0.4} />
        <spotLight 
          position={[10, 10, 10]} 
          angle={0.15} 
          penumbra={1} 
          intensity={1} 
          castShadow 
          shadow-mapSize={[2048, 2048]}
        />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
        
        <React.Suspense fallback={null}>
          <Environment preset="city" />
          
          {activeTab === 'model' ? (
            <Model url="/model-compressed.glb" onLoaded={onLoaded} />
          ) : (
            <CylinderObject />
          )}

          <ContactShadows 
            position={[0, -1, 0]} 
            opacity={0.3} 
            scale={10} 
            blur={2.5} 
            far={4} 
          />
        </React.Suspense>

        <PresentationControls
          global
          config={{ mass: 2, tension: 500 }}
          snap={{ mass: 4, tension: 1500 }}
          rotation={[0, 0.3, 0]}
          polar={[-Math.PI / 4, Math.PI / 4]}
          azimuth={[-Math.PI / 4, Math.PI / 4]}
        >
          <OrbitControls 
            enablePan={false} 
            enableZoom={true}
            minDistance={3} 
            maxDistance={8}
            makeDefault
          />
        </PresentationControls>

        <EffectComposer disableNormalPass>
          <Bloom luminanceThreshold={1} mipmapBlur intensity={0.1} radius={0.4} />
          <Noise opacity={0.02} />
          <Vignette eskil={false} offset={0.1} darkness={0.2} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default ModelViewer;
