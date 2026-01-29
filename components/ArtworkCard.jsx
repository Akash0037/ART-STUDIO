import React from 'react';

const ArtworkCard = ({ artwork, onClick }) => {
  return (
    <div 
      className="group cursor-pointer relative bg-white transition-all duration-700 rounded-sm shadow-sm hover:shadow-2xl overflow-hidden"
      onClick={() => onClick(artwork)}
    >
      <div className="aspect-[4/5] overflow-hidden relative bg-gallery-beige">
        {/* Slow Zoom Effect */}
        <img 
          src={artwork.image} 
          alt={artwork.title}
          className="w-full h-full object-cover transition-transform duration-[3000ms] ease-out group-hover:scale-110"
        />
        
        {/* Minimal Overlay */}
        <div className="absolute inset-0 bg-gallery-maroon/0 group-hover:bg-gallery-maroon/5 transition-colors duration-700" />
        
        <div className="absolute top-4 right-4 bg-gallery-cream/95 px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-bold text-gallery-maroon shadow-sm group-hover:bg-gradient-to-r group-hover:from-gallery-gold group-hover:to-gallery-darkgold group-hover:text-white transition-colors">
          {artwork.type}
        </div>
      </div>
      
      <div className="p-8 bg-white relative z-10 transition-colors duration-500">
        <h3 className="font-playfair text-2xl font-bold text-gallery-charcoal mb-2 group-hover:text-gallery-maroon transition-colors">
          {artwork.title}
        </h3>
        <p className="text-[10px] text-gallery-charcoal/40 uppercase tracking-[0.4em] font-bold">
          {artwork.category} Series
        </p>
        
        {/* The Gold Leaf Line - Expands from center */}
        <div className="relative h-0.5 w-full bg-gallery-beige mt-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-gallery-gold to-gallery-darkgold w-0 group-hover:w-full transition-all duration-700 ease-in-out left-1/2 -translate-x-1/2" />
        </div>
      </div>
    </div>
  );
};

export default ArtworkCard;
