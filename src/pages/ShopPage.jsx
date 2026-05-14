import React, { useState, useEffect } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const filters = ['All', 'Panties', 'Bralettes', 'Male Boxers', 'Shorts', 'Nightwear', 'Waist Beads'];

// Your product data remains the same
const products = [

  // --- BRALETTES ---
  { id: 1, name: "Women White Lace Bra Set", price: 12500, badge: "Best Seller", tag: "Bralettes", image: "https://images.pexels.com/photos/9132316/pexels-photo-9132316.jpeg" },
  { id: 2, name: "Black Embroidery Bralette", price: 13000, badge: "Best Seller", tag: "Bralettes", image: "https://images.pexels.com/photos/11345542/pexels-photo-11345542.jpeg" },
  { id: 3, name: "Women Black Lace Lingerie", price: 18000, badge: "Best Seller", tag: "Bralettes", image: "https://images.pexels.com/photos/5218967/pexels-photo-5218967.jpeg" },
  { id: 4, name: "Midnight Lace Top", price: 17500, tag: "Bralettes", image: "https://images.pexels.com/photos/20284179/pexels-photo-20284179.jpeg" },
  { id: 5, name: "Women Brunette Lace Bra", price: 13500, badge: "New", tag: "Bralettes", image: "https://images.pexels.com/photos/8187584/pexels-photo-8187584.jpeg" },
  { id: 6, name: "Satin Bra & Panty", price: 15000, badge: "New", tag: "Bralettes", image: "https://images.pexels.com/photos/6995848/pexels-photo-6995848.jpeg" },
  { id: 7, name: "Women Sheer Lace Bralette", price: 11000, badge: "New", tag: "Bralettes", image: "https://images.pexels.com/photos/7065073/pexels-photo-7065073.jpeg" },
  { id: 8, name: "Women Cotton Bra Top", price: 9500, badge: "New", tag: "Bralettes", image: "https://images.pexels.com/photos/9162885/pexels-photo-9162885.jpeg" },
  { id: 9, name: "Floral Support Bra", price: 10500, tag: "Bralettes", image: "https://images.pexels.com/photos/16701899/pexels-photo-16701899.jpeg" },
  { id: 10, name: "Soft Touch Bralette", price: 8500, tag: "Bralettes", image: "https://images.pexels.com/photos/6591084/pexels-photo-6591084.jpeg" },

  // --- PANTIES ---
  { id: 11, name: "Women Black Lace Panty", price: 5500, badge: "Best Seller", tag: "Panties", image: "https://images.pexels.com/photos/15262334/pexels-photo-15262334.jpeg" },
  { id: 12, name: "Rose Lace Bikini", price: 5200, tag: "Panties", image: "https://images.pexels.com/photos/35905240/pexels-photo-35905240.jpeg" },
  { id: 13, name: "Women Fashion Panty Brief", price: 4500, badge: "Popular", tag: "Panties", image: "https://images.pexels.com/photos/5253472/pexels-photo-5253472.jpeg" },
  { id: 15, name: "Women Mirror Fit Panty", price: 4800, badge: "New", tag: "Panties", image: "https://images.pexels.com/photos/5218938/pexels-photo-5218938.jpeg" },
  { id: 16, name: "Women Everyday Brief", price: 4200, badge: "New", tag: "Panties", image: "https://images.pexels.com/photos/4495800/pexels-photo-4495800.jpeg" },
  { id: 17, name: "Seamless Comfort Brief", price: 3800, tag: "Panties", image: "https://images.pexels.com/photos/8783527/pexels-photo-8783527.jpeg" },
  { id: 18, name: "Satin Trim Thong", price: 4000, tag: "Panties", image: "https://images.pexels.com/photos/6879815/pexels-photo-6879815.jpeg" },
  { id: 19, name: "High-Waist Cotton Panty", price: 5000, tag: "Panties", image: "https://images.pexels.com/photos/12628418/pexels-photo-12628418.jpeg" },
  { id: 20, name: "Emerald Silk Brief", price: 6200, tag: "Panties", image: "https://images.pexels.com/photos/20356849/pexels-photo-20356849.jpeg" },

  // --- MALE BOXERS ---
  { id: 21, name: "Men Sport Boxer Brief", price: 8500, badge: "Popular", tag: "Male Boxers", image: "https://images.pexels.com/photos/8611260/pexels-photo-8611260.jpeg" },
  { id: 22, name: "Athletic Flex Boxer", price: 8800, tag: "Male Boxers", image: "https://images.pexels.com/photos/14762173/pexels-photo-14762173.jpeg" },
  { id: 23, name: "Men Classic Boxer Brief", price: 9000, badge: "Popular", tag: "Male Boxers", image: "https://images.pexels.com/photos/8874670/pexels-photo-8874670.jpeg" },
  { id: 24, name: "Men Premium Trunk", price: 7500, badge: "Popular", tag: "Male Boxers", image: "https://images.pexels.com/photos/20203365/pexels-photo-20203365.jpeg" },
  { id: 25, name: "Men Black Trunk Shorts", price: 8000, badge: "New", tag: "Male Boxers", image: "https://images.pexels.com/photos/21997937/pexels-photo-21997937.jpeg" },
  { id: 26, name: "Urban Stripe Trunk", price: 8200, tag: "Male Boxers", image: "https://images.pexels.com/photos/30594924/pexels-photo-30594924.jpeg" },
  { id: 27, name: "Men Studio Boxer Brief", price: 7500, badge: "New", tag: "Male Boxers", image: "https://images.pexels.com/photos/17864094/pexels-photo-17864094.jpeg" },
  { id: 28, name: "Essential Boxer 3-Pack", price: 15000, tag: "Male Boxers", image: "https://images.pexels.com/photos/17510795/pexels-photo-17510795.jpeg" },
  { id: 29, name: "Luxe Stretch Boxer", price: 9500, tag: "Male Boxers", image: "https://images.pexels.com/photos/17510796/pexels-photo-17510796.jpeg" },
  { id: 30, name: "Men Midnight Sleep Boxer", price: 8500, tag: "Male Boxers", image: "https://images.pexels.com/photos/4114938/pexels-photo-4114938.jpeg" },

  // --- WAIST BEADS ---
  { id: 31, name: "African Dark Coral Waist Beads", price: 22000, badge: "Popular", tag: "Waist Beads", image: "https://images.pexels.com/photos/6591847/pexels-photo-6591847.jpeg" },
  { id: 32, name: "Gold Accent Waist Beads", price: 14000, badge: "Popular", tag: "Waist Beads", image: "https://images.pexels.com/photos/9927985/pexels-photo-9927985.jpeg" },
  { id: 33, name: "Colorful Waist Bead Collection", price: 16500, badge: "New", tag: "Waist Beads", image: "https://images.unsplash.com/photo-1730384268166-f6cacebc9b32?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fENvbG9yZnVsJTIwV2Fpc3QlMjBCZWFkJTIwQ29sbGVjdGlvbnxlbnwwfHwwfHx8MA%3D%3D" },
  { id: 34, name: "Crystal Strand Waist Jewelry", price: 32000, badge: "Limited", tag: "Waist Beads", image: "https://images.pexels.com/photos/20438388/pexels-photo-20438388.jpeg" },
  { id: 35, name: "Traditional Turban Bead Set", price: 19000, tag: "Waist Beads", image: "https://images.pexels.com/photos/25409668/pexels-photo-25409668.jpeg" },
  { id: 36, name: "Glass Seed Bead Strand", price: 11000, tag: "Waist Beads", image: "https://images.pexels.com/photos/35592448/pexels-photo-35592448.jpeg" },
  { id: 37, name: "Royal Blue Waist Jewel", price: 15500, tag: "Waist Beads", image: "https://images.pexels.com/photos/32630329/pexels-photo-32630329.jpeg" },
  { id: 38, name: "Tribal Multi-Strand", price: 25000, tag: "Waist Beads", image: "https://images.pexels.com/photos/10284735/pexels-photo-10284735.jpeg " },
  { id: 39, name: "Obsidian Black Beads", price: 14000, tag: "Waist Beads", image: "https://images.pexels.com/photos/9772653/pexels-photo-9772653.jpeg" },
  { id: 40, name: "Glow Seed Beads", price: 12000, tag: "Waist Beads", image: "https://images.unsplash.com/photo-1646916381167-bb245430f35f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8R2xvdyUyMFNlZWQlMjBCZWFkc3xlbnwwfHwwfHx8MA%3D%3D" },

  // --- NIGHTWEAR ---
  { id: 41, name: "Women Silk Slip Dress", price: 15500, badge: "Best Seller", tag: "Nightwear", image: "https://images.pexels.com/photos/20356201/pexels-photo-20356201.jpeg" },
  { id: 42, name: "Women Satin Nightie", price: 16000, tag: "Nightwear", image: "https://plus.unsplash.com/premium_photo-1673964918251-c9857a8e34a5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8V29tZW4lMjBTYXRpbiUyME5pZ2h0aWV8ZW58MHx8MHx8fDA%3D" },
  { id: 43, name: "Women Midnight Bodysuit", price: 25000, badge: "Limited", tag: "Nightwear", image: "https://images.pexels.com/photos/7896592/pexels-photo-7896592.jpeg" },
  { id: 44, name: "Lace Trim Chemise", price: 14500, tag: "Nightwear", image: "https://images.pexels.com/photos/20337340/pexels-photo-20337340.jpeg" },
  { id: 45, name: "Velvet Sleep Robe", price: 28000, tag: "Nightwear", image: "https://images.pexels.com/photos/17727524/pexels-photo-17727524.jpeg" },
  { id: 46, name: "Sheer Night Gown", price: 22000, tag: "Nightwear", image: "https://images.pexels.com/photos/36698463/pexels-photo-36698463.jpeg" },
  { id: 47, name: "Floral Satin Slip", price: 19000, tag: "Nightwear", image: "https://images.pexels.com/photos/34967331/pexels-photo-34967331.jpeg" },
  { id: 48, name: "Pink Cloud Pajama Set", price: 13500, tag: "Nightwear", image: "https://images.pexels.com/photos/20425794/pexels-photo-20425794.jpeg" },
  { id: 49, name: "kid Pink Cloud Pajama Set", price: 4000, tag: "Nightwear", image: "https://images.pexels.com/photos/30511062/pexels-photo-30511062.jpeg" },

  // --- SHORTS ---
  { id: 50, name: "Women Midnight Short", price: 25000, badge: "Limited", tag: "Shorts", image: "https://images.pexels.com/photos/6599311/pexels-photo-6599311.jpeg" },
  { id: 51, name: "Women Active Shorts", price: 18000, tag: "Shorts", image: "https://images.pexels.com/photos/34712223/pexels-photo-34712223.jpeg" },
  { id: 52, name: "Men Midnight Short", price: 32000, badge: "Limited", tag: "Shorts", image: "https://images.pexels.com/photos/11029622/pexels-photo-11029622.png" },
  { id: 53, name: "Men Lounge Shorts", price: 15000, tag: "Shorts", image: "https://images.unsplash.com/photo-1562247879-0eac107b7e76?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fE1lbiUyMExvdW5nZSUyMFNob3J0c3xlbnwwfHwwfHx8MA%3D%3D" },
  { id: 54, name: "Satin Sleep Shorts", price: 9500, tag: "Shorts", image: "https://images.pexels.com/photos/6976819/pexels-photo-6976819.jpeg" },
  { id: 55, name: "Cotton Boxer Shorts", price: 7500, tag: "Shorts", image: "https://images.unsplash.com/photo-1615292215322-84c7b9ec441b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q290dG9uJTIwQm94ZXIlMjBTaG9ydHN8ZW58MHx8MHx8fDA%3D" },
  { id: 56, name: "Summer Breeze Shorts", price: 11000, tag: "Shorts", image: "https://images.pexels.com/photos/12757903/pexels-photo-12757903.jpeg" },
  { id: 57, name: "Beach Ready Shorts", price: 13000, tag: "Shorts", image: "https://images.pexels.com/photos/16375645/pexels-photo-16375645.jpeg" }

];

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const wished = isInWishlist(product.id);

  return (
    <div className="group cursor-pointer flex flex-col">
      <div className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl bg-[#F9E6E6]">
        {/* ADDED: loading="lazy" for better speed */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
          {product.badge ? (
            <span className="bg-[#D4AF37] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm">
              {product.badge}
            </span>
          ) : (
            <div />
          )}
          <div className="flex flex-col items-end gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(product);
              }}
              className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-sm transition-transform duration-200 hover:scale-110"
            >
              <Heart
                size={14}
                className={wished ? 'fill-[#4A040E] text-[#4A040E]' : 'text-[#4A040E]'}
              />
            </button>
          </div>
        </div>

        {/* FIXED: Mobile visible by default, Desktop visible on hover */}
        <div className="absolute bottom-0 left-0 right-0 px-3 pb-3 
                        opacity-100 translate-y-0 
                        md:opacity-0 md:translate-y-4 md:group-hover:translate-y-0 md:group-hover:opacity-100 
                        transition-all duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="w-full flex items-center justify-center gap-2 bg-[#4A040E] text-white text-xs font-semibold tracking-wide py-2.5 rounded-xl hover:bg-[#6b0515] transition-colors duration-200 shadow-lg"
          >
            <ShoppingBag size={13} />
            Add to Cart
          </button>
        </div>
      </div>
      
      <div className="mt-3 px-1">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold text-[#1a1a1a] leading-snug">{product.name}</p>
          <p className="text-sm font-bold text-[#4A040E] whitespace-nowrap">₦{product.price.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

const ShopPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, []);

  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? products
    : products.filter((p) => p.tag === activeFilter);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <section className="bg-[#4A040E] pt-32 pb-20 px-6 md:px-20">
        <div className="max-w-7xl">
          <h4 className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs font-normal mb-3">
            The Collection
          </h4>
          <h1 className="text-[#F9E6E6] font-serif font-bold text-4xl md:text-6xl leading-none mb-5">
            Shop <span className="text-[#D4AF37] italic">intimately</span>.
          </h1>
          <p className="max-w-3xl text-white/80 text-sm md:text-base font-light leading-relaxed">
            Every piece is designed in small batches with comfort, elegance and confidence in mind.
          </p>
        </div>
      </section>

      <main className="grow px-6 md:px-20 py-12">
        <div className="max-w-7xl mx-auto mb-10 flex flex-wrap justify-center gap-2 md:gap-4">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 transform active:scale-95 ${
                activeFilter === filter
                  ? 'bg-[#4A040E] text-white shadow-md ring-2 ring-[#4A040E] ring-offset-2'
                  : 'bg-[#F9E6E6] text-[#4A040E] hover:bg-[#4A040E] hover:text-white border border-transparent'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>  

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ShopPage;