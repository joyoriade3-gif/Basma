import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, ArrowLeft, ShoppingBag } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-[#F9E6E6]">
      <Navbar />

      <main className="grow flex items-center justify-center px-6 py-24">
        <div className="max-w-2xl w-full text-center">
          {/* Decorative Element */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <h1 className="text-[12rem] md:text-[16rem] font-serif font-bold text-[#4A040E] opacity-10 leading-none">
                404
              </h1>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl md:text-3xl font-serif italic text-[#D4AF37]">
                  Lost in Elegance
                </span>
              </div>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1a1a1a] mb-4">
            Oops! Page Not Found
          </h2>
          
          <p className="text-[#4A040E]/70 text-base md:text-lg mb-10 max-w-md mx-auto font-light leading-relaxed">
            It seems the piece you're looking for has moved or no longer exists. 
            Let's get you back to something beautiful.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-[#4A040E] text-[#4A040E] rounded-full font-semibold text-sm hover:bg-[#4A040E] hover:text-white transition-all duration-300"
            >
              <ArrowLeft size={18} />
              Go Back
            </button>

            <button
              onClick={() => navigate('/shop')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-[#4A040E] text-white rounded-full font-semibold text-sm hover:bg-[#6b0515] transition-all duration-300 shadow-lg shadow-[#4A040E]/20"
            >
              <ShoppingBag size={18} />
              Back to Shop
            </button>
          </div>

          {/* Quick Links / Suggestions */}
          <div className="mt-16 pt-8 border-t border-[#4A040E]/10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-6">
              Popular Categories
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {['Bralettes', 'Panties', 'Nightwear', 'Waist Beads'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => navigate(`/shop?filter=${cat}`)}
                  className="text-sm font-medium text-[#1a1a1a] hover:text-[#D4AF37] transition-colors underline underline-offset-4 decoration-[#D4AF37]/30"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ErrorPage;