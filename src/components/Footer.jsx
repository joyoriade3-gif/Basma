import React from 'react';
import logo from "../assets/logo.png"; 

const Footer = () => {
  return (
    <footer className="bg-[#4A040E] py-10 md:py-6 px-6 md:px-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        <div className="flex items-center gap-4 group">
          <img 
            src={logo} 
            alt="Basma Logo" 
            className="w-8 h-8 md:w-9 md:h-9 object-contain brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity" 
            style={{ filter: "brightness(0) invert(1)" }}
          />
          <div className="flex flex-col justify-center">
            <h2 className="leading-none font-bold text-[20px] md:text-[22px] transition-colors duration-300 font-['Playfair_Display',serif] text-[#FFF1F1]">
              BASMA
            </h2>
            <span className="font-medium text-[9px] md:text-[10px] tracking-[0.4em] uppercase transition-colors duration-300 text-[#FFF1F1]">
              Intimates, redefined
            </span>
          </div>
        </div>

        <div className="text-[#FFF1F1]/40 text-[10px] md:text-[11px] tracking-wider font-light">
          &copy; {new Date().getFullYear()} Basma Intimates. All rights reserved.
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;