import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-20 py-10 border-t border-border bg-muted/50">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <h2 className="text-xl font-serif font-bold tracking-widest uppercase">Journalist.</h2>
          <p className="text-xs text-muted-foreground mt-2 tracking-wide">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
        
        <div className="flex space-x-6">
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">Twitter</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">LinkedIn</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
