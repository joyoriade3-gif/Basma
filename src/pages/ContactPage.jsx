import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Sparkles, Phone, MessageCircle } from 'lucide-react'; 
import { BsInstagram, BsTiktok } from 'react-icons/bs';
import Footer from '../components/Footer';

const ContactPage = () => {

  useEffect(() => {
    const savedPosition = sessionStorage.getItem('contactPageScrollPos');
    if (savedPosition) {
      window.scrollTo({
        top: parseInt(savedPosition),
        behavior: 'smooth'
      });
    }

    const saveScrollPosition = () => {
      sessionStorage.setItem('contactPageScrollPos', window.scrollY.toString());
    };

    window.addEventListener('beforeunload', saveScrollPosition);

    return () => {
      window.removeEventListener('beforeunload', saveScrollPosition);
    };
  }, []);

  const WHATSAPP_NUMBER = "2348159748050";

  const handleWhatsAppContact = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF3F3]">
      <style>
        {`
          @keyframes shake {
            0% { transform: translateX(0); }
            25% { transform: translateX(-2px) rotate(-1deg); }
            50% { transform: translateX(2px) rotate(1deg); }
            75% { transform: translateX(-2px) rotate(-1deg); }
            100% { transform: translateX(0); }
          }
          .animate-shake:hover {
            animation: shake 0.3s ease-in-out infinite;
          }
        `}
      </style>

      <Navbar forceScrolled />

      <main className="grow">
        <div className="pt-32 pb-24 bg-[#4A040E] flex flex-col items-center text-center px-6">
          <div className="inline-flex items-center gap-2.5 border border-white/30 rounded-full px-5 py-1.5 mb-6 animate-pulse">
            <Sparkles size={16} className="text-[#D4AF37]" /> 
            <span className="text-[13px] text-[#e6c8c8] tracking-[0.2em] uppercase font-serif">
              We respond within minutes
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl text-[#e6c8c8] font-serif leading-tight max-w-4xl">
            Let's talk <span className="text-[#D4AF37] italic">intimacy</span>.
          </h1>

          <p className="mt-2 text-sm md:text-[17px] text-[#e6c8c8]/90 max-w-xl leading-relaxed font-serif font-light">
            Custom requests, sizing help, gift wrapping or wholesale — we're a quick message away.
          </p>
        </div>

        <div className="max-w-6xl mx-auto py-33 px-15 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-left">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#4A040E]/60 mb-2 font-serif">Get in touch</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-6">
              Let's talk <span className="italic text-[#4A040E]">intimacy.</span>
            </h2>
            <p className="text-[#4A040E]/70 text-sm md:text-base leading-relaxed max-w-md mb-8 font-serif">
              Have a question, custom request, or want a personal style consult? We reply within an hour during business hours — discreetly and warmly.
            </p>
            <button 
              onClick={handleWhatsAppContact}
              className="bg-[#4A040E] text-white px-10 py-3.5 rounded-full text-[14px] font-sans font-medium tracking-[0.15em] hover:opacity-90 transition-all shadow-lg shadow-[#4A040E]/20 animate-shake"
            >
              Contact Us
            </button>
          </div>

          <div className="space-y-3 w-full max-w-md mx-auto px-4">
            <a 
              href="tel:07032658308"
              className="bg-white/80 backdrop-blur-sm p-4 rounded-3xl flex items-center justify-between border border-white shadow-sm transition-all hover:bg-white active:scale-[0.98] cursor-pointer group"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 bg-[#F9E6E6] rounded-full shrink-0 flex items-center justify-center text-[#4A040E]">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[10px] sm:text-[12px] text-slate-700 uppercase tracking-widest font-sans">Call Line</p>
                  <p className="text-[#4A040E] font-serif text-base sm:text-lg tracking-tight">07032658308</p>
                </div>
              </div>
              <Phone size={16} className="text-[#4A040E]/20 group-hover:text-[#4A040E]/50 transition-colors" />
            </a>

            {/* WhatsApp - Full Width */}
            <a 
              href={`https://wa.me/2348159748050`} 
              target="_blank" 
              rel="noreferrer"
              className="bg-white/80 backdrop-blur-sm p-4 rounded-3xl flex items-center justify-between border border-white shadow-sm hover:bg-white transition-all active:scale-[0.98] group"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 bg-[#E8F5E9] rounded-full shrink-0 flex items-center justify-center text-[#25D366]">
                  <MessageCircle size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="text-[10px] sm:text-[12px] text-slate-700 uppercase tracking-widest font-sans">WhatsApp Only</p>
                  <p className="text-[#4A040E] font-serif text-base sm:text-lg tracking-tight">08159748050</p>
                </div>
              </div>
              <MessageCircle size={16} className="text-[#25D366]/30 group-hover:text-[#25D366]/60 transition-colors" />
            </a>

            {/* Social Grid - Stacks on mobile, 2 columns on sm screens (640px+) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <a
                href="https://instagram.com/basmaintimates"
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-3xl flex items-center gap-3 sm:gap-4 border border-white shadow-sm transition-all hover:bg-white active:scale-[0.97]">
                  <div className="w-10 h-10 bg-linear-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] rounded-full shrink-0 flex items-center justify-center text-white shadow-sm">
                    <BsInstagram size={18} />
                  </div>
                  <div className="min-w-0"> {/* min-w-0 prevents text overflow */}
                    <p className="text-[10px] sm:text-[12px] text-slate-700 uppercase tracking-widest font-sans truncate">
                      Instagram
                    </p>
                    <p className="text-[#4A040E] font-serif text-[14px] sm:text-[16px] truncate">
                      @basmaintimates
                    </p>
                  </div>
                </div>
              </a>

              <a
                href="https://www.tiktok.com/@basmaintimates"
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-3xl flex items-center gap-3 sm:gap-4 border border-white shadow-sm transition-all hover:bg-white active:scale-[0.97]">
                  <div className="w-10 h-10 bg-black rounded-full shrink-0 flex items-center justify-center text-white shadow-sm">
                    <BsTiktok size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-[12px] text-slate-700 uppercase tracking-widest font-sans truncate">
                      TikTok
                    </p>
                    <p className="text-[#4A040E] font-serif text-[14px] sm:text-[16px] truncate">
                      @basmaintimates
                    </p>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;