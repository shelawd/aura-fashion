import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const collections = [
  {
    id: 1,
    title: 'Wanita',
    subtitle: 'Tampil beda dan nyaman untuk gaya harianmu.',
    image: '/images/women.webp', 
  },
  {
    id: 2,
    title: 'Pria',
    subtitle: 'Potongan rapi yang asik buat gaya kasual.',
    image: '/images/men.webp', 
  },
  {
    id: 3,
    title: 'Aksesoris',
    subtitle: 'Pelengkap gaya yang bikin penampilan makin keren.',
    image: '/images/accessories.webp', 
  },
];

export default function Collections() {
  return (
    <section className="w-full bg-[#faf9f6] py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight italic font-serif">
            Koleksi
          </h2>
          <p className="text-slate-500 mt-2 text-sm">
              Pilihan outfit simpel yang gampang banget kamu mix and match.
            </p>
          {/* Garis di bawah judul */}
          <div className="h-1 w-16 bg-yellow-600 mt-2 rounded-full"></div>
        </div>
        
        <Link href="/collections">
        <button className="text-yellow-600 font-bold text-sm tracking-wider flex items-center gap-2 hover:text-yellow-600 transition-colors">
          Lihat Semua 
          <span className="text-lg leading-none">&rarr;</span>
        </button>
        </Link>
      </div>

      {/* Grid Koleksi */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {collections.map((item) => (
          <div 
            key={item.id} 
            className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer"
          >
            {/* Gambar Background */}
            <Image 
              src={item.image} 
              alt={item.title}
              fill
              className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 33vw"
            />

            {/* Gradient Overlay dari bawah ke atas agar teks terbaca */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>

            {/* Teks Konten (Kiri Bawah) */}
            <div className="absolute bottom-0 left-0 p-6 z-20 w-full transition-all duration-500">
              <h3 className="text-white text-2xl font-bold mb-1">{item.title}</h3>
              <p className="text-gray-300 text-sm font-light">{item.subtitle}</p>
            </div>

            {/* Overlay Hover "Explore" (Muncul saat di hover) */}
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
             <Link href="/collections">
              <span className="text-white border-2 border-white px-8 py-2 rounded-full text-sm font-semibold tracking-widest uppercase transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                Explore
              </span>
             </Link>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}