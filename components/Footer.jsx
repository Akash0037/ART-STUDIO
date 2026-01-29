import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gallery-charcoal to-gallery-deepmaroon text-gallery-cream pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link to="/" className="text-3xl font-playfair font-bold tracking-tight mb-6 block">
              ASHIM <span className="text-gallery-gold">ART</span>
            </Link>
            <p className="text-gallery-cream/70 max-w-md mb-8 leading-relaxed">
              Experience the beauty of relief paintings, 3D artwork, and traditional decorative plates that blend contemporary techniques with timeless Indian artistry.
            </p>
            <div className="flex space-x-6">
              <a href="https://www.instagram.com/asheemart?igsh=Zmxscm5lazRudGNo" target="_blank" rel="noopener noreferrer" className="text-gallery-cream/70 hover:text-gallery-gold transition-colors" title="Instagram"><Instagram size={20} /></a>
              <a href="https://www.facebook.com/share/1GG2dc2UU9/" target="_blank" rel="noopener noreferrer" className="text-gallery-cream/70 hover:text-gallery-gold transition-colors" title="Facebook"><Facebook size={20} /></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gallery-cream/70 hover:text-gallery-gold transition-colors" title="YouTube"><Youtube size={20} /></a>
              <a href="mailto:asheemart@gmail.com" className="text-gallery-cream/70 hover:text-gallery-gold transition-colors" title="Gmail"><Mail size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-playfair text-xl font-bold mb-6 text-gallery-gold">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gallery-cream/70 hover:text-gallery-cream transition-colors">Home</Link></li>
              <li><Link to="/gallery" className="text-gallery-cream/70 hover:text-gallery-cream transition-colors">Gallery</Link></li>
              <li><Link to="/about" className="text-gallery-cream/70 hover:text-gallery-cream transition-colors">Meet the Artist</Link></li>
              <li><Link to="/contact" className="text-gallery-cream/70 hover:text-gallery-cream transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-playfair text-xl font-bold mb-6 text-gallery-gold">Connect</h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-gallery-cream/70">
                <Phone size={18} />
                <span>
                  <a href="tel:+918076219615">+91 8076219615</a>
                </span>
              </li>
              <li className="flex items-center space-x-3 text-gallery-cream/70">
                <Mail size={18} />
                <span><a href="mailto:asheemart@gmail.com">asheemart@gmail.com</a></span>
              </li> 
              <li className="text-gallery-cream/70">
                Studio located in: <br />
                Noida, Uttar Pradesh, India
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gallery-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gallery-cream/50">
          <p>© {new Date().getFullYear()} Asheem ART. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gallery-cream transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gallery-cream transition-colors">Shipping Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
