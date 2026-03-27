import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden">
      {/* Full Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/hero-image.jpg" 
          alt="Woman in white shirt"
          fill
          className="object-cover object-top"
          priority
          sizes="100vw"
        />
        {/* Gradient overlay to ensure text readability */}
        <div className="absolute inset-0 bg-black/50 md:bg-gradient-to-r md:from-black/80 md:via-black/40 md:to-transparent"></div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center h-full relative z-10">
        
        {/* Content */}
        <div className="w-full md:w-1/2 pt-10 md:pt-0">
          <h1 className="text-4xl md:text-6xl font-medium tracking-tight text-white mb-6 leading-tight">
            Tampil Sesuai <br />
            <span className="text-yellow-600 italic font-serif">Karaktermu.</span>
          </h1>
          
          <p className="text-lg text-gray-200 mb-10 max-w-md leading-relaxed">
            Pakaian unisex yang nyaman, simpel, dan ramah lingkungan. Didesain khusus buat nemenin keseharianmu yang dinamis. Intip koleksi terbaru kami, Art of Simplicity.
          </p>
          
          <Link 
            href="/collections/simplicity" 
            className="inline-block bg-white text-black px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-all transform hover:scale-105"
          >
            Shop Collection
          </Link>
        </div>

      </div>
    </section>
  );
}


