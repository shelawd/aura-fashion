import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const products = [
  {
    id: 1,
    name: 'Dress',
    details: 'Unisex • Slate Gray',
    price: '$85.00',
    image: '/images/dress.webp',
  },
  {
    id: 2,
    name: 'Jacket',
    details: 'Unisex • Raw Indigo',
    price: '$120.00',
    image: '/images/jacket-1.webp',
  },
  {
    id: 3,
    name: 'Jeans Women',
    details: 'Organic Cotton • White',
    price: '$45.00',
    image: '/images/jeans-women.webp',
  },
  {
    id: 4,
    name: 'Skirt',
    details: 'Waterproof • Sand',
    price: '$210.00',
    image: '/images/skirt-2.webp',
  }
];

export default function NewArrivals() {
  return (
    <section className="w-full bg-[#faf9f6] py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight italic font-serif">
              Koleksi Terbaru
            </h2>
            <p className="text-slate-500 mt-2 text-sm">
              Pilihan gaya paling baru bulan ini, khusus buat kamu.
            </p>
            <div className="h-1 w-16 bg-yellow-600 mt-2 rounded-full"></div>
          </div>
          
          <Link href="/collections">    
            <button className="text-yellow-600 font-bold text-sm tracking-wider flex items-center gap-2 hover:text-yellow-600 transition-colors">
              Lihat Semua 
              <span className="text-lg leading-none">&rarr;</span>
            </button>
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Image Container */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#f0f0f0] mb-4">
                <Image 
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              
              {/* Product Info */}
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">{product.name}</h3>
                <p className="text-sm text-slate-500">{product.details}</p>
                <p className="text-base font-bold text-slate-900 pt-1">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
