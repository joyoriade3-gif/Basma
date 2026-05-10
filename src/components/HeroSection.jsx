import React, { useMemo, useEffect, useRef, useState } from 'react';
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import { FaWhatsapp, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroImage from "../assets/bg.jpg";
import logo from "../assets/logo.png"
import menboxer from "../assets/menboxer.png";

const StatItem = ({ end, suffix, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const observed = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !observed.current) {
        observed.current = true;
        let start = 0;
        const duration = 2000;
        const startTime = performance.now();
        const step = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          setCount(Math.floor(progress * end));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <h3 className="text-2xl md:text-3xl text-[#D4AF37] font-bold">{count}{suffix}</h3>
      <p className="text-[9px] md:text-[10px] tracking-[0.2em] text-gray-300 uppercase">{label}</p>
    </div>
  );
};

const HeroSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Best Sellers");
  const scrollRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const particles = useMemo(() => {
    return Array.from({ length: 15 }).map(() => ({
      size: Math.random() * 6 + 2,
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: (Math.random() * 3 + 2).toFixed(1),
      delay: (Math.random() * 5).toFixed(1),
    }));
  }, []);

  const products = [
    // ── BEST SELLERS (7) ────────────────────────────────────────────────────
    {
      id: 1,
      name: "Women White Lace Bra Set",
      category: "Best Sellers",
      price: "12,500",
      tag: "BEST SELLER",
      img: "https://images.pexels.com/photos/3828242/pexels-photo-3828242.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 2,
      name: "Women Black Lace Lingerie",
      category: "Best Sellers",
      price: "18,000",
      tag: "BEST SELLER",
      img: "https://images.pexels.com/photos/5218967/pexels-photo-5218967.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 3,
      name: "Women Black Lace Panty",
      category: "Best Sellers",
      price: "5,500",
      tag: "BEST SELLER",
      img: "https://images.pexels.com/photos/206533/pexels-photo-206533.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 4,
      name: "Women Fashion Panty Brief",
      category: "Best Sellers",
      price: "4,500",
      tag: "POPULAR",
      img: "https://images.pexels.com/photos/13388522/pexels-photo-13388522.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 5,
      name: "Men Sport Boxer Brief",
      category: "Best Sellers",
      price: "8,500",
      tag: "POPULAR",
      img: "https://images.pexels.com/photos/8874670/pexels-photo-8874670.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 6,
      name: "Men Classic Boxer Brief",
      category: "Best Sellers",
      price: "9,000",
      tag: "POPULAR",
      img: "https://images.pexels.com/photos/8874672/pexels-photo-8874672.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 7,
      name: "African Dark Coral Waist Beads",
      category: "Best Sellers",
      price: "22,000",
      tag: "POPULAR",
      img: "https://images.pexels.com/photos/34522113/pexels-photo-34522113.jpeg?auto=compress&cs=tinysrgb&w=600",
    },

    // ── NEW ARRIVALS (10) ───────────────────────────────────────────────────
    {
      id: 8,
      name: "Women Brunette Lace Bra",
      category: "New Arrivals",
      price: "13,500",
      tag: "NEW",
      img: "https://images.pexels.com/photos/14659343/pexels-photo-14659343.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 9,
      name: "Women Satin Bra & Panty",
      category: "New Arrivals",
      price: "15,000",
      tag: "NEW",
      img: "https://images.pexels.com/photos/8732111/pexels-photo-8732111.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 10,
      name: "Women Sheer Lace Bralette",
      category: "New Arrivals",
      price: "11,000",
      tag: "NEW",
      img: "https://images.pexels.com/photos/15588261/pexels-photo-15588261.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 11,
      name: "Women Cotton Bra Top",
      category: "New Arrivals",
      price: "9,500",
      tag: "NEW",
      img: "https://images.pexels.com/photos/1826018/pexels-photo-1826018.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 12,
      name: "Women Silky Underwear Set",
      category: "New Arrivals",
      price: "6,500",
      tag: "NEW",
      img: "https://images.pexels.com/photos/8783523/pexels-photo-8783523.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 13,
      name: "Women Mirror Fit Panty",
      category: "New Arrivals",
      price: "4,800",
      tag: "NEW",
      img: "https://images.pexels.com/photos/15028006/pexels-photo-15028006.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 14,
      name: "Women Everyday Brief",
      category: "New Arrivals",
      price: "4,200",
      tag: "NEW",
      img: "https://images.pexels.com/photos/7281697/pexels-photo-7281697.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 15,
      name: "Men Black Trunk Shorts",
      category: "New Arrivals",
      price: "8,000",
      tag: "NEW",
      img: "https://images.pexels.com/photos/17885546/pexels-photo-17885546.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 16,
      name: "Men Studio Boxer Brief",
      category: "New Arrivals",
      price: "7,500",
      tag: "NEW",
      img: "https://images.pexels.com/photos/17864093/pexels-photo-17864093.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 17,
      name: "Colorful Waist Bead Collection",
      category: "New Arrivals",
      price: "16,500",
      tag: "NEW",
      img: "https://images.pexels.com/photos/8628442/pexels-photo-8628442.jpeg?auto=compress&cs=tinysrgb&w=600",
    },

    // ── LIMITED EDITION (8) ─────────────────────────────────────────────────
    {
      id: 18,
      name: "Women Red Lace Luxury Bra",
      category: "Limited Edition",
      price: "19,500",
      tag: "LIMITED",
      img: "https://images.pexels.com/photos/9750391/pexels-photo-9750391.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 19,
      name: "Women Premium Dual Bralette",
      category: "Limited Edition",
      price: "22,000",
      tag: "LIMITED",
      img: "https://images.pexels.com/photos/8732124/pexels-photo-8732124.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 20,
      name: "Women Lace Lingerie Duo Set",
      category: "Limited Edition",
      price: "20,000",
      tag: "LIMITED",
      img: "https://images.pexels.com/photos/5219077/pexels-photo-5219077.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 21,
      name: "Women Bralette & Panty Bundle",
      category: "Limited Edition",
      price: "24,000",
      tag: "LIMITED",
      img: "https://images.pexels.com/photos/8732122/pexels-photo-8732122.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 22,
      name: "Women Sofa Lace Bralette Set",
      category: "Limited Edition",
      price: "16,000",
      tag: "LIMITED",
      img: "https://images.pexels.com/photos/5219028/pexels-photo-5219028.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 23,
      name: "Women Outdoor Cut Panty",
      category: "Limited Edition",
      price: "8,500",
      tag: "LIMITED",
      img: "https://images.pexels.com/photos/14178593/pexels-photo-14178593.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 24,
      name: "Men Premium Underwear Brief",
      category: "Limited Edition",
      price: "10,500",
      tag: "LIMITED",
      img: "https://images.pexels.com/photos/17864091/pexels-photo-17864091.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 25,
      name: "African Colorful Waist Bead Set",
      category: "Limited Edition",
      price: "28,000",
      tag: "LIMITED",
      img: "https://images.pexels.com/photos/2360530/pexels-photo-2360530.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ];

  const displayItems = products.filter((item) => item.category === activeFilter);

  const handleCarouselScroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const offset = direction === "left" ? -clientWidth : clientWidth;
      scrollRef.current.scrollTo({ left: scrollLeft + offset, behavior: "smooth" });
    }
  };

  const navColors = scrolled 
    ? { bg: "bg-[#E5D1D0] shadow-md py-3", text: "text-[#4A040E]", icon: "text-[#4A040E]" }
    : { bg: "bg-[#0b0303]/60 backdrop-blur-md py-5", text: "text-white", icon: "text-white" };

  return (
    <main className="bg-[#4A040E] font-['DM_Sans',sans-serif]">
      

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 overflow-hidden">
        <style>{`
          @keyframes floatDot {
            0% { transform: translateY(0px); opacity: 0.6; }
            50% { transform: translateY(-20px); opacity: 1; }
            100% { transform: translateY(0px); opacity: 0.6; }
          }
        `}</style>
        <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroImage})` }}>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-linear-to-b from-transparent to-[#4A040E]"></div>
          {particles.map((p, i) => (
            <div key={i} className="absolute rounded-full bg-[#D4AF37]" style={{ width: p.size, height: p.size, top: `${p.top}%`, left: `${p.left}%`, animation: `floatDot ${p.duration}s infinite ease-in-out ${p.delay}s` }} />
          ))}
        </div>

        <div className="relative z-10 w-full max-w-5xl">
          <div className="inline-flex items-center gap-2 px-4 py-1 mt-10 rounded-full border border-[#D4AF37]/30 bg-white/5 backdrop-blur-sm mb-8">
            <span className="text-[#D4AF37] text-[10px] md:text-xs tracking-[0.2em] uppercase font-medium">✨ New Drop · Spring Collection</span>
          </div>
          <div className="mb-6 flex flex-col gap-2 md:gap-1"> 
            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl text-white font-bold uppercase leading-none tracking-tighter">Basma</h1>
            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl text-[#D4AF37] font-bold uppercase leading-none">Intimates</h1>
          </div>
          <p className="italic text-xl md:text-2xl text-[#D4AF37] -mt-2 md:-mt-3 mb-6 font-serif">
            intimacy, redefined
          </p>
          <p className="text-gray-200 max-w-xl mx-auto mb-10 text-sm md:text-base px-4">Curated lingerie, loungewear and accessories crafted to make every moment feel like silk against the skin.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-20 justify-center items-center px-4">
            <Link
              to="/shop"
              className="flex items-center justify-center gap-3 bg-[#D4AF37] text-[#4A040E] w-full sm:w-auto px-8 py-4 rounded-full uppercase tracking-widest hover:bg-[#C19A2E] transition-all font-normal text-base whitespace-nowrap"
            >
              Shop Collection <HiOutlineArrowNarrowRight />
            </Link>

            <a
              href="https://wa.me/2348159748050"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 border border-white/40 bg-white/5 backdrop-blur-md text-white w-full sm:w-auto px-8 py-4 rounded-full tracking-widest hover:bg-white/10 transition-all font-normal text-base whitespace-nowrap"
            >
              Order Via WhatsApp
            </a>
          </div>

          <div className="hidden md:grid w-full max-w-4xl grid-cols-3 gap-8 pt-8 border-t border-white/10 mx-auto mb-10">
            <StatItem end={10} suffix="K+" label="Happy Clients" />
            <StatItem end={50} suffix="+" label="Curated Pieces" />
            <StatItem end={24} suffix="h" label="Discreet Shipping" />
          </div>
        </div>
      </section>

      <section className="bg-[#4A040E] -mt-1 overflow-hidden">
        <div className="bg-[#FFF1F1] rounded-t-2xl md:rounded-t-[60px] pt-20 pb-24 px-6 md:px-12 shadow-2xl">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div className="space-y-1">
                <p className="text-[#A87A7A] tracking-[0.3em] text-[10px] font-bold uppercase">Curated Drops</p>
                <h2 className="text-5xl md:text-7xl font-serif text-[#000000] italic">The <span className="not-italic font-black text-[#5c0505]">edit</span></h2>
              </div>
              <div className="flex flex-wrap items-center gap-4 mt-8 md:mt-0">
                <nav className="flex bg-white/50 p-1.5 rounded-full border border-[#4A040E]/5 backdrop-blur-sm">
                  {["Best Sellers", "New Arrivals", "Limited Edition"].map((cat) => (
                    <button key={cat} onClick={() => setActiveFilter(cat)} className={`px-4 py-2 rounded-full text-[10px] font-bold transition-all ${activeFilter === cat ? "bg-[#4A040E] text-white shadow-md" : "text-[#4A040E]/60"}`}>{cat}</button>
                  ))}
                </nav>
                <div className="hidden sm:flex gap-2">
                  <button onClick={() => handleCarouselScroll("left")} className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-[#4A040E] hover:text-white transition-all"><ChevronLeft size={20} /></button>
                  <button onClick={() => handleCarouselScroll("right")} className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-[#4A040E] hover:text-white transition-all"><ChevronRight size={20} /></button>
                </div>
              </div>
            </div>

            <div ref={scrollRef} className="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-9" style={{ scrollbarWidth: 'none' }}>
              <AnimatePresence mode="wait">
                {displayItems.map((item) => (
                  <motion.div 
                    key={item.id} 
                    layout 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }} 
                    className="shrink-0 w-[85%] sm:w-[48%] lg:w-[24%] snap-start group cursor-pointer"
                  >
                    <div className="relative h-100 rounded-4xl overflow-hidden bg-white border-[6px] border-white">
                      <img 
                        src={item.img} 
                        alt={item.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                      <div className="absolute top-5 left-5 bg-[#C49B4D] text-[#2A0202] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {item.tag}
                      </div>
                      <div className="absolute inset-0 bg-linear-to-t from-[#2A0202]/90 via-transparent to-transparent opacity-80" />
                      <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2 text-white">
                        <div>
                          <h3 className="text-lg font-serif leading-tight">{item.name}</h3>
                          <p className="text-[10px] opacity-70 tracking-widest uppercase mt-0.5">{item.category || "Premium"}</p>
                        </div>
                        
                        <div className="self-end bg-white text-[#4A040E] font-bold px-3 py-1.5 rounded-2xl text-[13px] shadow-lg">
                          ₦{item.price}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HeroSection;

