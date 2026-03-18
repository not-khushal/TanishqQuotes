import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const WorkItem = ({ id, title, category, date, description, image, index }) => {
  return (
    <Link to={`/read/works/${id}`} className="block border-b border-border pb-12 mb-12 last:border-0 last:mb-0 last:pb-0">
      <motion.div 
      className="group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-5 overflow-hidden aspect-[4/3]">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover grayscale transition-transform duration-700 ease-in-out group-hover:scale-105 group-hover:grayscale-0"
          />
        </div>
        
        <div className="md:col-span-7 flex flex-col justify-center space-y-4">
          <div className="flex justify-between items-center text-sm font-semibold tracking-widest uppercase text-muted-foreground">
            <span>{category}</span>
            <span>{date}</span>
          </div>
          <h3 className="text-3xl font-serif group-hover:text-muted-foreground transition-colors">{title}</h3>
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            {description}
          </p>
          <div className="pt-4">
            <span className="inline-block border-b border-foreground pb-1 text-sm tracking-widest uppercase group-hover:text-muted-foreground group-hover:border-muted-foreground transition-colors">
              Read Piece
            </span>
          </div>
        </div>
      </div>
    </motion.div>
    </Link>
  );
};

export default WorkItem;
