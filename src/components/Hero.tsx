import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants';
import AvatarUpload from './AvatarUpload';

export default function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center pt-32 overflow-hidden bg-[#09090B]">
      {/* Background Glow */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-1 gap-12 items-center w-full relative">
        <div className="space-y-10 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-800 bg-slate-900/50 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-400">{PERSONAL_INFO.title}</span>
          </motion.div>

          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-[90px] lg:text-[110px] font-extrabold tracking-tight text-white leading-[0.85]"
            >
              Building <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-indigo-400">Digital</span> <br />
              Experiences.
            </motion.h1>

            <div className="flex flex-col md:flex-row items-center gap-12 md:gap-48">
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-xl text-slate-400 max-w-md font-medium leading-relaxed shrink-0"
              >
                Hi, I'm <span className="text-white font-bold">{PERSONAL_INFO.name}</span>. Full-stack developer focused on creating high-performance web applications and elegant UI/UX designs.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, scale: 0, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                className="group relative shrink-0 md:ml-auto md:-translate-x-[60px]"
              >
                <div className="w-64 h-64 md:w-96 md:h-96 rounded-full border-4 border-indigo-500/30 p-2 bg-slate-900 shadow-[0_0_100px_rgba(79,70,229,0.5)] overflow-hidden relative">
                   <img 
                     src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=600" 
                     alt="Profile Accent"
                     className="w-full h-full object-cover rounded-full mix-blend-luminosity group-hover:mix-blend-normal hover:scale-110 transition-all duration-700"
                   />
                   <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 via-transparent to-blue-500/20 group-hover:opacity-0 transition-opacity" />
                </div>
                {/* Decorative ring around the image */}
                <div className="absolute -inset-8 border border-indigo-500/20 rounded-full animate-[spin_10s_linear_infinite] pointer-events-none" />
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href={PERSONAL_INFO.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-indigo-600 text-white font-bold text-sm uppercase rounded-xl flex items-center gap-2 hover:bg-indigo-500 transition-all shadow-indigo transition-transform active:scale-95"
            >
              Hire Me on Upwork
            </a>
            <a
              href={PERSONAL_INFO.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-slate-700 hover:bg-slate-800 text-white font-bold text-sm uppercase rounded-xl flex items-center gap-2 transition-all transition-transform active:scale-95"
            >
              View Behance
            </a>
          </motion.div>
        </div>

        {/* Hero Visual - The area circled in the screenshot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="hidden lg:flex justify-center relative z-10"
        >
          <div className="relative w-[500px] h-[500px] flex items-center justify-center">
             {/* Orbital Rings */}
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute w-full h-full border border-indigo-500/10 rounded-full"
             >
                <div className="absolute top-1/2 -left-1 w-2 h-2 bg-indigo-500 rounded-full blur-[2px]" />
             </motion.div>
             <motion.div 
               animate={{ rotate: -360 }}
               transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
               className="absolute w-[80%] h-[80%] border border-blue-500/10 rounded-full"
             >
                <div className="absolute bottom-1/2 -right-1 w-2 h-2 bg-blue-500 rounded-full blur-[2px]" />
             </motion.div>

             {/* Main Glass Sphere */}
             <motion.div 
               animate={{ 
                 y: [0, -25, 0],
                 rotateX: [0, 10, 0],
                 rotateY: [0, 15, 0]
               }}
               transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
               style={{ perspective: 1000 }}
               className="relative w-64 h-64 bg-gradient-to-br from-white/10 via-white/5 to-transparent rounded-full border border-white/20 backdrop-blur-3xl shadow-[0_0_100px_rgba(79,70,229,0.2)] flex items-center justify-center group"
             >
                {/* Internal Glow */}
                <div className="absolute inset-4 rounded-full bg-indigo-500/10 blur-2xl animate-pulse" />
                
                {/* Avatar Upload Component */}
                <AvatarUpload />

                {/* Glass Nodes */}
                <motion.div 
                   animate={{ y: [0, 15, 0] }}
                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                   className="absolute -top-12 -right-12 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl text-[10px] font-bold text-white tracking-widest uppercase shadow-xl"
                >
                  <span className="text-indigo-400 mr-2 opacity-50">#</span> DESIGN
                </motion.div>

                <motion.div 
                   animate={{ y: [0, -15, 0] }}
                   transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                   className="absolute -bottom-10 -left-16 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl text-[10px] font-bold text-white tracking-widest uppercase shadow-xl"
                >
                  <span className="text-blue-400 mr-2 opacity-50">&lt;/&gt;</span> CODE
                </motion.div>
             </motion.div>

             {/* Background Atmosphere */}
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.1)_0%,transparent_70%)] pointer-events-none" />
          </div>
        </motion.div>

        {/* Floating Socials / Indicators - Positioned absolutely relative to the section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="hidden lg:flex flex-col gap-12 absolute right-8 top-1/2 -translate-y-1/2 z-20"
        >
          <div className="flex flex-col items-center gap-8 text-slate-600">
             <div className="w-px h-24 bg-gradient-to-b from-transparent via-indigo-500/50 to-transparent" />
             <div className="flex flex-col gap-6 items-center">
                {Object.entries(PERSONAL_INFO.socials).map(([key, url]) => (
                  <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors text-[10px] font-bold uppercase tracking-[0.2em] vertical-rl rotate-180">
                    {key}
                  </a>
                ))}
             </div>
             <div className="w-px h-24 bg-gradient-to-b from-transparent via-slate-700 to-transparent" />
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:block">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[8px] uppercase tracking-[0.3em] text-slate-600 font-bold">Scroll</span>
          <div className="w-5 h-8 border border-slate-800 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
