import React from 'react';
import { useProgress } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ isReady }) => {
  const { progress } = useProgress();
  
  // We use isReady to know exactly when the 3D scene is fully set up and ready to show
  const isFinished = isReady;

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div 
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="absolute inset-0 bg-[#f8fafc] flex flex-col items-center justify-center z-[100]"
        >
          {/* A cool morphing shape to keep users entertained while waiting */}
          <div className="relative w-32 h-32 flex items-center justify-center mb-12">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 180, 270, 360],
                borderRadius: ["20%", "50%", "20%"],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-20 h-20 bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-2xl shadow-violet-500/40"
            />
            <motion.div 
              animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute w-32 h-32 border-2 border-violet-200 rounded-full"
            />
          </div>
          
          <div className="flex flex-col items-center gap-4 text-center">
            {/* Showing the real-time progress percentage from Three.js */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="flex flex-col gap-1"
            >
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mb-2">
                Neural Engine
              </span>
              <h2 className="text-3xl font-black text-slate-900 font-mono tracking-tighter">
                {Math.round(progress)}%
              </h2>
            </motion.div>

            <div className="flex flex-col gap-1">
              <motion.p 
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-[11px] font-bold text-violet-600 uppercase tracking-[0.2em]"
              >
                {isReady ? 'Finalizing Workspace' : 'Constructing Geometry'}
              </motion.p>
              <p className="text-[9px] text-slate-400 uppercase tracking-widest">
                Optimizing Mesh Buffers
              </p>
            </div>
          </div>

          <div className="absolute bottom-24 w-40 h-[2px] bg-slate-200 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-violet-600 shadow-[0_0_10px_#8b5cf6]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
