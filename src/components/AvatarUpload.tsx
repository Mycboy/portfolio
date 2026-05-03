import React, { useState, useEffect, useRef } from 'react';
import { Camera, Upload, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AvatarUpload() {
  const [image, setImage] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load from local storage on mount
  useEffect(() => {
    const savedImage = localStorage.getItem('profile-avatar');
    if (savedImage) setImage(savedImage);
  }, []);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImage(result);
        localStorage.setItem('profile-avatar', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImage(null);
    localStorage.removeItem('profile-avatar');
  };

  return (
    <div 
      className="relative z-10 w-48 h-48 bg-slate-950/90 rounded-[3rem] border border-slate-700 flex flex-col items-center justify-center shadow-2xl transition-all duration-500 overflow-hidden group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => fileInputRef.current?.click()}
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={onFileChange} 
        accept="image/*" 
        className="hidden" 
      />

      <AnimatePresence mode="wait">
        {image ? (
          <motion.div 
            key="image"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            <img src={image} alt="Profile" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
            
            {/* Overlay on Hover */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center gap-4"
            >
              <Upload size={24} className="text-white" />
              <button 
                onClick={removeImage}
                className="p-2 hover:bg-red-500/20 rounded-full text-red-400 transition-colors"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div 
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center p-4"
          >
            <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 mb-2 group-hover:scale-110 transition-transform">
              <Camera size={32} />
            </div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2">Upload PFP</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Bottom Glow */}
      {!image && <div className="w-12 h-1.5 bg-indigo-500 rounded-full mt-2 opacity-50" />}
    </div>
  );
}
