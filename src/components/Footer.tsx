import { PERSONAL_INFO } from '../constants';

export default function Footer() {
  return (
    <footer className="py-12 bg-[#09090B] border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center font-bold text-white text-[10px]">H</div>
          <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">© {new Date().getFullYear()} {PERSONAL_INFO.name}</span>
        </div>

        <div className="flex gap-8">
          {['About', 'Projects', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
           <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Available for freelance</span>
           <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[8px] font-bold text-green-500 uppercase tracking-tighter">Online</span>
           </div>
        </div>
      </div>
    </footer>
  );
}
