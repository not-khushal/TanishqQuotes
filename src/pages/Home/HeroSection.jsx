import React from 'react';
import { motion } from 'framer-motion';

// Replace with a custom photo or the placeholder
import placeholderImage from '../../assets/images/placeholder.png';

const HeroSection = () => {
  return (
    <section className="min-h-[80vh] flex flex-col md:flex-row items-center justify-center py-20 gap-12">
      <motion.div 
        className="flex-1 space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-xl md:text-2xl uppercase tracking-[0.2em] text-muted-foreground">Journalist & Writer</h2>
        <h1 className="text-6xl md:text-8xl font-serif font-bold leading-tight">
          Elena <br/> Roberts.
        </h1>
        <p className="max-w-md text-lg text-muted-foreground font-light leading-relaxed">
          Uncovering truth through compelling narratives. Documenting the human experience one story at a time.
        </p>
      </motion.div>
      
      <motion.div 
        className="flex-1 w-full max-w-lg"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="aspect-[3/4] overflow-hidden relative group">
          <img 
            src={placeholderImage} 
            alt="Elena Roberts" 
            className="w-full h-full object-cover grayscale transition-transform duration-700 ease-in-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
