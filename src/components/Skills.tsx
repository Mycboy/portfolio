import { motion } from 'motion/react';
import { SKILLS } from '../constants';
import { cn } from '../lib/utils';

export default function Skills() {
  const categories = Array.from(new Set(SKILLS.map((s) => s.category)));

  return (
    <section id="skills" className="py-32 bg-[#09090B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
          <div className="space-y-4">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-bold uppercase tracking-[0.4em] text-indigo-500"
            >
              Expertise
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter"
            >
              My Core Tools<span className="text-indigo-600">.</span>
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Progress Bar Style Skills */}
          <div className="space-y-8 bg-slate-900 border border-slate-800 p-10 rounded-[32px]">
             <h3 className="text-lg font-bold text-white mb-6 flex items-center">
                <span className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>
                Proficiency
             </h3>
             <div className="space-y-6">
                {[
                  { name: 'Frontend Development', value: '95%' },
                  { name: 'React & Frameworks', value: '88%' },
                  { name: 'UI/UX Design', value: '92%' },
                  { name: 'Backend Systems', value: '75%' }
                ].map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-[10px] font-bold mb-2 uppercase tracking-widest text-slate-400">
                      <span>{skill.name}</span>
                      <span className="text-indigo-400">{skill.value}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: skill.value }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className="h-full bg-indigo-500" 
                      />
                    </div>
                  </div>
                ))}
             </div>
          </div>

          {/* Tag Style Skills */}
          <div className="grid grid-cols-2 gap-4">
             {categories.map((category, idx) => (
               <motion.div
                 key={category}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.1 }}
                 className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/30 transition-colors"
               >
                 <h4 className="text-xs font-bold text-white mb-4 uppercase tracking-[0.2em]">{category}</h4>
                 <div className="flex flex-wrap gap-2">
                   {SKILLS.filter((s) => s.category === category).map((skill) => (
                     <span key={skill.name} className="px-2 py-1 bg-slate-800 text-[9px] rounded-lg font-bold border border-slate-700 text-slate-400">
                       {skill.name}
                     </span>
                   ))}
                 </div>
               </motion.div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
}
