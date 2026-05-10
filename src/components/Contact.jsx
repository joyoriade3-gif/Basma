import React from 'react';
import { FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <section className="w-full bg-[#F9F1F1] px-4 sm:px-6 md:px-10 py-16 md:py-28">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-[30px] sm:rounded-[40px] md:rounded-[60px] px-6 sm:px-10 md:px-16 py-12 sm:py-16 md:py-20 text-center bg-linear-to-br from-[#F5D6D6] via-[#EED1D1] to-[#D9B6B6] shadow-xl">
          <h4 className="text-[#4A040E] uppercase tracking-[0.3em] text-[9px] sm:text-[10px] md:text-xs font-bold mb-5 opacity-80">
            A Note From Us
          </h4>
          <h2 className="text-[#4A040E] font-serif font-bold leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-5">
            Feel confident. Feel beautiful. 
            <span className="block text-[#D4AF37] italic font-extrabold">Feel BASMA.</span>
          </h2>
          <p className="max-w-xl mx-auto text-[#4A040E]/80 text-sm sm:text-base leading-relaxed mb-10">
            Slide into something elegant. Chat with us on WhatsApp for personalised recommendations, sizing help, and discreet delivery to your door.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#4A040E] text-white px-8 lg:px-10 py-4 lg:py-3.5 rounded-full hover:bg-[#310209] transition-all duration-300 shadow-lg group">
              <Link to="/shop">
                <span className="text-sm sm:text-base font-medium tracking-wide">Shop the Collection</span>
              </Link>
              <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 lg:px-10 py-4 lg:py-3.5 rounded-full hover:bg-[#1da851] transition-all duration-300 shadow-lg">
              <FaWhatsapp className="text-lg sm:text-xl" />
                <span className="text-sm sm:text-base font-medium tracking-wide">
                    <a 
                    href="https://wa.me/2348159748050"
                    target="_blank"
                    rel="noopener noreferrer">
                        Order on WhatsApp
                    </a>
                </span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;