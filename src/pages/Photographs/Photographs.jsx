import React from 'react';
import { motion } from 'framer-motion';
import PhotoItem from './PhotoItem';
import { photographs } from '../../data/photographs';

const Photographs = () => {
  return (
    <motion.div 
      className="container mx-auto px-6 md:px-12 py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.header 
        className="mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-5xl md:text-7xl font-serif mb-6">Photographs.</h1>
        <p className="text-xl text-muted-foreground font-light max-w-2xl">
          Captured moments that speak when words fail. A collection of visual stories from assignments across the globe.
        </p>
      </motion.header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-16 pb-20">
        {photographs.map((photo, index) => (
          <div key={photo.id}>
             <PhotoItem 
                index={index} 
                id={photo.id}
                src={photo.image}
                alt={photo.title}
                caption={photo.subtitle}
             />
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Photographs;
