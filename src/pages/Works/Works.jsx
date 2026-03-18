import React from 'react';
import { motion } from 'framer-motion';
import WorkItem from './WorkItem';
import { works } from '../../data/works';

const Works = () => {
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
        <h1 className="text-5xl md:text-7xl font-serif mb-6">Selected <br/> Works.</h1>
        <p className="text-xl text-muted-foreground font-light max-w-2xl">
          A curated collection of my most impactful stories, spanning investigative journalism, cultural commentary, and photo-essays.
        </p>
      </motion.header>

      <div className="max-w-5xl mx-auto">
        {works.map((work, index) => (
          <WorkItem 
            key={work.id} 
            index={index} 
            id={work.id}
            title={work.title}
            category={work.category}
            date={work.date}
            description={work.subtitle}
            image={work.image}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default Works;
