import React from 'react';
import { motion } from 'framer-motion';
import ArticleItem from './ArticleItem';
import { articles } from '../../data/articles';

const Articles = () => {
  return (
    <motion.div 
      className="container mx-auto px-6 md:px-12 py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.header 
        className="mb-20 pb-12 border-b border-border"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-5xl md:text-7xl font-serif mb-6">Thoughts &<br/> Articles.</h1>
        <p className="text-xl text-muted-foreground font-light max-w-2xl">
          Published essays, interviews, and investigative reports covering media, culture, and global affairs.
        </p>
      </motion.header>

      <div className="max-w-6xl mx-auto mt-24">
        {articles.map((article, index) => (
          <ArticleItem 
            key={article.id} 
            index={index} 
            id={article.id}
            title={article.title}
            publication={article.category}
            date={article.date}
            snippet={article.subtitle}
            image={article.image}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default Articles;
