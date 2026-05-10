import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppFloat = () => {
  const phoneNumber = "href=2348159748050";
  const message = "Hello Basma Intimates, I'd like to inquire about...";

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 flex items-center justify-center group transition-transform duration-300 hover:-translate-y-2"
      aria-label="Chat on WhatsApp"
    >
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-20 animate-ping"></span>
      <div className="relative bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_25px_-5px_rgba(37,211,102,0.4)] group-hover:scale-105 group-active:scale-95 transition-all duration-300">
        <FaWhatsapp className="text-2xl md:text-3xl" />
      </div>
    </a>
  );
};

export default WhatsAppFloat;