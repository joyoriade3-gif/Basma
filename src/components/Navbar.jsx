import React, { useState, useEffect } from 'react';
import logo from "../assets/logo.png";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext'; 

const Navbar = ({ forceScrolled = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const { cartItems } = useCart(); 
  
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isScrolled = forceScrolled || scrolled;

  const colors = {
    beforeScroll: {
      navBg: "bg-[#0b0303]/60 backdrop-blur-md", 
      text: "text-white",
      icons: "text-white",
      badge: "bg-white text-[#4A040E]", 
      logoFilter: "brightness(0) invert(1)" 
    },
    afterScroll: {
      navBg: "bg-[#E5D1D0]",
      text: "text-[#4A040E]",
      icons: "text-[#4A040E]",
      badge: "bg-[#4A040E] text-white",
      logoFilter: "invert(11%) sepia(58%) saturate(4646%) hue-rotate(338deg) brightness(50%) contrast(108%)"
    }
  };

  const active = isScrolled ? colors.afterScroll : colors.beforeScroll;
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 font-['DM_Sans',sans-serif] ${active.navBg} ${isScrolled ? 'shadow-md py-3' : 'py-5'}`}>
      <div className="flex justify-between items-center px-6 md:px-20 max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
          <img src={logo} alt="logo" style={{ filter: active.logoFilter }} className="w-10 h-10 object-contain transition-all duration-500" />
          <div className="flex flex-col justify-center">
            <h2 className={`leading-none font-bold text-[24px] md:text-[26px] transition-colors duration-300 font-['Playfair_Display',serif] ${active.text}`}>BASMA</h2>
            <span className={`font-medium text-[10px] md:text-[11px] tracking-[0.4em] uppercase transition-colors duration-300 ${active.text}`}>Intimates</span>
          </div>
        </Link>
        
        <ul className={`hidden md:flex items-center gap-10 list-none font-medium transition-colors duration-300 ${active.text}`}>
          <li><Link to="/" className="hover:opacity-70 transition-opacity">Home</Link></li>
          <li><Link to="/shop" className="hover:opacity-70 transition-opacity">Shop</Link></li>
          <li><Link to="/contact" className="hover:opacity-70 transition-opacity">Contact</Link></li>
        </ul>

        <div className="flex items-center gap-4 md:gap-6">
          <Link
            to="/cart"
            className={`relative text-xl p-2 rounded-full transition-all duration-300 ${active.icons} hover:bg-black/5`}
          >
            <ShoppingBag />
            {/* 4. Display the Badge if count > 0 */}
            {cartCount > 0 && (
              <span className={`absolute top-0 right-0 flex items-center justify-center text-[10px] font-bold w-5 h-5 rounded-full shadow-sm transition-colors duration-300 ${active.badge}`}>
                {cartCount}
              </span>
            )}
          </Link>

          <Link to="/shop" className="hidden md:flex items-center gap-2 bg-linear-to-t from-[#310209] to-[#6d0414] text-white px-8 py-2.5 rounded-full hover:scale-105 transition-all duration-300 font-medium shadow-lg border border-white/10">
            <ShoppingBag className="text-sm" />
            <span>Shop</span>
          </Link>

          <button
            className={`md:hidden text-2xl transition-colors duration-300 ${active.icons}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden absolute w-full left-0 py-8 shadow-2xl bg-[#E5D1D0] animate-in fade-in slide-in-from-top-4">
          <ul className="flex flex-col gap-6 list-none text-center font-medium mb-8 text-[#4A040E]">
            <li><Link to="/" onClick={closeMenu} className="block py-2 text-lg">Home</Link></li>
            <li><Link to="/shop" onClick={closeMenu} className="block py-2 text-lg">Shop</Link></li>
            <li><Link to="/contact" onClick={closeMenu} className="block py-2 text-lg">Contact</Link></li>
          </ul>

          <div className="px-6 flex justify-center">
            <Link
              to="/shop"
              onClick={closeMenu}
              className="w-full max-w-xs flex items-center justify-center gap-3 bg-linear-to-t from-[#310209] to-[#b50620] text-white py-4 px-6 rounded-full shadow-xl active:scale-95 transition-transform"
            >
              <ShoppingBag className="text-lg" />
              <span className="text-[16px] font-medium tracking-wide">Shop the Collection</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;