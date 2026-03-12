"use client";

import { useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 60;

function getFramePath(index: number) {
  const paddedIndex = index.toString().padStart(2, "0");
  return `/sequence/frame_${paddedIndex}_delay-0.033s.webp`;
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Preload Images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Draw on Canvas when scroll updates or images load
  useEffect(() => {
    if (images.length === 0) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Handle Resize
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(scrollYProgress.get());
    };
    
    const renderFrame = (progress: number) => {
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(progress * FRAME_COUNT)
      );
      
      const img = images[frameIndex];
      // Draw image using object-fit: cover logic
      if (img && img.complete && img.naturalHeight !== 0) {
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShiftX = (canvas.width - img.width * ratio) / 2;
        const centerShiftY = (canvas.height - img.height * ratio) / 2;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Calculate opacity fade out at the very end of the scroll (from 85% to 100%)
        let opacity = 1;
        if (progress > 0.85) {
          // Map 0.85-1.0 to 1.0-0.0
          // The difference is 0.15, so 1 / 0.15 = 6.666
          opacity = Math.max(0, 1 - (progress - 0.85) * 6.666);
        }
        ctx.globalAlpha = opacity;
        
        ctx.drawImage(
          img,
          0, 0, img.width, img.height,
          centerShiftX, centerShiftY, img.width * ratio, img.height * ratio
        );
        
        // Reset globalAlpha so other draws aren't affected
        ctx.globalAlpha = 1;
      } else if (img && !img.complete) {
        // If the exact frame isn't loaded yet, try to wait for it
        img.onload = () => {
           // redraw once loaded if still current
           if (Math.min(FRAME_COUNT - 1, Math.floor(scrollYProgress.get() * FRAME_COUNT)) === frameIndex) {
              renderFrame(progress);
           }
        }
      }
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      renderFrame(latest);
    });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      unsubscribe();
    };
  }, [images, scrollYProgress]);

  return (
    <div ref={containerRef} className="h-[500vh] w-full bg-[#121212] relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
    </div>
  );
}
