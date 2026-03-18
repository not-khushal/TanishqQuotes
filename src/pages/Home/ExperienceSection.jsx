import React from 'react';
import { motion } from 'framer-motion';

const ExperienceSection = () => {
  const experiences = [
    {
      role: "Independent Journalist & Photographer",
      company: "Freelance",
      duration: "2020 - Present",
      description: "Pitching, researching, and publishing long-form investigative pieces and photo-essays for publications like The Atlantic, New York Times, and National Geographic. Specialized in international conflict and human rights."
    },
    {
      role: "Senior Staff Writer",
      company: "The Global Chronicle",
      duration: "2015 - 2020",
      description: "Covered international politics and global affairs. Led a team of junior reporters in comprehensive coverage of the European refugee crisis, earning a National Press Award."
    },
    {
      role: "Editorial Assistant",
      company: "The Daily Spectator",
      duration: "2014 - 2015",
      description: "Assisted senior editors with fact-checking, copy-editing, and research for daily publications. Wrote weekly opinion columns on local cultural events."
    }
  ];

  return (
    <section className="py-24 border-t border-border overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <motion.div 
          className="md:col-span-4"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-4">Experience</h2>
          <h3 className="text-4xl font-serif">Professional <br/> Journey.</h3>
        </motion.div>
        
        <div className="md:col-span-8 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index} 
              className="group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
            >
              <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2">
                <h4 className="text-2xl font-serif group-hover:text-muted-foreground transition-colors">{exp.role}</h4>
                <span className="text-sm tracking-widest text-muted-foreground uppercase">{exp.duration}</span>
              </div>
              <p className="text-lg font-medium mb-2">{exp.company}</p>
              <p className="text-muted-foreground font-light leading-relaxed">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
