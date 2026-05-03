import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants';

export default function About() {
  return (
    <section id="about" className="py-32 bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square max-w-md mx-auto lg:ml-0"
          >
            <div className="absolute inset-0 bg-indigo-600 rounded-3xl rotate-6 -z-10 opacity-20" />
            <div className="absolute inset-0 bg-slate-900 border border-slate-800 rounded-3xl flex items-center justify-center overflow-hidden">
               <div className="text-center p-8 space-y-4">
                  <div className="w-24 h-24 bg-indigo-600/10 rounded-full mx-auto flex items-center justify-center border border-indigo-500/30">
                    <span className="text-4xl font-bold text-white">HS</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Himanshu Singh</h3>
                  <p className="text-indigo-400 font-bold tracking-[0.2em] uppercase text-[10px]">BCA @ Geeta University</p>
               </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-indigo-600 rounded-full blur-[60px] opacity-10" />
          </motion.div>

          <div className="space-y-10">
            <div className="space-y-4">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-[10px] font-bold uppercase tracking-[0.4em] text-indigo-500"
              >
                The Story
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight"
              >
                Building <span className="text-indigo-400">Products</span> <br />
                That People Love.
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg leading-relaxed max-w-xl"
            >
              {PERSONAL_INFO.about}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 gap-8 pt-8 border-t border-slate-800"
            >
              <div>
                <h4 className="text-white font-bold text-4xl">02+</h4>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-2">Years Learning</p>
              </div>
              <div>
                <h4 className="text-white font-bold text-4xl">15+</h4>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-2">Live Projects</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
