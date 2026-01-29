import React, { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, PenTool, Layers, Sparkles, Map, Database, Palette, ArrowRight } from 'lucide-react';
import { artworks } from '../data/artworks';
import { collections } from '../data/collections';
import ArtworkCard from '../components/ArtworkCard';

// 1. Change the Hero Banner Image (Main top photo)
const HERO_IMAGE_URL = "/Assets/artist_photo_3.jpg";

// 2. Change Featured Paintings (The 3 photos in the grid)
const FEATURED_PAINTING_IDS = ['p14', 'p13', 'pl1']; 

/** ============================================================ */

const Home = () => {
  const navigate = useNavigate();
  const revealRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    revealRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const addToReveal = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  const featuredArt = FEATURED_PAINTING_IDS.map(id => 
    artworks.find(art => art.id === id)
  ).filter(Boolean);

  const processOne = [
    { title: "Initial Sketch", icon: <PenTool size={20} />, desc: "Capturing the royal anatomy." },
    { title: "Relief Building", icon: <Layers size={20} />, desc: "Building 5mm depth with paste." },
    { title: "Gold Finishing", icon: <Sparkles size={20} />, desc: "Applying 24k gold leaf details." }
  ];

  const processTwo = [
    { title: "Geometric Grid", icon: <Map size={20} />, desc: "Precision floral mapping." },
    { title: "Texturing", icon: <Database size={20} />, desc: "Multi-layered clay molding." },
    { title: "Final Pigment", icon: <Palette size={20} />, desc: "Hand-blended heritage colors." }
  ];

  return (
    <div className="overflow-hidden">
      {/* Refined Hero Section with Top Padding to avoid Navbar overlap */}
      <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 overflow-hidden bg-gallery-cream">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
            <img 
              src={HERO_IMAGE_URL} 
              alt="Hero Banner"
              className="w-full h-full object-cover opacity-100 md:opacity-100 scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
            />
          {/* Multi-stage Overlay for depth and readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-gallery-cream via-gallery-cream/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-gallery-cream/40 via-transparent to-transparent" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl text-center lg:text-left mx-auto lg:mx-0">
            {/* Subtitle - Pushed down to ensure it is never in the navbar line */}
            <div className="overflow-hidden mb-6">
              <span className="inline-block text-gallery-gold font-bold uppercase tracking-[0.4em] text-[10px] sm:text-xs md:text-sm animate-in slide-in-from-bottom-full duration-1000">
                Contemporary Indian Relief Artist
              </span>
            </div>

            {/* Main Heading */}
            <div className="mb-8">
              <h1 className="text-4xl sm:text-6xl lg:text-[80px] font-playfair font-bold text-gallery-maroon leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                ARTISTRY IN RELIEF <br />
                <span className="shimmer-text relative inline-block italic font-normal">
                  & TEXTURE
                  <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-gallery-gold/30"></span>
                </span> 
              </h1>
            </div>

            {/* Paragraph */}
            <div className="max-w-2xl mx-auto lg:mx-0 mb-12">
              <p className="text-base sm:text-lg md:text-xl text-gallery-dark/70 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
                Experience the beauty of relief paintings, 3D artwork, and traditional decorative plates that blend contemporary techniques with timeless Indian artistry.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center lg:justify-start animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
              <Link to="/gallery" className="group relative px-10 py-5 bg-gallery-maroon text-white font-bold uppercase tracking-[0.2em] text-xs transition-all overflow-hidden text-center">
                <span className="relative z-10 flex items-center justify-center">
                  Explore Gallery <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gallery-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </Link>
              
              <Link to="/about" className="px-10 py-5 border border-gallery-maroon/20 text-gallery-maroon font-bold uppercase tracking-[0.2em] text-xs transition-all hover:bg-gallery-maroon hover:text-white hover:border-gallery-maroon text-center">
                Meet the Artist
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center opacity-40 animate-in fade-in duration-1000 delay-[1500ms]">
          <div className="w-px h-16 bg-gradient-to-b from-gallery-maroon to-transparent" />
        </div>
      </section>

      {/* Featured Artworks Grid */}
      <section className="py-16 md:py-24 bg-gallery-cream" ref={addToReveal}>
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6 reveal" ref={addToReveal}>
            <div>
              <h2 className="text-gallery-maroon font-playfair text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Featured Works</h2>
              <div className="h-1 w-20 sm:w-24 bg-gallery-gold mt-2" />
            </div>
            <Link to="/gallery" className="flex items-center text-gallery-maroon font-bold uppercase tracking-widest text-xs sm:text-sm group">
              View All Works <ChevronRight className="ml-2 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 reveal" ref={addToReveal}>
            {featuredArt.map((artwork, idx) => (
              <div 
                key={artwork?.id} 
                className={`transition-all duration-700 ${
                  idx === 1 ? 'md:animate-float' : 
                  idx === 0 ? 'md:animate-float [animation-delay:1s]' : 
                  'md:animate-float [animation-delay:2s]'
                }`}
              >
                {artwork && (
                  <ArtworkCard 
                    artwork={artwork} 
                    onClick={() => navigate('/gallery')} 
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Process */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gallery-charcoal to-gallery-deepmaroon text-white" ref={addToReveal}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 md:mb-16 reveal" ref={addToReveal}>
            <h2 className="text-gallery-gold font-playfair text-3xl sm:text-4xl md:text-5xl font-bold mb-4 shimmer-text">The Evolution of Form</h2>
            <p className="text-white/50 uppercase tracking-widest text-[10px] sm:text-xs">Step-by-step creation of two signature works</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
            {[ 
              { title: "Painting A: The Imperial Elephant", process: processOne },
              { title: "Painting B: Sacred Lotus Mandala", process: processTwo }
            ].map((col, cIdx) => (
              <div key={cIdx} className="reveal" ref={addToReveal}>
                <div className="bg-white/5 p-6 sm:p-8 border border-gallery-gold/20 rounded-sm hover:bg-white/[0.08] transition-colors duration-500 backdrop-blur-sm">
                  <h3 className="text-xl sm:text-2xl font-playfair font-bold text-gallery-gold mb-8 flex items-center">
                    <span className="w-8 sm:w-10 h-px bg-gallery-gold mr-4"></span>
                    {col.title}
                  </h3>
                  <div className="space-y-8 sm:space-y-10 relative mb-12">
                    <div className="absolute left-[23px] top-4 bottom-4 w-px bg-white/10" />
                    {col.process.map((step, idx) => (
                      <div key={idx} className="flex gap-6 sm:gap-8 relative group">
                        <div className="flex-shrink-0 w-10 sm:w-12 h-10 sm:h-12 flex items-center justify-center bg-gallery-deepmaroon border border-gallery-gold/40 rounded-full text-gallery-gold z-10 group-hover:scale-110 group-hover:bg-gallery-gold group-hover:text-gallery-charcoal transition-all duration-300">
                          {step.icon}
                        </div>
                        <div className="group-hover:translate-x-2 transition-transform duration-300">
                          <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-gallery-gold transition-colors">Process 0{idx + 1}: {step.title}</h4>
                          <p className="text-white/40 text-xs sm:text-sm mt-1">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-white/10 pt-6 sm:pt-8">
                    <Link to="/gallery" className="inline-flex items-center text-gallery-gold font-bold uppercase tracking-widest text-[10px] sm:text-sm group">
                      View Final Art <ArrowRight size={16} className="ml-3 group-hover:translate-x-2 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Masterpiece Series */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gallery-beige to-gallery-softgold/30" ref={addToReveal}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 md:mb-16 reveal" ref={addToReveal}>
            <h2 className="text-gallery-maroon font-playfair text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Masterpiece Series</h2>
            <p className="text-gallery-dark/60 max-w-2xl mx-auto uppercase tracking-widest text-[10px] sm:text-sm">Curated collections exploring specific themes and textures</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 reveal" ref={addToReveal}>
            {collections.map((collection) => (
              <Link to="/gallery" key={collection.id} className="group relative h-[400px] sm:h-[500px] overflow-hidden rounded-sm shadow-lg">
                <img 
                  src={collection.image} 
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gallery-deepmaroon/90 via-gallery-maroon/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 sm:p-10 w-full">
                  <span className="text-gallery-gold font-bold uppercase tracking-widest text-[10px] mb-2 block">
                    {collection.count} Artworks
                  </span>
                  <h3 className="text-white font-playfair text-2xl sm:text-3xl font-bold mb-4 group-hover:text-gallery-gold transition-colors">{collection.title}</h3>
                  <p className="text-white/70 text-sm mb-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    {collection.description}
                  </p>
                  <div className="flex items-center text-white font-bold uppercase tracking-widest text-[10px]">
                    Explore Series <ChevronRight size={14} className="ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-32 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-gallery-maroon to-gallery-deepmaroon">
           <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8DI0W_Rq_Ko7N36zRmOdZNRE6SkQ0jBY8XA&s" 
            alt="CTA BG"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 text-center container mx-auto px-6 reveal" ref={addToReveal}>
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-playfair font-bold text-white mb-8 shimmer-text">Experience Art That Captivates</h2>
          <p className="text-white/70 text-base sm:text-xl mb-10 md:mb-12 max-w-2xl mx-auto">
            Available for custom commissions and gallery placements worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <Link to="/contact" className="w-full sm:w-auto px-10 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-gallery-gold to-gallery-darkgold text-gallery-charcoal font-bold uppercase tracking-widest hover:from-white hover:to-white hover:scale-105 transition-all shadow-xl text-sm">
              Contact Artist
            </Link>
            <Link to="/gallery" className="w-full sm:w-auto px-10 sm:px-12 py-4 sm:py-5 border-2 border-white text-white font-bold uppercase tracking-widest hover:bg-white hover:text-gallery-maroon hover:scale-105 transition-all text-sm">
              Browse Artworks
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
