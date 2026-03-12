"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Hero Section (0% to 15%)
  const opacityHero = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const yHero = useTransform(scrollYProgress, [0, 0.15], [0, -100]);

  // Text 1 (15% to 30%)
  const opacity1 = useTransform(scrollYProgress, [0.15, 0.2, 0.25, 0.3], [0, 1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0.15, 0.3], [50, -50]);

  // Text 2 (30% to 45%)
  const opacity2 = useTransform(scrollYProgress, [0.3, 0.35, 0.4, 0.45], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.3, 0.45], [50, -50]);

  // Text 3 (45% to 60%)
  const opacity3 = useTransform(scrollYProgress, [0.45, 0.5, 0.55, 0.6], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.45, 0.6], [50, -50]);

  // Text 4 (60% to 75%)
  const opacity4 = useTransform(scrollYProgress, [0.6, 0.65, 0.7, 0.75], [0, 1, 1, 0]);
  const y4 = useTransform(scrollYProgress, [0.6, 0.75], [50, -50]);

  // Text 5 (75% to 90%)
  const opacity5 = useTransform(scrollYProgress, [0.75, 0.8, 0.85, 0.95], [0, 1, 1, 0]);
  const y5 = useTransform(scrollYProgress, [0.75, 0.95], [50, -50]);

  return (
    <div ref={containerRef} className="absolute top-0 left-0 w-full h-[500vh] z-10 pointer-events-none">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center px-6 md:px-24">
        
        {/* Hero Section */}
        <motion.div 
          style={{ opacity: opacityHero, y: yHero }}
          className="absolute text-center mt-32 md:mt-0"
        >
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-4 drop-shadow-lg">
            Hasan Ali
          </h1>
          <p className="text-2xl md:text-4xl font-medium text-gray-200 drop-shadow-md mb-4">
            AI Filmmaker & Video Editor
          </p>
          <p className="text-md md:text-xl text-gray-400 max-w-2xl mx-auto">
            Creating cinematic visuals, viral edits, and AI-powered storytelling.
          </p>
        </motion.div>

        {/* Text 1: Left */}
        <motion.div 
          style={{ opacity: opacity1, y: y1 }}
          className="absolute left-6 md:left-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-md">
            I create cinematic edits
          </h2>
        </motion.div>

        {/* Text 2: Right */}
        <motion.div 
          style={{ opacity: opacity2, y: y2 }}
          className="absolute right-6 md:right-24 text-right"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-md">
            Turning ideas into <br /> visual stories
          </h2>
        </motion.div>

        {/* Text 3: Center */}
        <motion.div 
          style={{ opacity: opacity3, y: y3 }}
          className="absolute text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-md">
            Crafting viral social media content
          </h2>
        </motion.div>

        {/* Text 4: Left */}
        <motion.div 
          style={{ opacity: opacity4, y: y4 }}
          className="absolute left-6 md:left-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-md">
            Exploring AI-powered <br /> filmmaking
          </h2>
        </motion.div>

        {/* Text 5: Right */}
        <motion.div 
          style={{ opacity: opacity5, y: y5 }}
          className="absolute right-6 md:right-24 text-right"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-md">
            Blending creativity <br /> with technology
          </h2>
        </motion.div>

      </div>
    </div>
  );
}
