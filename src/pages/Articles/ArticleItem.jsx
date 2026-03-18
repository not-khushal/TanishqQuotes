import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ArticleItem = ({ id, title, publication, date, snippet, image, index }) => {
  return (
    <Link to={`/read/articles/${id}`} className="block border-b border-border last:border-0">
      <motion.article 
      className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-start py-16 mb-0"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="md:col-span-8 order-2 md:order-1 flex flex-col justify-center pr-0 md:pr-12">
        <div className="text-[10px] font-semibold tracking-widest uppercase text-muted-foreground mb-4">
          <span className="text-foreground">{publication}</span>, {date}
        </div>
        <h3 className="text-3xl font-serif leading-tight mb-4 group-hover:text-muted-foreground transition-colors cursor-pointer uppercase">
          {title}
        </h3>
        <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground leading-loose whitespace-pre-line mb-6">
          {snippet}
        </div>
        <div>
          <span className="inline-block border-b border-foreground pb-1 text-sm tracking-widest uppercase cursor-pointer group-hover:text-muted-foreground group-hover:border-muted-foreground transition-colors">
            Read Full Article
          </span>
        </div>
      </div>

      <div className="md:col-span-4 order-1 md:order-2 overflow-hidden aspect-[4/3] md:aspect-square w-full">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover grayscale transition-transform duration-700 ease-in-out group-hover:scale-110 group-hover:grayscale-0 cursor-pointer"
        />
      </div>
    </motion.article>
    </Link>
  );
};

export default ArticleItem;
