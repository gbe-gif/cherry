import React, { useState } from 'react';

export function GalleryTab() {
  const [activeChar, setActiveChar] = useState<'T' | 'H'>('T');

  const images = Array.from({ length: 18 }).map((_, i) => ({
    id: i + 1,
    url: `https://gbe88.uk/Che/${activeChar}_${i + 1}.webp`
  }));

  return (
    <div className="px-5 py-8 pb-12 max-w-5xl mx-auto animate-in fade-in duration-500">
      <header className="mb-8 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-widest text-[#E5E5E5] mb-2">수록화</h1>
        <p className="text-xs sm:text-sm tracking-[0.3em] text-gold uppercase">Gallery</p>
      </header>
      
      <div className="flex justify-center mb-10">
        <div className="flex space-x-2 sm:space-x-4 border border-gold/30 rounded-full p-1 bg-black/40">
          <button
            onClick={() => setActiveChar('T')}
            className={`px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeChar === 'T' ? 'bg-gold text-ink shadow-[0_0_15px_rgba(212,175,55,0.3)]' : 'text-[#E5E5E5]/50 hover:text-[#E5E5E5]'
            }`}
          >
            황보 태율
          </button>
          <button
            onClick={() => setActiveChar('H')}
            className={`px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeChar === 'H' ? 'bg-gray-300 text-ink shadow-[0_0_15px_rgba(209,213,219,0.3)]' : 'text-[#E5E5E5]/50 hover:text-[#E5E5E5]'
            }`}
          >
            황보 희량
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {images.map(img => (
          <div key={img.id} className="relative w-full aspect-[3/2] overflow-hidden rounded-lg border border-white/5 bg-white/5 shadow-lg group">
             <img 
               src={img.url} 
               alt={`${activeChar === 'T' ? '태율' : '희량'} 수록화 ${img.id}`} 
               loading="lazy"
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-end">
                <span className="p-4 text-white/70 text-xs sm:text-sm font-bold tracking-widest uppercase">
                  {activeChar === 'T' ? 'Taeyul' : 'Heeryang'} No.{img.id.toString().padStart(2, '0')}
                </span>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
