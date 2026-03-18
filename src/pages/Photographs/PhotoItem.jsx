import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const PhotoItem = ({ id, src, alt, caption, index }) => {
  return (
    <Link to={`/read/photographs/${id}`} className="block">
      <motion.figure 
      className="group flex flex-col"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1 }}
    >
      <div className="overflow-hidden mb-4 bg-muted">
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-auto object-cover grayscale transition-transform duration-700 ease-in-out group-hover:scale-105 group-hover:grayscale-0 cursor-pointer"
          loading="lazy"
        />
      </div>
      <figcaption className="text-sm text-muted-foreground font-light leading-relaxed border-l border-border pl-4 mt-2 group-hover:text-foreground transition-colors">
        {caption}
      </figcaption>
    </motion.figure>
    </Link>
  );
};

export default PhotoItem;
