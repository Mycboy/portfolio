import { motion } from 'motion/react';
import { PROJECTS, PERSONAL_INFO } from '../constants';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-[10px] font-bold uppercase tracking-[0.4em] text-indigo-500"
            >
              Portfolio
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter"
            >
              Featured Work
            </motion.h2>
          </div>
          <a href={PERSONAL_INFO.behance} target="_blank" rel="noopener noreferrer" className="text-[10px] text-slate-500 font-bold uppercase cursor-pointer hover:text-white transition-colors tracking-widest">
            See All on Behance
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-slate-900 border border-slate-800 rounded-[32px] p-4 flex flex-col cursor-pointer hover:border-indigo-500/50 transition-all duration-500 overflow-hidden"
            >
              {/* Image Area */}
              <div className={cn(
                "h-64 rounded-2xl mb-6 relative overflow-hidden bg-gradient-to-br",
                project.imageColor
              )}>
                 {project.image && (
                   <img 
                     src={project.image} 
                     alt={project.title}
                     referrerPolicy="no-referrer"
                     className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                   />
                 )}
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                 <div className="absolute top-4 left-4 flex gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[8px] font-bold uppercase tracking-widest px-2 py-1 bg-black/40 backdrop-blur-md text-white rounded-lg border border-white/10">
                        {tag}
                      </span>
                    ))}
                 </div>
              </div>

              {/* Text Area */}
              <div className="px-4 pb-4 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 mt-auto">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-800">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600 group-hover:text-indigo-500 transition-colors">View Project</span>
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:bg-indigo-600 transition-all">
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-20 text-center"
        >
          <a
            href={PERSONAL_INFO.upwork}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 px-12 py-5 rounded-full border border-slate-800 text-white font-bold text-sm uppercase tracking-widest hover:bg-slate-900 transition-all group"
          >
            Start a project with me
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

