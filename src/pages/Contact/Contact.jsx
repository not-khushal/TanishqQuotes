import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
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
        <h1 className="text-5xl md:text-7xl font-serif mb-6">Get In <br/> Touch.</h1>
        <p className="text-xl text-muted-foreground font-light max-w-2xl">
          Available for freelance assignments, speaking engagements, and collaborative projects worldwide.
        </p>
      </motion.header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-24">
        <motion.div 
          className="space-y-12"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <div>
            <h2 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-4">Email</h2>
            <a href="mailto:hello@elenaroberts.com" className="text-3xl font-serif hover:text-muted-foreground transition-colors group">
              hello@elenaroberts.com
              <span className="block h-px w-0 bg-foreground group-hover:w-full transition-all duration-500 mt-1"></span>
            </a>
          </div>
          
          <div>
            <h2 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-4">Representation</h2>
            <div className="space-y-2">
              <p className="text-lg font-serif">WME Agency</p>
              <a href="mailto:agent@wmeagency.com" className="text-muted-foreground hover:text-foreground transition-colors">
                agent@wmeagency.com
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="space-y-12"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <div>
            <h2 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-4">Location</h2>
            <p className="text-2xl font-serif leading-relaxed">
              Based in Brooklyn, New York.<br/>
              Working globally.
            </p>
          </div>

          <div>
             <h2 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-4">Socials</h2>
             <ul className="space-y-4">
               <li>
                 <a href="#" className="text-xl font-serif hover:text-muted-foreground transition-colors group flex items-center w-max">
                   Instagram
                   <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                 </a>
               </li>
               <li>
                 <a href="#" className="text-xl font-serif hover:text-muted-foreground transition-colors group flex items-center w-max">
                   Twitter / X
                   <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                 </a>
               </li>
               <li>
                 <a href="#" className="text-xl font-serif hover:text-muted-foreground transition-colors group flex items-center w-max">
                   LinkedIn
                   <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                 </a>
               </li>
             </ul>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Contact;
