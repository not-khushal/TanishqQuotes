import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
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
          <h2 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-4">About Me</h2>
          <h3 className="text-4xl font-serif">Behind <br/> The Stories.</h3>
        </motion.div>
        
        <motion.div 
          className="md:col-span-8 flex flex-col justify-center space-y-6 text-lg font-light leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <p>
            With over a decade of experience in investigative journalism and long-form narrative reporting, 
            I have dedicated my career to shedding light on stories that matter. My work explores the intersection 
            of culture, politics, and human rights, bringing voices from the margins to the forefront.
          </p>
          <p>
            Previously a staff writer for The Global Chronicle, I now operate as an independent journalist, 
            contributing to various international publications and producing immersive photo-essays that capture 
            the raw essence of my subjects.
          </p>
          <div>
            <a href="/contact" className="inline-block mt-4 border-b border-foreground pb-1 text-sm tracking-widest uppercase hover:text-muted-foreground hover:border-muted-foreground transition-colors">
              Get in touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
