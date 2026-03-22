'use client';

import React, { useRef } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';

export function VideoCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Scroll tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Smoothly scrub the video to match the scroll percentage!
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (videoRef.current && videoRef.current.duration) {
      // requestAnimationFrame ensures smooth scrubbing without choking the main thread
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = latest * videoRef.current.duration;
        }
      });
    }
  });

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Make sure your newly generated video is exactly at this path! */}
        <video
          ref={videoRef}
          src="/sequence.mp4"
          className="w-full h-full object-cover"
          muted
          playsInline
          autoPlay={false}
          preload="auto"
        />

        {/* Dark overlay for text readability against light or dark videos */}
        <div className="absolute inset-0 bg-black/50 pointer-events-none" />

        {/* We place Overlay as a child so it stays sticky over the video */}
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
          Accounts Assistant & Finance Pro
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
