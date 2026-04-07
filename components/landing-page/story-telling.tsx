import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function StoryTelling() {
  return (
    <section className="w-full bg-[#111111] py-24 flex items-center justify-center relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
          
          {/* Left Column - Image with Decor */}
          <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-start">
            <div className="relative">
              {/* The offset square decor */}
              <div className="absolute -bottom-8 -right-8 w-64 h-64 border border-[#444444] z-0 hidden md:block"></div>
              
              <div className="relative z-10 w-[300px] md:w-[400px] lg:w-[450px] aspect-[4/5] bg-[#222]">
                <Image
                  src="/images/story-telling.webp"
                  alt="Story telling model"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-white mb-8 leading-tight tracking-wide">
              Cerita di Balik <br />
               Koleksi
            </h2>
            
            <div className="space-y-6 text-[#999999] text-base md:text-lg leading-relaxed max-w-xl">
              <p>
                Koleksi musim ini adalah tentang keseimbangan. Kami menggabungkan potongan jahitan yang tegas dengan bahan yang jatuh dan nyaman di badan. Hasilnya? Pakaian yang bikin kamu tetap merasa rileks di tengah hari yang sibuk.
              </p>
              
              <p>
                Mengambil inspirasi dari gaya hidup modern yang serba cepat, rilisan ini fokus pada pakaian-pakaian esensial. Nggak maksa, nggak ribet, tapi tetap bikin kamu kelihatan berkelas.
              </p>
            </div>
            
            <div className="mt-12">
              <Link 
                href="/feature" 
                className="inline-block text-sm uppercase tracking-[0.2em] text-[#eeeeee] border-b border-[#444444] pb-2 hover:border-white transition-colors"
              >
                Baca Cerita Lengkapnya
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
