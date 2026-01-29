import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Instagram, Facebook, Mail } from 'lucide-react';

const Navbar = ({ isOpen, setIsOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle Menu Closing and Scroll Locking for Mobile Menu
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  // Close mobile menu immediately on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location, setIsOpen]);

  const navLinks = [
    { name: 'HOME', path: '/', label: 'INDEX' },
    { name: 'GALLERY', path: '/gallery', label: 'ARCHIVE' },
    { name: 'BIOGRAPHY', path: '/about', label: 'STORY' },
    { name: 'CONTACT', path: '/contact', label: 'INQUIRE' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[120] transition-all duration-500 ${scrolled
            ? 'py-3 sm:py-4 bg-gallery-bg/80 backdrop-blur-md border-b border-gallery-accent shadow-sm'
            : 'py-6 sm:py-8 bg-transparent'
          }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className={`text-xl sm:text-2xl font-bold tracking-tighter transition-colors duration-500 ${isOpen ? 'text-white' : 'text-gallery-maroon'
              }`}>

            Asheem ART<span className="text-gallery-gold">.</span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className={`hidden lg:flex items-center lg:space-x-8 xl:space-x-12 transition-opacity duration-500 ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`group relative py-2 text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.3em] transition-colors duration-300 ${location.pathname === link.path ? 'text-gallery-gold' : 'text-gallery-dark/60 hover:text-gallery-maroon'
                  }`}>

                {link.name}
                <span className={`absolute bottom-0 left-0 h-[1px] bg-gallery-gold transition-all duration-500 ease-in-out ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
              </Link>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden group relative flex items-center gap-3 sm:gap-4 transition-colors duration-500 ${isOpen ? 'text-white' : 'text-gallery-maroon'
              }`}
            aria-label="Toggle Menu"
          >
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em]">
              {isOpen ? 'Close' : 'Menu'}
            </span>
            <div className="w-6 h-6 sm:w-8 sm:h-8 flex flex-col justify-center items-end gap-1 sm:gap-1.5">
              <span className={`h-0.5 bg-current transition-all duration-500 ${isOpen ? 'w-6 sm:w-8 rotate-45 translate-y-[3px] sm:translate-y-[4px]' : 'w-6 sm:w-8'}`} />
              <span className={`h-0.5 bg-current transition-all duration-500 ${isOpen ? 'opacity-0' : 'w-4 sm:w-5'}`} />
              <span className={`h-0.5 bg-current transition-all duration-500 ${isOpen ? 'w-6 sm:w-8 -rotate-45 -translate-y-[3px] sm:-translate-y-[4px]' : 'w-3'}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Full Screen Menu Overlay */}
      <div className="menu-overlay">
        <div className="relative h-full container mx-auto px-6 flex flex-col justify-center items-center lg:items-start">
          <div className="flex flex-col space-y-4 md:space-y-6 max-w-4xl relative w-full text-center lg:text-left">
            {navLinks.map((link, i) => (
              <Link
                key={link.path}
                to={link.path}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`group relative flex items-center justify-center lg:justify-start gap-4 sm:gap-6 transition-all duration-1000 transform ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}
                style={{ transitionDelay: `${i * 100 + 300}ms` }}
              >
                <span className="text-gallery-gold font-bold text-[10px] sm:text-xs hidden md:block mt-2">0{i + 1}</span>
                <h2 className="text-3xl sm:text-4xl md:text-6xl font-playfair font-bold text-white transition-all duration-300 group-hover:text-gallery-gold group-hover:pl-0 lg:group-hover:pl-4">
                  {link.name}
                </h2>
                <div className={`absolute -top-1/4 left-0 right-0 lg:right-auto pointer-events-none transition-all duration-700 font-playfair font-bold italic opacity-0 text-white/[0.03] text-[10vw] sm:text-[7vw] ${hoveredIdx === i ? 'opacity-100 -translate-y-2' : ''}`}>
                  {link.label}
                </div>
              </Link>
            ))}
          </div>

          <div className={`absolute bottom-8 sm:bottom-12 left-0 right-0 lg:right-12 px-6 text-center lg:text-right transition-all duration-1000 transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} delay-700`}>
            <div className="flex gap-6 sm:gap-8 justify-center lg:justify-end text-white/40 mb-6 sm:mb-8">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/asheemart?igsh=Zmxscm5lazRudGNo"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gallery-gold transition-all hover:-translate-y-1"
                aria-label="Visit our Instagram"
              >
                <Instagram className="size-5 sm:size-6" />
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/share/1GG2dc2UU9/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gallery-gold transition-all hover:-translate-y-1"
                aria-label="Visit our Facebook"
              >
                <Facebook className="size-5 sm:size-6" />
              </a>

              {/* Email */}
              <a
                href="mailto:asheemart@gmail.com"
                className="hover:text-gallery-gold transition-all hover:-translate-y-1"
                aria-label="Send us an email"
              >
                <Mail className="size-5 sm:size-6" />
              </a>
            </div>

            <p className="text-white/20 text-[8px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em] font-bold">
              ESTABLISHED 2007 , Noida
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
