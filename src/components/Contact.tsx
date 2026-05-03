import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants';
import { Mail, MessageSquare, ArrowUpRight, Send, CheckCircle2 } from 'lucide-react';
import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const path = 'messages';
    try {
      await addDoc(collection(db, path), {
        ...formData,
        createdAt: serverTimestamp(),
      });
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#09090B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-20">
        <div className="space-y-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-20 bg-indigo-600/10 rounded-3xl flex items-center justify-center mx-auto border border-indigo-500/30 shadow-indigo"
          >
            <MessageSquare className="text-indigo-500" size={32} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-[80px] lg:text-[100px] font-extrabold text-white tracking-tighter leading-[0.9]"
          >
            Let's Make Something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">Great</span> Together.
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start max-w-6xl mx-auto">
          {/* Contact Links */}
          <div className="space-y-4">
            <motion.a
              href={`mailto:${PERSONAL_INFO.email}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group p-8 bg-indigo-600 text-white rounded-[32px] flex flex-col items-start gap-4 hover:bg-indigo-500 transition-all duration-500 relative overflow-hidden shadow-indigo"
            >
              <div className="p-3 bg-white/20 rounded-xl">
                 <Mail size={24} />
              </div>
              <div className="text-left mt-4 text-balance">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-70">Direct Email</p>
                <p className="text-lg font-bold uppercase tracking-tight">{PERSONAL_INFO.email}</p>
              </div>
              <ArrowUpRight className="absolute top-8 right-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform opacity-50" />
            </motion.a>

            <motion.a
              href={PERSONAL_INFO.upwork}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group p-8 bg-slate-900 border border-slate-800 text-white rounded-[32px] flex flex-col items-start gap-4 hover:border-indigo-500/50 transition-all duration-500 relative overflow-hidden"
            >
              <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
                 <ArrowUpRight size={24} />
              </div>
              <div className="text-left mt-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Hire on Platform</p>
                <p className="text-lg font-bold uppercase tracking-tight">Upwork Profile</p>
              </div>
            </motion.a>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 border border-slate-800 rounded-[40px] p-8 md:p-12"
          >
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-6">
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 border border-green-500/20">
                  <CheckCircle2 size={40} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                  <p className="text-slate-400">Thank you for reaching out. I'll get back to you soon.</p>
                </div>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-indigo-400 font-bold uppercase text-[10px] tracking-widest hover:text-indigo-300"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-4">Full Name</label>
                    <input 
                      required
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-4">Email Address</label>
                    <input 
                      required
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-600"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-4">Your Message</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-600 resize-none"
                  />
                </div>
                {error && <p className="text-red-500 text-xs font-bold px-4">{error}</p>}
                <button 
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-indigo-500 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-indigo"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send size={18} />
                </button>
              </form>
            )}
          </motion.div>
        </div>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.4 }}
           className="flex justify-center gap-12 pt-8"
        >
          {Object.entries(PERSONAL_INFO.socials).map(([key, url]) => (
            <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-indigo-400 font-bold uppercase text-[10px] tracking-[0.3em] transition-colors">
              {key}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
