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
      className="relative z-10 w-24 h-24 bg-slate-950/90 rounded-[2rem] border border-slate-700 flex flex-col items-center justify-center shadow-2xl transition-all duration-500 overflow-hidden group cursor-pointer"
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
            <img src={image} alt="Profile" className="w-full h-full object-cover" />
            
            {/* Overlay on Hover */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center gap-2"
            >
              <Upload size={16} className="text-white" />
              <button 
                onClick={removeImage}
                className="p-1 hover:bg-red-500/20 rounded-full text-red-400 transition-colors"
              >
                <X size={14} />
              </button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div 
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center p-2"
          >
            <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 mb-1 group-hover:scale-110 transition-transform">
              <Camera size={20} />
            </div>
            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-1">Upload PFP</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Bottom Glow */}
      {!image && <div className="w-8 h-1 bg-indigo-500 rounded-full mt-1 opacity-50" />}
    </div>
  );
}
