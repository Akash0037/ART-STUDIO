import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const LightboxModal = ({ artwork, onClose, onPrev, onNext }) => {
  const [isFullScreen, setIsFullScreen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isFullScreen) {
          setIsFullScreen(false);
        } else {
          onClose();
        }
      }
      if (!isFullScreen) {
        if (e.key === 'ArrowLeft' && onPrev) onPrev();
        if (e.key === 'ArrowRight' && onNext) onNext();
      }
    };
    if (artwork) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [artwork, onClose, onPrev, onNext, isFullScreen]);

  // Reset full screen when artwork changes
  useEffect(() => {
    setIsFullScreen(false);
  }, [artwork?.id]);

  if (!artwork) return null;

  // Full Screen Mode View
  if (isFullScreen) {
    return (
      <div className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-black transition-all duration-500 animate-in fade-in">
        <div className="relative w-full h-full flex flex-col items-center justify-center p-4 sm:p-8">
          
          {/* Navigation Arrows in Full Screen */}
          {onPrev && (
            <button 
              onClick={(e) => { e.stopPropagation(); onPrev(); }}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 p-3 sm:p-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all backdrop-blur-sm"
            >
              <ChevronLeft size={28} strokeWidth={2} />
            </button>
          )}
          {onNext && (
            <button 
              onClick={(e) => { e.stopPropagation(); onNext(); }}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 p-3 sm:p-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all backdrop-blur-sm"
            >
              <ChevronRight size={28} strokeWidth={2} />
            </button>
          )}

          {/* Main Image in Full Screen */}
          <div className="relative flex-grow flex items-center justify-center w-full max-h-[85vh]">
            <img 
              src={artwork.image} 
              alt={artwork.title}
              style={{ maxHeight: '80vh', maxWidth: '95vw', width: 'auto', height: 'auto' }}
              className="object-contain shadow-2xl animate-in zoom-in-95 duration-500 block"
              onError={(e) => {
                console.error('Image failed to load:', artwork.image);
                e.target.src = 'https://via.placeholder.com/400x500?text=Image+Not+Found';
              }}
            />
          </div>

          {/* Close Button below the painting in Full Screen Mode */}
          <div className="mt-8 mb-4">
            <button 
              onClick={() => setIsFullScreen(false)}
              className="group flex flex-col items-center gap-2 text-white/60 hover:text-white transition-all"
            >
              <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                <X size={28} />
              </div>
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Close Full Screen</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Standard Lightbox View
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-0 sm:p-4 md:p-8">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gallery-charcoal/95 backdrop-blur-sm transition-opacity duration-500"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white w-full h-full sm:h-auto sm:max-h-[95vh] lg:max-h-[90vh] max-w-6xl sm:rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        
        {/* Navigation Arrows - Desktop Only */}
        {onPrev && (
          <button 
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-[-80px] top-1/2 -translate-y-1/2 z-50 p-2 text-white/40 hover:text-white hidden xl:block transition-all"
          >
            <ChevronLeft size={64} strokeWidth={1} />
          </button>
        )}
        {onNext && (
          <button 
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-[-80px] top-1/2 -translate-y-1/2 z-50 p-2 text-white/40 hover:text-white hidden xl:block transition-all"
          >
            <ChevronRight size={64} strokeWidth={1} />
          </button>
        )}

        {/* Mobile/Tablet Navigation Arrows */}
        {onPrev && (
          <button 
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="xl:hidden absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-50 p-2 sm:p-3 bg-black/30 hover:bg-black/50 text-white rounded-full transition-all backdrop-blur-sm"
          >
            <ChevronLeft size={24} strokeWidth={2} />
          </button>
        )}
        {onNext && (
          <button 
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="xl:hidden absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-50 p-2 sm:p-3 bg-black/30 hover:bg-black/50 text-white rounded-full transition-all backdrop-blur-sm"
          >
            <ChevronRight size={24} strokeWidth={2} />
          </button>
        )}

        {/* Standard Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 z-[250] w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-gallery-gold to-gallery-darkgold text-gallery-charcoal rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all duration-300"
          aria-label="Close"
        >
          <X size={20} className="sm:size-6" strokeWidth={3} />
        </button>

        {/* Scrollable Area for Mobile Stacking */}
        <div className="flex flex-col md:flex-row w-full h-full overflow-y-auto md:overflow-hidden">
          
          {/* Left Side: Visual Area */}
          <div className="w-full md:w-1/2 bg-gallery-beige p-6 sm:p-10 md:p-12 lg:p-16 flex flex-col items-center justify-center min-h-[420px] md:min-h-0 flex-shrink-0">
            {/* Framed Image Container */}
            <div className="relative bg-white p-2.5 sm:p-4 shadow-2xl rounded-[4px] border border-gallery-gold/10 w-full max-w-[85%] sm:max-w-[75%] md:max-w-full flex flex-col items-center">
               <img 
                 src={artwork.image} 
                 alt={artwork.title}
                 style={{ maxHeight: '60vh', width: 'auto', height: 'auto' }}
                 className="object-contain rounded-[2px] block"
                 onError={(e) => {
                   console.error('Image failed to load:', artwork.image);
                   e.target.src = 'https://via.placeholder.com/400x500?text=Image+Not+Found';
                 }}
               />
               {/* Internal frame accent */}
               <div className="absolute inset-4 sm:inset-6 border border-gallery-gold/5 pointer-events-none" />
            </div>

            {/* View Full Screen Button - Positioned Below the Painting */}
            <button 
              onClick={() => setIsFullScreen(true)}
              className="mt-6 flex items-center gap-2 px-6 py-2.5 bg-white border border-gallery-gold/30 rounded-full text-[10px] font-bold uppercase tracking-widest text-gallery-charcoal hover:bg-gradient-to-r hover:from-gallery-gold hover:to-gallery-darkgold hover:text-white hover:border-gallery-gold hover:scale-105 transition-all duration-300 shadow-sm z-30"
            >
              <Maximize2 size={14} />
              View Full Screen
            </button>

            {/* Metadata Pills */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-6">
              <div className="bg-gallery-softgold/50 px-4 py-1.5 sm:px-6 sm:py-2 rounded-full text-[9px] sm:text-[10px] font-bold text-gallery-charcoal/60 uppercase tracking-widest shadow-sm">
                {artwork.dimensions || 'Custom Size'}
              </div>
              <div className="bg-gallery-softgold/50 px-4 py-1.5 sm:px-6 sm:py-2 rounded-full text-[9px] sm:text-[10px] font-bold text-gallery-charcoal/60 uppercase tracking-widest shadow-sm">
                {artwork.type}
              </div>
            </div>
          </div>

          {/* Right Side: Content Area */}
          <div className="w-full md:w-1/2 p-6 sm:p-10 md:p-14 lg:p-16 flex flex-col justify-center bg-white md:overflow-y-auto">
            <div className="mb-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-gallery-charcoal leading-tight pr-10 md:pr-0">
                {artwork.title}
              </h2>
            </div>
            
            <div className="mb-6 sm:mb-8">
              <p className="text-gallery-gold font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs">
                {artwork.category} Series
              </p>
            </div>

            <div className="w-full h-px bg-gallery-beige mb-8 sm:mb-10" />

            <div className="mb-10 sm:mb-12">
              <h4 className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-gallery-charcoal/40 mb-3 sm:mb-4">Catalogue Description</h4>
              <p className="text-gallery-charcoal/60 text-sm sm:text-base leading-relaxed">
                {artwork.description}
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              <div>
                <h4 className="text-[9px] sm:text-[10px] uppercase font-bold tracking-widest text-gallery-charcoal/40 mb-2">Release</h4>
                <p className="text-xs sm:text-sm font-bold text-gallery-charcoal">{artwork.year || '2024'}</p>
              </div>
              <div>
                <h4 className="text-[9px] sm:text-[10px] uppercase font-bold tracking-widest text-gallery-charcoal/40 mb-2">Technique</h4>
                <p className="text-xs sm:text-sm font-bold text-gallery-charcoal">3D Relief</p>
              </div>
              <div className="col-span-2 lg:col-span-1">
                <h4 className="text-[9px] sm:text-[10px] uppercase font-bold tracking-widest text-gallery-charcoal/40 mb-2">Status</h4>
                <div className="inline-flex items-center px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-green-600/20 bg-green-50 text-green-700 text-[9px] sm:text-[11px] font-bold">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 animate-pulse" />
                  Available
                </div>
              </div>
            </div>

            {/* Mobile Actions Spacing */}
            <div className="mt-12 md:hidden">
              <button 
                onClick={onClose}
                className="w-full py-4 border border-gallery-beige text-gallery-charcoal/40 font-bold uppercase tracking-widest text-[10px]"
              >
                Close Gallery View
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LightboxModal;
