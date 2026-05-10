import React from 'react'
import image from "../assets/menboxer.png";
import image2 from "../assets/femalewear.jpg";
import image3 from "../assets/third.jpg";
import image4 from "../assets/first.jpg";
import image5 from "../assets/sec.jpg";

const FeatureGallery = () => {

  const categories = [
    {
      id: 1,
      name: "Lingerie Sets",
      img: image3,
      className: "md:col-span-1 md:row-span-2"
    },

    {
      id: 2,
      name: "Boxer Shorts",
      img: image,
      className: "md:col-span-1 md:row-span-1"
    },

    {
      id: 3,
      name: "Nightwear",
      img: image4,
      className: "md:col-span-1 md:row-span-2"
    },

    {
      id: 4,
      name: "Waist Beads",
      img: image5,
      className: "md:col-span-1 md:row-span-1"
    },

    {
      id: 5,
      name: "Lace Essentials",
      img: "https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?q=80&w=1200",
      className: "md:col-span-1 md:row-span-1"
    },

    {
      id: 6,
      name: "Lounge Shorts",
      img: image2,
      className: "md:col-span-1 md:row-span-1"
    },
  ];

  return (
    <section className='bg-[#4A040E] py-20 px-6 md:px-16'>

      {/* Header */}
      <div className='max-w-7xl mx-auto flex flex-col md:flex-row items-end justify-between gap-12 mb-16'>
        
        <div className='max-w-2xl mt-10'>
          <h4 className='text-[#D4AF37] uppercase tracking-[0.3em] text-xs md:text-sm font-bold mb-4'>
            Featured Gallery
          </h4>

          <h2 className='text-[#FFF1F1] text-4xl md:text-5xl font-bold font-serif leading-[1.1]'>
            Crafted for the bold, <span className='text-[#D4AF37] italic'>the soft</span>, the in-between.
          </h2>
        </div>

        <div className='max-w-md pb-4'>
          <p className='text-[#FFF1F1]/80 text-sm md:text-base font-light leading-relaxed tracking-wide'>
            A curated lookbook of our newest drops — captured to inspire how you wear, gift, and style intimacy.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[220px]">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={`relative overflow-hidden rounded-[28px] group ${cat.className}`}
          >
            <img
              src={cat.img}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#4A040E]/95 via-[#4A040E]/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <h3 className="text-white text-xl font-serif">
                {cat.name}  
              </h3>
              <button className="border border-white/30 text-white text-[10px] px-4 py-1 rounded-full uppercase tracking-[0.2em] hover:bg-white hover:text-[#4A040E] transition-all duration-300">
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FeatureGallery