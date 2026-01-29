import React, { useEffect, useState } from 'react';
import { Phone, Mail, Instagram, Facebook, Youtube, MessageCircle, HelpCircle, Truck, Info, Palette, ChevronRight } from 'lucide-react';

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activeFaq, setActiveFaq] = useState(0);

  const faqs = [
    { 
      q: "Do you ship internationally?", 
      a: "Yes, we ship our relief paintings and plates globally. Large pieces are securely crated in museum-grade packaging to ensure they arrive in perfect condition." 
    },
    { 
      q: "What materials are used in the relief work?", 
      a: "We use a proprietary blend of high-grade clay, marble dust, and texture pastes, mounted on reinforced wooden boards or premium canvases. Finishing is done with professional-grade acrylics and gold leafing." 
    },
    { 
      q: "How should I care for my relief artwork?", 
      a: "Relief work is durable but should be kept out of direct sunlight and high humidity. Cleaning should be done only with a soft, dry feather duster or compressed air." 
    },
    { 
      q: "Do you offer payment plans?", 
      a: "Yes, for commissioned works or large-scale gallery pieces, we offer a 50/50 payment structure or customized installments upon request." 
    }
  ];

  return (
    <div className="pt-32 pb-16 md:pb-24 bg-gallery-cream min-h-screen">
      <div className="container mx-auto px-6">
        <header className="mb-12 md:mb-16 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold text-gallery-maroon mb-6">Let's Connect</h1>
          <p className="text-gallery-dark/60 max-w-2xl mx-auto uppercase tracking-widest text-[10px] sm:text-sm">
            Inquire about available works, commissions, or just say hello
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-24">
          {/* Contact Info Card */}
          <div className="bg-white p-8 sm:p-12 rounded-sm shadow-sm order-2 lg:order-1">
            <h3 className="text-2xl font-playfair font-bold text-gallery-maroon mb-8">Contact Information</h3>
            <div className="space-y-6 sm:space-y-8">
              {[
                { href: "https://wa.me/91807621915", icon: <MessageCircle size={20} />, label: "WhatsApp", value: "918076219615" },
                { href: "tel:+918076219615", icon: <Phone size={20} />, label: "Direct Call", value: "918076219615" },
                { href: "mailto:asheemart@gmail.com", icon: <Mail size={20} />, label: "Email", value: "asheemart@gmail.com" }
              ].map((item, idx) => (
                <a key={idx} href={item.href} target={item.href.startsWith('http') ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gallery-beige flex items-center justify-center rounded-full text-gallery-maroon group-hover:bg-gradient-to-br group-hover:from-gallery-gold group-hover:to-gallery-darkgold group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <div className="ml-4 sm:ml-5">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gallery-charcoal/50">{item.label}</p>
                    <p className="text-base sm:text-lg font-bold text-gallery-charcoal">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-10 pt-10 border-t border-gallery-beige">
               <h4 className="text-gallery-charcoal uppercase tracking-widest text-[10px] font-bold mb-6">Follow the Studio</h4>
               <div className="flex flex-wrap gap-3">
                  {[Instagram, Facebook, Youtube, Mail].map((Icon, idx) => (
                    <a key={idx} href="#" className="w-10 h-10 border border-gallery-maroon rounded-full flex items-center justify-center text-gallery-maroon hover:bg-gradient-to-br hover:from-gallery-gold hover:to-gallery-darkgold hover:text-white hover:border-gallery-gold transition-all">
                      <Icon size={18} />
                    </a>
                  ))}
               </div>
            </div>
          </div>

          {/* Commission Section */}
          <div className="lg:col-span-2 bg-gradient-to-br from-gallery-maroon to-gallery-deepmaroon text-white p-8 sm:p-12 rounded-sm shadow-xl relative overflow-hidden order-1 lg:order-2">
            <div className="absolute top-0 right-0 p-8 opacity-10 hidden sm:block">
               <Palette size={200} />
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-playfair font-bold mb-6">Commission a Piece</h3>
              <p className="text-white/70 text-base sm:text-lg mb-8 md:mb-10 leading-relaxed max-w-xl">
                I work closely with private collectors, architects, and interior designers to create custom relief artworks tailored to specific spaces and spiritual themes.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mb-10 md:mb-12">
                 {[
                   { icon: <Info size={24} />, title: "Process", desc: "Initial sketch approval followed by progress updates every 2 weeks." },
                   { icon: <Truck size={24} />, title: "Timeline", desc: "Depending on complexity, pieces usually take 4–8 weeks to complete." }
                 ].map((feat, idx) => (
                   <div key={idx} className="flex items-start">
                      <div className="mr-4 text-gallery-gold">{feat.icon}</div>
                      <div>
                         <h5 className="font-bold mb-1 text-sm sm:text-base">{feat.title}</h5>
                         <p className="text-xs sm:text-sm text-white/60">{feat.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>

              <div className="bg-white/10 p-6 sm:p-8 rounded-sm backdrop-blur-sm border border-white/10">
                 <h4 className="text-lg sm:text-xl font-playfair font-bold mb-4">Start your commission</h4>
                 <p className="text-white/60 text-sm mb-6">Tell us your vision, size requirements, and preferred series.</p>
                 <a 
                  href="https://wa.me/918076219615" 
                  className="inline-block w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gallery-gold to-gallery-darkgold text-gallery-charcoal font-bold uppercase tracking-widest hover:from-white hover:to-white transition-all text-center text-xs sm:text-sm"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto px-2">
           <div className="flex flex-col sm:flex-row items-center justify-center mb-8 md:mb-12 text-center sm:text-left">
              <HelpCircle className="text-gallery-gold mb-2 sm:mb-0 sm:mr-3" />
              <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-gallery-maroon">Frequently Asked Questions</h2>
           </div>

           <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white rounded-sm border border-gallery-beige overflow-hidden shadow-sm">
                   <button 
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left"
                   >
                      <span className="font-bold text-gallery-charcoal text-sm sm:text-base pr-4">{faq.q}</span>
                      <div className={`transition-transform duration-300 ${activeFaq === idx ? 'rotate-180' : ''}`}>
                         <ChevronRight size={18} className="rotate-90 text-gallery-gold" />
                      </div>
                   </button>
                   <div className={`transition-all duration-300 overflow-hidden ${activeFaq === idx ? 'max-h-64 sm:max-h-40 border-t' : 'max-h-0'}`}>
                      <div className="p-5 sm:p-6 text-gallery-charcoal/70 text-sm sm:text-base leading-relaxed">
                         {faq.a}
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
