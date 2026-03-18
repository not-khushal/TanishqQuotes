import React from 'react';
import { motion } from 'framer-motion';

const EducationSection = () => {
  const education = [
    {
      degree: "Master of Arts in Journalism",
      school: "Columbia University Graduate School of Journalism",
      year: "2012 - 2014",
      description: "Concentration in Investigative Reporting and Documentary Storytelling."
    },
    {
      degree: "Bachelor of Arts in English Literature",
      school: "University of Oxford",
      year: "2008 - 2011",
      description: "Graduated with First-Class Honours, Editor-in-Chief of the student paper."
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
          <h2 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-4">Education</h2>
          <h3 className="text-4xl font-serif">Academic <br/> Background.</h3>
        </motion.div>
        
        <div className="md:col-span-8 space-y-12">
          {education.map((edu, index) => (
            <motion.div 
              key={index} 
              className="group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
            >
              <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2">
                <h4 className="text-2xl font-serif group-hover:text-muted-foreground transition-colors">{edu.degree}</h4>
                <span className="text-sm tracking-widest text-muted-foreground uppercase">{edu.year}</span>
              </div>
              <p className="text-lg font-medium mb-2">{edu.school}</p>
              <p className="text-muted-foreground font-light leading-relaxed">{edu.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
