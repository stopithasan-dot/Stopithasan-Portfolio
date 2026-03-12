"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Viral Cinematic Instagram Reel",
    desc: "A cinematic short-form Instagram reel featuring dramatic pacing, beat-synced editing, and visual storytelling designed for high engagement.",
    link: "https://www.instagram.com/reel/DSKfA5Gk8qE/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    thumb: "/projects/thumb-1.jpg",
    hoverGif: "/projects/hover-1.gif"
  },
  {
    title: "AI Generated Cinematic Scene",
    desc: "A visually immersive cinematic scene created using AI tools and advanced prompting techniques to simulate film-like storytelling.",
    link: "https://www.instagram.com/reel/DSho7KKk_Bb/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    thumb: "/projects/thumb-2.jpg",
    hoverGif: "/projects/hover-2.gif"
  },
  {
    title: "Fastrack ad Recreation",
    desc: "I recreated the Fastrack ad focusing on precision, color grading, and dynamic cuts.",
    link: "https://www.instagram.com/reel/DVi02xWky8K/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    thumb: "/projects/thumb-3.jpg",
    hoverGif: "/projects/hover-3.gif"
  },
  {
    title: "Story Driven Cinematic Edit",
    desc: "Narrative-focused video edit designed to deliver emotional impact using cinematic pacing and storytelling techniques.",
    link: "https://www.instagram.com/reel/DUvPx_kE-fc/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    thumb: "/projects/thumb-4.jpg",
    hoverGif: "/projects/hover-4.gif"
  }
];

export default function Projects() {
  return (
    <section className="min-h-screen bg-[#101010] py-32 px-6 md:px-24">
      <div className="max-w-7xl mx-auto text-white">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-20 tracking-tighter"
        >
          Selected Work
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((proj, idx) => (
            <motion.a
              href={proj.link}
              target="_blank"
              rel="noopener noreferrer"
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: (idx % 2) * 0.15 }} // Staggered entrance
              className={`group relative p-2 md:p-4 rounded-3xl transition-all duration-500 cursor-pointer block hover:-translate-y-2 ${idx === 4 ? "md:col-span-2 md:max-w-3xl md:mx-auto" : ""}`}
            >
              {/* Thumbnail Container */}
              <div className="h-72 md:h-96 w-full bg-[#1a1a1a] rounded-2xl mb-8 flex items-center justify-center overflow-hidden relative shadow-lg group-hover:shadow-[0_0_40px_rgba(255,255,255,0.1)] border border-white/5 group-hover:border-white/20 transition-all duration-500">

                {/* Fallback pattern while waiting for images/video */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent mix-blend-overlay z-0"></div>
                <span className="text-white/20 font-medium tracking-widest uppercase text-sm z-0">Cinematic Loading</span>

                {/* 
                  Drop your images/videos in public/projects/ 
                  and uncomment/adjust these tags: 
                */}
                <img
                  src={proj.thumb}
                  alt={proj.title}
                  className="absolute inset-0 w-full h-full object-cover z-10 transition-opacity duration-700 group-hover:opacity-0"
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />

                <img
                  src={proj.hoverGif}
                  alt={`${proj.title} animated preview`}
                  className="absolute inset-0 w-full h-full object-cover z-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />

                {/* Overlay Gradient for readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Text Content */}
              <div className="px-4">
                <h3 className="text-3xl font-bold mb-3 tracking-tight group-hover:text-gray-200 transition-colors">{proj.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed group-hover:text-gray-300 transition-colors">{proj.desc}</p>

                <div className="mt-6 flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-white/50 group-hover:text-white transition-colors duration-300">
                  <span>View Project</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-1 transition-transform">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
