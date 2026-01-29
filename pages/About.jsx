import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Palette, Compass, Wind, Users, ArrowRight, MapPin } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, []);

  const visions = [
    { 
      icon: <Palette size={32} />, 
      title: "Texture & Form", 
      desc: "Pushing the boundaries of canvas by adding literal depth and shadows through high-relief sculptural techniques." 
    },
    { 
      icon: <Compass size={32} />, 
      title: "Emotional Depth", 
      desc: "Each stroke and layer is designed to evoke a visceral connection, inviting the viewer to touch and feel the narrative." 
    },
    { 
      icon: <Wind size={32} />, 
      title: "Natural Inspiration", 
      desc: "Drawing from the intricate geometries of petals, the majesty of Indian birds, and spiritual symbolism." 
    }
  ];

  const artistImages = [
    {
      url: "/Assets/artist_photo_1.jpg",
      alt: "Ashim - Artist Portrait",
      // Mobile: Full width, Tablet/Desktop: Spans 2 cols and 2 rows
      wrapperClass: "col-span-2 sm:row-span-2 shadow-xl"
    },
    {
      url: "/Assets/artist_photo_2.jpg",
      alt: "Artist in Studio",
      // Mobile: 1 col, Tablet/Desktop: 1 col
      wrapperClass: "col-span-1 shadow-lg"
    },
    {
      url: "/Assets/artist_photo_4.jpg",
      alt: "Close up of relief work",
      // Mobile: 1 col, Tablet/Desktop: 1 col
      wrapperClass: "col-span-1 shadow-lg"
    }
  ];

  const workshops = [
    {
      city: "Mumbai",
      theme: "Mastering Relief Pastes",
      image: "https://images.unsplash.com/photo-1544531585-9847b68c8c86?auto=format&fit=crop&q=80&w=800",
      description: "Focusing on large-scale architectural motifs and relief drying techniques."
    },
    {
      city: "Delhi",
      theme: "The Gold Leaf Legacy",
      image: "https://images.unsplash.com/photo-1517457373958-b7bdd458ad20?auto=format&fit=crop&q=80&w=800",
      description: "Applying 24k gold leaf to 3D surfaces for that royal Mughal finish."
    },
    {
      city: "Bangalore",
      theme: "Contemporary Textures",
      image: "https://images.unsplash.com/photo-1513364233141-f83669537867?auto=format&fit=crop&q=80&w=800",
      description: "Experimenting with modern polymers and marble dust for abstract relief."
    },
    {
      city: "Kolkata",
      theme: "Heritage Floral Patterns",
      image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=800",
      description: "Intricate study of traditional Bengali and Mughal floral geometries."
    }
  ];

  return (
    <div className="pt-20 min-h-screen">
      {/* Intro Header */}
      <section className="relative h-[40vh] sm:h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-gallery-charcoal to-gallery-deepmaroon">
        <img 
          src="https://thumbs.dreamstime.com/b/colorful-abstract-paint-brush-strokes-textured-design-bright-colors-blue-yellow-red-artistic-artwork-pattern-background-384990588.jpg" 
          alt="Artist Background"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-10 text-center container mx-auto px-6">
          <h1 className={`text-4xl sm:text-6xl md:text-8xl font-playfair font-bold text-white transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            Ashim <span className="text-gallery-gold">ART</span>
          </h1>
          <p className="text-gallery-gold font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] mt-4 sm:mt-6 text-[10px] sm:text-sm">The Story Behind the Relief</p>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-16 md:py-24 bg-gallery-cream">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="lg:w-1/2 w-full">
               <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 h-auto sm:h-[500px] md:h-[600px]">
                  {artistImages.map((img, idx) => (
                    <div 
                      key={idx} 
                      className={`${img.wrapperClass} overflow-hidden group relative transition-all duration-700 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} rounded-sm`}
                      style={{ transitionDelay: `${idx * 150}ms` }}
                    >
                      <img 
                        src={img.url} 
                        alt={img.alt}
                        className={`w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 ${idx === 0 ? 'min-h-[300px]' : 'min-h-[150px]'}`}
                      />
                      <div className="absolute inset-0 bg-gallery-maroon/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
               </div>
            </div>
            <div className="lg:w-1/2 text-center lg:text-left">
              <h2 className="text-gallery-maroon font-playfair text-3xl sm:text-4xl font-bold mb-6 sm:mb-8">My Artistic Journey</h2>
              <div className="space-y-6 text-gallery-dark/70 text-base sm:text-lg leading-loose">
                <p>Born with a passion for architectural details and traditional Indian craftsmanship, Ashim has spent over two decades refining a unique style of "Relief Painting." His work is not merely seen but experienced.</p>
                <p className="hidden sm:block">Drawing inspiration from the sandstone carvings of ancient temples and the intricate marble inlays of the Mughal era, he sought to bring that sculptural depth to the versatility of canvas and clay.</p>
                <p>"For me, art is about the conversation between light and shadow. A flat painting remains static, but a relief work changes as the sun moves across the room. It breathes," says Ashim.</p>
              </div>
              <div className="mt-8 sm:mt-12 flex flex-wrap justify-center lg:justify-start gap-8 sm:gap-12">
                 <div className="text-center">
                    <span className="block text-2xl sm:text-3xl font-playfair font-bold text-gallery-maroon">15+</span>
                    <span className="text-[10px] uppercase tracking-widest opacity-50">Paintings Created</span>
                 </div>
                 <div className="text-center">
                    <span className="block text-2xl sm:text-3xl font-playfair font-bold text-gallery-maroon">9+</span>
                    <span className="text-[10px] uppercase tracking-widest opacity-50">Relief Plates</span>
                 </div>
                 <div className="text-center">
                    <span className="block text-2xl sm:text-3xl font-playfair font-bold text-gallery-maroon">12</span>
                    <span className="text-[10px] uppercase tracking-widest opacity-50">Solo Exhibitions</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gallery-beige to-gallery-softgold/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-gallery-maroon font-playfair text-3xl sm:text-4xl font-bold mb-4">Philosophy & Artistic Vision</h2>
            <div className="h-1 w-16 sm:w-20 bg-gallery-gold mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {visions.map((v, i) => (
              <div key={i} className="bg-white p-8 sm:p-12 rounded-sm shadow-sm hover:shadow-xl transition-all group border-b-4 border-transparent hover:border-gallery-gold">
                <div className="text-gallery-gold mb-6 sm:mb-8 group-hover:scale-110 transition-transform inline-block">
                  {v.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-playfair font-bold text-gallery-charcoal mb-4">{v.title}</h3>
                <p className="text-gallery-charcoal/60 text-sm sm:text-base leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Section */}
      <section className="py-20 md:py-32 bg-gallery-cream overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 md:mb-16">
            <Users className="text-gallery-gold mx-auto mb-6 size-10 sm:size-14" />
            <h2 className="text-gallery-maroon font-playfair text-2xl sm:text-4xl md:text-5xl font-bold mb-4">All Over India Workshop Available</h2>
            <p className="text-gallery-dark/40 uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[10px] sm:text-xs font-bold mb-8 md:mb-16 px-4">Empowering artists and enthusiasts through tactile learning</p>
          </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {workshops.map((ws, idx) => (
                <div key={idx} className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <img src={ws.image} alt={`${ws.city} Workshop`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gallery-maroon/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                       <Link to="/contact" className="px-6 py-2 bg-gradient-to-r from-gallery-gold to-gallery-darkgold text-gallery-charcoal font-bold text-[10px] uppercase tracking-widest shadow-xl">Book Spot</Link>
                    </div>
                  </div>
                  <div className="p-6 sm:p-8 border-t border-gallery-beige bg-white">
                    <div className="flex items-center text-gallery-gold mb-3 sm:mb-4">
                      <MapPin size={14} className="mr-2" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">{ws.city}</span>
                    </div>
                    <h4 className="font-playfair text-lg sm:text-xl font-bold text-gallery-maroon mb-3 sm:mb-4">{ws.theme}</h4>
                    <p className="text-gallery-dark/60 text-xs sm:text-sm leading-relaxed">{ws.description}</p>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gallery-maroon to-gallery-deepmaroon text-white">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 text-center md:text-left">
           <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-4 text-balance">Explore my full creative portfolio</h2>
              <p className="text-white/60 text-base sm:text-lg">See how the philosophy translates to masterpieces.</p>
           </div>
           <Link to="/gallery" className="w-full md:w-auto px-10 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-gallery-gold to-gallery-darkgold text-gallery-charcoal font-bold uppercase tracking-widest hover:from-white hover:to-white transition-all shadow-2xl flex items-center justify-center group text-sm">
              Explore Gallery <ArrowRight size={18} className="ml-3 group-hover:translate-x-2 transition-transform" />
           </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
