'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

const FRAME_COUNT = 120; // 0 to 119
const FRAME_PREFIX = '/frame_';
const FRAME_SUFFIX = '_delay-0.066s.png';

export function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Scroll tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Map 0-1 to 0-119 frame index
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  const [loadedProgress, setLoadedProgress] = useState(0);

  // Preload Images
  useEffect(() => {
    let loadedCount = 0;
    const preloadedImages: HTMLImageElement[] = [];

    // Initialize array with empty image objects
    for (let i = 0; i < FRAME_COUNT; i++) {
      preloadedImages.push(new Image());
    }
    setImages(preloadedImages);

    const handleLoadOrError = () => {
      loadedCount++;
      setLoadedProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
      
      // Update the images state to trigger re-renders as new frames become ready
      setImages([...preloadedImages]);

      // Unlock the screen after the first 5 frames are loaded (or if all load)
      if (loadedCount >= 5) {
        setIsLoaded(true);
      }
    };

    const loadImages = () => {
      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = preloadedImages[i];
        // Format index as 3 digits (e.g., 000, 012)
        const paddedIndex = i.toString().padStart(3, '0');
        
        img.onload = handleLoadOrError;
        img.onerror = () => {
          console.error(`Failed to load frame ${paddedIndex}`);
          handleLoadOrError(); // Continue even if one frame fails
        };
        
        // Setting the src triggers the network request
        img.src = `${FRAME_PREFIX}${paddedIndex}${FRAME_SUFFIX}`;
      }
    };

    loadImages();
  }, []);

  // Draw to Canvas logic based on scroll index
  useEffect(() => {
    if (!isLoaded || images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = (progressValue: number) => {
      // Find the direct integer frame to draw right now
      const frameToDraw = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(progressValue))
      );

      let img = images[frameToDraw];
      
      // PROGRESSIVE LOADING FALLBACK:
      // If the exact frame hasn't finished downloading yet, fallback to the closest previous loaded frame.
      if (!img || !img.complete || img.naturalHeight === 0) {
        for (let j = frameToDraw; j >= 0; j--) {
          if (images[j] && images[j].complete && images[j].naturalHeight > 0) {
            img = images[j];
            break;
          }
        }
      }

      if (!img || !img.complete || img.naturalHeight === 0) return;

      // Handle Object Fit Cover logic
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(
        img,
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );
    };

    // Trigger initial render immediately at top of scroll
    render(frameIndex.get());

    // Subscribe to framer motion value changes
    const unsubscribe = frameIndex.on('change', render);

    // Handle Resize logic
    const handleResize = () => {
      if (!canvasRef.current) return;
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
      render(frameIndex.get());
    };

    // Initial sizing
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [isLoaded, images, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-[#121212]">
      {!isLoaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#121212]">
          <div className="text-white text-sm tracking-widest uppercase animate-pulse mb-4">
            Loading Sequence {loadedProgress}%
          </div>
          <div className="w-64 h-1 bg-neutral-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white transition-all duration-300 ease-out"
              style={{ width: `${loadedProgress}%` }}
            />
          </div>
        </div>
      )}
      
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text readability against light images */}
        <div className="absolute inset-0 bg-black/50 pointer-events-none" />
        {/* We place Overlay as a child so it stays sticky over the canvas */}
        <Overlay scrollYProgress={scrollYProgress} />
      </div>
    </div>
  );
}

// ------------------------------------------------------------
// OVERLAY TEXT COMPONENT
// ------------------------------------------------------------
function Overlay({ scrollYProgress }: { scrollYProgress: any }) {
  // Move elements faster (parallax effect)
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -200]);
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);

  const y2 = useTransform(scrollYProgress, [0.2, 0.5], [100, -200]);
  const opacity2 = useTransform(scrollYProgress, [0.15, 0.3, 0.45], [0, 1, 0]);

  const y3 = useTransform(scrollYProgress, [0.5, 0.8], [100, -200]);
  const opacity3 = useTransform(scrollYProgress, [0.45, 0.6, 0.75], [0, 1, 0]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col items-center justify-center p-8">
      
      {/* SECTION 1: 0% */}
      <motion.div 
        style={{ y: y1, opacity: opacity1 }}
        className="absolute w-full flex flex-col items-center text-center max-w-4xl mx-auto"
      >
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white drop-shadow-2xl">
          ANANTHU RAJ
        </h1>
        <p className="mt-4 text-xl md:text-3xl text-neutral-300 font-light tracking-wide uppercase">
          Accouts Assistant & Finance Pro
        </p>
      </motion.div>

      {/* SECTION 2: 30% */}
      <motion.div 
        style={{ y: y2, opacity: opacity2 }}
        className="absolute w-full max-w-6xl mx-auto px-6 md:px-12 flex justify-start"
      >
        <h2 className="text-4xl md:text-7xl font-bold max-w-2xl leading-tight text-white drop-shadow-2xl">
          Ensuring financial accuracy and compliance.
        </h2>
      </motion.div>

      {/* SECTION 3: 60% */}
      <motion.div 
        style={{ y: y3, opacity: opacity3 }}
        className="absolute w-full max-w-6xl mx-auto px-6 md:px-12 flex justify-end text-right"
      >
        <h2 className="text-4xl md:text-7xl font-bold max-w-2xl leading-tight text-white drop-shadow-2xl">
          Bridging the gap between numbers and business growth.
        </h2>
      </motion.div>

    </div>
  );
}
