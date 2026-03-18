import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Twitter, Instagram, Facebook, ArrowLeft } from 'lucide-react';
import { works } from '../../data/works';
import { articles } from '../../data/articles';
import { photographs } from '../../data/photographs';

const dataMap = {
  works,
  articles,
  photographs
};

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const PieceDetail = () => {
  const { type, id } = useParams();

  // Validate type
  if (!dataMap[type]) {
    return <Navigate to="/" replace />;
  }

  // Find the exact piece
  const piece = dataMap[type].find(item => item.id === id);

  // If piece not found, redirect to the list page of that type
  if (!piece) {
    return <Navigate to={`/${type}`} replace />;
  }

  return (
    <motion.div 
      className="container mx-auto px-6 md:px-12 lg:px-24"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
    >
      <div className="pt-12 pb-24 max-w-5xl mx-auto">
        
        {/* Back Link */}
        <div className="mb-12">
          <Link to={`/${type}`} className="inline-flex items-center text-sm font-medium tracking-wide text-gray-500 hover:text-black transition-colors uppercase">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to {type}
          </Link>
        </div>

        {/* Header Section */}
        <header className="text-center mb-16 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="uppercase tracking-[0.2em] text-xs font-semibold text-gray-400"
          >
            {piece.category}
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-7xl font-medium tracking-tight text-gray-900 leading-tight"
          >
            {piece.title}
          </motion.h1>
          {piece.subtitle && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-6 text-lg md:text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed"
            >
              {piece.subtitle}
            </motion.p>
          )}

          {/* Meta Information */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="pt-12 flex justify-center items-center space-x-12 md:space-x-24 text-center border-t border-gray-100 mt-12 overflow-x-auto"
          >
            {piece.date && (
              <div className="flex flex-col space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Date</span>
                <span className="text-sm font-medium text-gray-900">{piece.date}</span>
              </div>
            )}
            {piece.author && (
              <div className="flex flex-col space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Author</span>
                <span className="text-sm font-medium text-gray-900">{piece.author}</span>
              </div>
            )}
            {piece.readTime && (
              <div className="flex flex-col space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Read</span>
                <span className="text-sm font-medium text-gray-900">{piece.readTime}</span>
              </div>
            )}
          </motion.div>
        </header>

        {/* Feature Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mb-24 w-full h-[50vh] md:h-[70vh] rounded-3xl overflow-hidden bg-gray-100"
        >
          <img 
            src={piece.image} 
            alt={piece.title} 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative">
            
          {/* Sidebar / Socials */}
          <div className="lg:w-1/6 order-2 lg:order-1 flex justify-center lg:justify-end">
            <div className="lg:sticky lg:top-32 flex lg:flex-col space-x-6 lg:space-x-0 lg:space-y-6 text-gray-400">
              <a href="#" className="hover:text-black transition-colors p-2 hover:bg-gray-50 rounded-full">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-black transition-colors p-2 hover:bg-gray-50 rounded-full">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-black transition-colors p-2 hover:bg-gray-50 rounded-full">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Reading Content */}
          <div className="lg:w-4/6 order-1 lg:order-2">
            <div className="prose prose-lg md:prose-xl max-w-none text-gray-600 prose-headings:text-gray-900 prose-headings:font-medium prose-p:leading-relaxed">
              {piece.content && piece.content.map((block, index) => {
                if (block.type === 'heading') {
                  return (
                    <motion.h2 
                      key={index} 
                      className="text-2xl md:text-3xl mt-16 mb-6 tracking-tight"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.5 }}
                    >
                      {block.text}
                    </motion.h2>
                  );
                }
                if (block.type === 'paragraph') {
                  return (
                    <motion.p 
                      key={index} 
                      className="mb-8"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.5 }}
                    >
                      {block.text}
                    </motion.p>
                  );
                }
                if (block.type === 'image') {
                  return (
                    <motion.figure 
                      key={index} 
                      className="my-16"
                      initial={{ opacity: 0, scale: 0.98 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                    >
                      <img src={block.url} alt={block.caption || 'Article image'} className="w-full rounded-2xl bg-gray-100" />
                      {block.caption && (
                        <figcaption className="text-center text-sm text-gray-400 mt-4 italic">
                          {block.caption}
                        </figcaption>
                      )}
                    </motion.figure>
                  );
                }
                return null;
              })}
            </div>
          </div>
          
          {/* Empty spacer for layout balance */}
          <div className="hidden lg:block lg:w-1/6 order-3" />

        </div>
      </div>
    </motion.div>
  );
};

export default PieceDetail;
