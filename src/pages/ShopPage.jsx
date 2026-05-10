import React, { useState, useEffect } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const filters = ['All', 'Panties', 'Bralettes', 'Male Boxers', 'Shorts', 'Nightwear', 'Waist Beads'];
const products = [
  {
    id: 1,
    name: "Women White Lace Bra Set",
    price: 12500,
    badge: "Best Seller",
    tag: "Bralettes",
    images: [
      "https://images.pexels.com/photos/9132317/pexels-photo-9132317.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/20203365/pexels-photo-20203365/free-photo-of-topless-model-in-underwear.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 2,
    name: "Women Black Lace Lingerie",
    price: 18000,
    badge: "Best Seller",
    tag: "Bralettes",
    images: [
      "https://images.pexels.com/photos/15978109/pexels-photo-15978109.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/6798689/pexels-photo-6798689.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 3,
    name: "Women Black Lace Panty",
    price: 5500,
    badge: "Best Seller",
    tag: "Panties",
    images: [
      "https://images.pexels.com/photos/7065391/pexels-photo-7065391.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/10603203/pexels-photo-10603203.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 4,
    name: "Women Fashion Panty Brief",
    price: 4500,
    badge: "Popular",
    tag: "Panties",
    images: [
      "https://images.pexels.com/photos/6798631/pexels-photo-6798631.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/17510796/pexels-photo-17510796/free-photo-of-young-man-in-boxer-shorts.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 5,
    name: "Men Sport Boxer Brief",
    price: 8500,
    badge: "Popular",
    tag: "Male Boxers",
    images: [
      "https://images.pexels.com/photos/11010391/pexels-photo-11010391.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/5701676/pexels-photo-5701676.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 6,
    name: "Men Classic Boxer Brief",
    price: 9000,
    badge: "Popular",
    tag: "Male Boxers",
    images: [
      "https://images.pexels.com/photos/5629208/pexels-photo-5629208.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/35592448/pexels-photo-35592448/free-photo-of-elegant-african-woman-holding-basket-and-fan.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 7,
    name: "African Dark Coral Waist Beads",
    price: 22000,
    badge: "Popular",
    tag: "Waist Beads",
    images: [
      "https://images.pexels.com/photos/11010391/pexels-photo-11010391.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/6798686/pexels-photo-6798686.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 8,
    name: "Women Silk Slip Dress",
    price: 15500,
    badge: "Best Seller",
    tag: "Nightwear",
    images: [
      "https://images.pexels.com/photos/7065090/pexels-photo-7065090.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/7065398/pexels-photo-7065398.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 9,
    name: "Men Premium Trunk",
    price: 7500,
    badge: "Popular",
    tag: "Male Boxers",
    images: [
      "https://images.pexels.com/photos/11010389/pexels-photo-11010389.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/6798689/pexels-photo-6798689.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 10,
    name: "Gold Accent Waist Beads",
    price: 14000,
    badge: "Popular",
    tag: "Waist Beads",
    images: [
      "https://images.pexels.com/photos/9927985/pexels-photo-9927985.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/16701899/pexels-photo-16701899/free-photo-of-woman-posing-in-red-bra.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 11,
    name: "Women Brunette Lace Bra",
    price: 13500,
    badge: "New",
    tag: "Bralettes",
    images: [
      "https://images.pexels.com/photos/8187584/pexels-photo-8187584.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/17510795/pexels-photo-17510795/free-photo-of-portrait-of-a-shirtless-model-wearing-black-boxer-shorts.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 12,
    name: "Women Satin Bra & Panty",
    price: 15000,
    badge: "New",
    tag: "Bralettes",
    images: [
      "https://images.pexels.com/photos/6995848/pexels-photo-6995848.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/8874678/pexels-photo-8874678.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 13,
    name: "Women Sheer Lace Bralette",
    price: 11000,
    badge: "New",
    tag: "Bralettes",
    images: [
      "https://images.pexels.com/photos/7065073/pexels-photo-7065073.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/25409668/pexels-photo-25409668/free-photo-of-portrait-of-an-african-woman-with-turban.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 14,
    name: "Women Cotton Bra Top",
    price: 9500,
    badge: "New",
    tag: "Bralettes",
    images: [
      "https://images.pexels.com/photos/5253472/pexels-photo-5253472.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/13771115/pexels-photo-13771115.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 15,
    name: "Women Silky Underwear Set",
    price: 6500,
    badge: "New",
    tag: "Panties",
    images: [
      "https://images.pexels.com/photos/13765631/pexels-photo-13765631.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/32630329/pexels-photo-32630329/free-photo-of-close-up-of-stylish-heart-belt-and-accessories.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 16,
    name: "Women Mirror Fit Panty",
    price: 4800,
    badge: "New",
    tag: "Panties",
    images: [
      "https://images.pexels.com/photos/18175449/pexels-photo-18175449.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/10603203/pexels-photo-10603203.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 17,
    name: "Women Everyday Brief",
    price: 4200,
    badge: "New",
    tag: "Panties",
    images: [
      "https://images.pexels.com/photos/8874704/pexels-photo-8874704.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/11805697/pexels-photo-11805697.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 18,
    name: "Men Black Trunk Shorts",
    price: 8000,
    badge: "New",
    tag: "Male Boxers",
    images: [
      "https://images.pexels.com/photos/12628418/pexels-photo-12628418.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/9162885/pexels-photo-9162885.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 19,
    name: "Men Studio Boxer Brief",
    price: 7500,
    badge: "New",
    tag: "Male Boxers",
    images: [
      "https://images.pexels.com/photos/6568242/pexels-photo-6568242.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/13765631/pexels-photo-13765631.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 20,
    name: "Colorful Waist Bead Collection",
    price: 16500,
    badge: "New",
    tag: "Waist Beads",
    images: [
      "https://images.pexels.com/photos/8874930/pexels-photo-8874930.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/8874704/pexels-photo-8874704.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 29,
    name: "Women Midnight Bodysuit",
    price: 25000,
    badge: "Limited",
    tag: "Nightwear",
    images: [
      "https://images.pexels.com/photos/13677915/pexels-photo-13677915.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/16131189/pexels-photo-16131189.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 30,
    name: "Crystal Strand Waist Jewelry",
    price: 32000,
    badge: "Limited",
    tag: "Waist Beads",
    images: [
      "https://images.pexels.com/photos/20203366/pexels-photo-20203366/free-photo-of-portrait-of-man-in-underwear.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/20438388/pexels-photo-20438388/free-photo-of-woman-in-african-leopard-skin-dress-and-jewelry.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 31,
    name: "Women Midnight short",
    price: 25000,
    badge: "Limited",
    tag: "Shorts",
    images: [
      "https://images.pexels.com/photos/13677915/pexels-photo-13677915.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/16131189/pexels-photo-16131189.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  },

  {
    id: 32,
    name: "Men Midnight short",
    price: 32000,
    badge: "Limited",
    tag: "Shorts",
    images: [
      "https://images.pexels.com/photos/20203366/pexels-photo-20203366/free-photo-of-portrait-of-man-in-underwear.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/20438388/pexels-photo-20438388/free-photo-of-woman-in-african-leopard-skin-dress-and-jewelry.jpeg?auto=compress&cs=tinysrgb&w=600"
    ]
  }
];

  const ProductCard = ({ product }) => {
  const [hovered, setHovered] = useState(false);

  const { addToCart } = useCart();

  const { toggleWishlist, isInWishlist } = useWishlist();

  const wished = isInWishlist(product.id);

  return (
    <div
      className="group cursor-pointer flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative w-full aspect-3/4 overflow-hidden rounded-2xl bg-[#F9E6E6]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <img
          src={product.images[1]}
          alt={`${product.name} alternate`}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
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
                className={
                  wished
                    ? 'fill-[#4A040E] text-[#4A040E]'
                    : 'text-[#4A040E]'
                }
              />
            </button>
        </div>
      </div>
        <div
          className={`absolute bottom-0 left-0 right-0 px-3 pb-3 transition-all duration-300 ${
            hovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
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
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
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