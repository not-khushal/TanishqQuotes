import React from 'react';
import { motion } from 'framer-motion';

// Import sections
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import EducationSection from './EducationSection';
import ExperienceSection from './ExperienceSection';

const Home = () => {
  return (
    <motion.div 
      className="container mx-auto px-6 md:px-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <EducationSection />
    </motion.div>
  );
};

export default Home;
