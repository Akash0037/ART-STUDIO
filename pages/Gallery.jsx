import React, { useState, useEffect } from 'react';
import { artworks } from '../data/artworks';
import ArtworkCard from '../components/ArtworkCard';
import LightboxModal from '../components/LightboxModal';
import { LayoutGrid, ImageIcon, Disc, CheckCircle2, ArrowDown } from 'lucide-react';

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filteredArtworks = filter === 'All'
    ? artworks
    : artworks.filter(a => a.type === filter);

  const openLightbox = (artwork) => {
    const idx = filteredArtworks.findIndex(a => a.id === artwork.id);
    setSelectedIdx(idx);
  };

  const nextArtwork = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx + 1) % filteredArtworks.length);
  };

  const prevArtwork = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx - 1 + filteredArtworks.length) % filteredArtworks.length);
  };

  const peacockInBloomSteps = [
    {
      title: "Color Foundation",
      subtitle: "Color Application",
      desc: "Establishing the core palette using traditional pigments.",
      image: "/Assets/painting-1_process_1.jpg"
    },
    {
      title: "Full Coloring",
      subtitle: "Full Coloring",
      desc: "Layering brushwork to create transition and depth.",
      image: "/Assets/painting-1_process_2.jpg"
    },
    {
      title: "Final Completion",
      subtitle: "Final Completion",
      desc: "Adding finishing touches with delicate 3D textures.",
      image: "/Assets/painting-1_process_3.jpg"
    }
  ];

  const peacockFantasySteps = [
    {
      title: "3D Structure Creation",
      subtitle: "3D Structure Building",
      desc: "Sculpting the base using proprietary relief paste.",
      image: "/Assets/painting1.jpg"
    },
    {
      title: "Detail Enhancement",
      subtitle: "Detail Work",
      desc: "Carving intricate patterns into the drying relief.",
      image: "/Assets/painting2.jpg"
    },
    {
      title: "Final Artwork",
      subtitle: "Final Artwork",
      desc: "Gilding the peaks to catch the moving light.",
      image: "/Assets/painting3.jpg"
    }
  ];

  return (
    <div className="pt-32 pb-20 md:pb-24 min-h-screen bg-gallery-cream">
      <div className="container mx-auto px-6">
        <header className={`mb-12 md:mb-16 text-center transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold text-gallery-maroon mb-6">Gallery Archive</h1>
          <p className="text-gallery-dark/60 max-w-2xl mx-auto uppercase tracking-widest text-[10px] sm:text-sm mb-8 md:mb-12">
            Experience the artistry of relief and texture through our curated collection
          </p>
        </header>

        {/* Vertical Creative Process Section */}
        <section className="mb-24 md:mb-32">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-gallery-maroon mb-4">Creative Process</h2>
            <p className="text-gallery-dark/60 uppercase tracking-widest text-[10px] sm:text-sm">A vertical journey from concept to masterpiece</p>
            <div className="h-1 w-20 sm:w-24 bg-gallery-gold mx-auto mt-6" />
          </div>

          <div className="space-y-24 md:space-y-32">
            {[
              { title: "Peacock in Bloom", steps: peacockInBloomSteps, variant: 'light' },
              { title: "3D Peacock Fantasy", steps: peacockFantasySteps, variant: 'dark' }
            ].map((col, cIdx) => (
              <div key={cIdx} className="max-w-5xl mx-auto">
                <div className="text-center mb-12 md:mb-16">
                  <h3 className="text-2xl sm:text-3xl font-playfair font-bold text-gallery-maroon mb-2">{col.title}</h3>
                  <p className="text-gallery-gold font-bold uppercase tracking-widest text-[10px]">Creation Journey</p>
                </div>

                <div className="relative space-y-16 md:space-y-24">
                  {/* Central Line - Only visible on Tablet/Desktop */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gallery-maroon/10 -translate-x-1/2 hidden md:block" />

                  {col.steps.map((step, idx) => (
                    <div key={idx} className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 relative ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                      <div className="w-full md:w-1/2 flex justify-center">
                        <div className="w-56 sm:w-64 md:w-80 aspect-[3/4] md:aspect-[9/16] overflow-hidden rounded-sm shadow-xl sm:shadow-2xl relative group">
                          <img
                            src={step.image}
                            alt={step.title}
                            className={`w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 ${col.variant === 'dark' ? 'grayscale group-hover:grayscale-0' : ''}`}
                          />
                          <div className={`absolute inset-0 transition-colors duration-500 ${col.variant === 'light' ? 'group-hover:bg-transparent' : ''}`} />
                          <div className={`absolute top-4 sm:top-6 left-4 sm:left-6 w-10 sm:w-12 h-10 sm:h-12 flex items-center justify-center font-bold rounded-full text-lg sm:text-xl shadow-xl z-20 ${col.variant === 'light' ? 'bg-gallery-maroon text-white' : 'bg-gradient-to-br from-gallery-gold to-gallery-darkgold text-gallery-charcoal'}`}>
                            {idx + 1}
                          </div>
                        </div>
                      </div>

                      <div className="w-full md:w-1/2 text-center md:text-left">
                        <div className={`p-6 sm:p-8 rounded-sm shadow-sm border ${idx % 2 !== 0 ? 'md:text-right' : ''} ${col.variant === 'light' ? 'bg-white border-gallery-beige' : 'bg-gradient-to-br from-gallery-charcoal to-gallery-deepmaroon text-white shadow-2xl border-transparent'}`}>
                          <div className={`inline-flex items-center mb-4 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''} ${col.variant === 'light' ? 'text-gallery-gold' : 'text-gallery-gold'}`}>
                            <CheckCircle2 size={20} className={`sm:size-6 ${idx % 2 !== 0 ? 'md:ml-3' : 'mr-3'}`} />
                            <span className={`text-[10px] uppercase tracking-[0.2em] font-bold ${col.variant === 'light' ? 'text-gallery-dark/40' : 'text-white/40'}`}>{step.subtitle}</span>
                          </div>
                          <h4 className={`text-xl sm:text-2xl font-playfair font-bold mb-4 ${col.variant === 'light' ? 'text-gallery-maroon' : 'text-gallery-gold'}`}>{step.title}</h4>
                          <p className={`text-sm sm:text-base leading-relaxed italic ${col.variant === 'light' ? 'text-gallery-dark/70' : 'text-white/70'}`}>
                            {step.desc}
                          </p>
                          {idx < col.steps.length - 1 && (
                            <div className="mt-6 sm:mt-8 flex justify-center md:justify-start">
                              <ArrowDown className="text-gallery-gold animate-bounce" size={18} />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <h2 className="text-3xl font-playfair font-bold text-gallery-maroon">Artworks Portfolio</h2>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              {['All', 'Painting', 'Plate'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`flex items-center space-x-2 px-6 sm:px-8 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${filter === type ? 'bg-gradient-to-r from-gallery-gold to-gallery-darkgold text-gallery-charcoal shadow-lg' : 'bg-white text-gallery-charcoal border border-gallery-beige hover:border-gallery-gold'}`}
                >
                  {type === 'All' && <LayoutGrid size={12} />}
                  {type === 'Painting' && <ImageIcon size={12} />}
                  {type === 'Plate' && <Disc size={12} />}
                  <span>{type === 'All' ? 'All' : type === 'Painting' ? 'Paintings' : 'Plates'}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
            {filteredArtworks.map((artwork, idx) => (
              <div key={artwork.id} className={`transition-all duration-700 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
                <ArtworkCard artwork={artwork} onClick={openLightbox} />
              </div>
            ))}
          </div>
        </section>
      </div>

      <LightboxModal
        artwork={selectedIdx !== null ? filteredArtworks[selectedIdx] : null}
        onClose={() => setSelectedIdx(null)}
        onPrev={prevArtwork}
        onNext={nextArtwork}
      />
    </div>
  );
};

export default Gallery;
