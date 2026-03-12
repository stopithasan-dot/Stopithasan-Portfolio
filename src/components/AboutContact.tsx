"use client";

import { motion } from "framer-motion";

export default function AboutContact() {
  return (
    <section className="bg-[#0a0a0a] text-white py-32 px-6 md:px-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
        
        {/* Left Side: Image Profile */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/3 flex flex-col items-start"
        >
          <div className="w-full aspect-[4/5] bg-[#1a1a1a] rounded-3xl relative overflow-hidden mb-8 border border-white/10 shadow-2xl">
            {/* Provide your profile pic in public/about/profile.jpg */}
            <img 
              src="/about/profile.jpg" 
              alt="Hasan Ali Profile" 
              className="absolute inset-0 w-full h-full object-cover transition-all duration-700" 
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
            {/* Fallback texture */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent"></div>
          </div>
          
          <h2 className="text-4xl font-bold tracking-tighter mb-2">Hasan Ali</h2>
          <p className="text-gray-400 font-medium tracking-wide">Lucknow, Uttar Pradesh, India</p>

        </motion.div>

        {/* Right Side: Text & Contact */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-2/3 flex flex-col justify-center"
        >
          <div className="prose prose-invert prose-lg max-w-none mb-16 text-gray-300">
            <p className="text-2xl leading-relaxed font-light mb-6">
              Hasan Ali is an AI Filmmaker and Video Editor based in Lucknow, India. He specializes in <strong className="text-white font-semibold">cinematic storytelling</strong>, viral social media edits, and AI-generated visuals.
            </p>
            <p className="text-xl leading-relaxed font-light">
              His work blends creativity with advanced editing techniques to produce engaging video content. Hasan has created multiple viral reels with millions of views and is recognized for his cinematic editing style and storytelling approach.
            </p>
          </div>

          <div className="flex gap-6 items-center flex-wrap">
            <a 
              href="mailto:alihasanali9389@gmail.com"
              className="px-10 py-5 bg-white text-black font-bold text-lg rounded-full hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:-translate-y-1 transform duration-300"
            >
              Get In Touch
            </a>
            
            <a 
              href="https://instagram.com/stopithasan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-5 border border-white/20 text-white font-bold text-lg rounded-full hover:border-white hover:bg-white/5 transition-colors duration-300 flex items-center gap-3"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C14.717 2 15.056 2.01 16.122 2.06C17.187 2.11 17.912 2.277 18.55 2.525C19.21 2.779 19.766 3.123 20.322 3.678C20.877 4.234 21.221 4.79 21.475 5.45C21.723 6.088 21.89 6.813 21.94 7.878C21.989 8.944 22 9.283 22 12C22 14.717 21.989 15.056 21.94 16.122C21.89 17.187 21.723 17.912 21.475 18.55C21.221 19.21 20.877 19.766 20.322 20.322C19.766 20.877 19.21 21.221 18.55 21.475C17.912 21.723 17.187 21.89 16.122 21.94C15.056 21.989 14.717 22 12 22C9.283 22 8.944 21.989 7.878 21.94C6.813 21.89 6.088 21.723 5.45 21.475C4.79 21.221 4.234 20.877 3.678 20.322C3.123 19.766 2.779 19.21 2.525 18.55C2.277 17.912 2.11 17.187 2.06 16.122C2.01 15.056 2 14.717 2 12C2 9.283 2.01 8.944 2.06 7.878C2.11 6.813 2.277 6.088 2.525 5.45C2.779 4.79 3.123 4.234 3.678 3.678C4.234 3.123 4.79 2.779 5.45 2.525C6.088 2.277 6.813 2.11 7.878 2.06C8.944 2.01 9.283 2 12 2ZM12 4.16C9.337 4.16 9.003 4.17 7.971 4.217C7.02 4.261 6.381 4.453 5.86 4.656C5.32 4.866 4.866 5.148 4.411 5.603C3.956 6.058 3.674 6.512 3.464 7.052C3.261 7.573 3.069 8.212 3.025 9.163C2.978 10.195 2.968 10.529 2.968 13.192C2.968 15.855 2.978 16.189 3.025 17.221C3.069 18.172 3.261 18.811 3.464 19.332C3.674 19.872 3.956 20.326 4.411 20.781C4.866 21.236 5.32 21.518 5.86 21.728C6.381 21.931 7.02 22.123 7.971 22.167C9.003 22.214 9.337 22.224 12 22.224C14.663 22.224 14.997 22.214 16.029 22.167C16.98 22.123 17.619 21.931 18.14 21.728C18.68 21.518 19.134 21.236 19.589 20.781C20.044 20.326 20.326 19.872 20.536 19.332C20.739 18.811 20.931 18.172 20.975 17.221C21.022 16.189 21.032 15.855 21.032 13.192C21.032 10.529 21.022 10.195 20.975 9.163C20.931 8.212 20.739 7.573 20.536 7.052C20.326 6.512 20.044 6.058 19.589 5.603C19.134 5.148 18.68 4.866 18.14 4.656C17.619 4.453 16.98 4.261 16.029 4.217C14.997 4.17 14.663 4.16 12 4.16ZM12 6.865C9.164 6.865 6.865 9.164 6.865 12C6.865 14.836 9.164 17.135 12 17.135C14.836 17.135 17.135 14.836 17.135 12C17.135 9.164 14.836 6.865 12 6.865ZM12 14.975C10.357 14.975 9.025 13.643 9.025 12C9.025 10.357 10.357 9.025 12 9.025C13.643 9.025 14.975 10.357 14.975 12C14.975 13.643 13.643 14.975 12 14.975ZM16.538 5.928C16.538 6.723 15.895 7.366 15.1 7.366C14.305 7.366 13.662 6.723 13.662 5.928C13.662 5.133 14.305 4.49 15.1 4.49C15.895 4.49 16.538 5.133 16.538 5.928Z" fill="currentColor"/>
              </svg>
              Instagram
            </a>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
