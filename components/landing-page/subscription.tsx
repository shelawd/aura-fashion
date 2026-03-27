"use client";

import React from 'react';

export default function Subscription() {
  return (
    <section className="bg-[#f7f7f7] py-24 px-6 md:px-12 flex flex-col items-center justify-center text-center">
      <div className="max-w-2xl w-full">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl text-slate-900 mb-6">
          <span className="italic font-serif mr-2">Join the</span> 
          <span className="font-bold tracking-[0.15em] uppercase">Aura Circle</span>
        </h2>

        {/* Subheading */}
        <p className="text-xs md:text-sm text-slate-500 tracking-[0.15em] uppercase leading-relaxed max-w-xl mx-auto">
          Daftarin email kamu buat dapet inspirasi gaya, penawaran eksklusif, dan akses duluan tiap kami rilis koleksi baru. Nggak ada spam, janji.
        </p>

        {/* Form Input */}
        <form 
          className="mt-14 relative w-full max-w-lg mx-auto flex items-center border-b border-slate-400 pb-2"
          onSubmit={(e) => e.preventDefault()}
        >
          <input 
            type="email" 
            placeholder="EMAIL ADDRESS" 
            required
            className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-slate-900 placeholder-slate-400 text-xs md:text-sm tracking-widest uppercase"
          />
          <button 
            type="submit" 
            className="shrink-0 ml-4 text-xs font-bold tracking-[0.15em] text-slate-900 hover:text-slate-500 transition-colors uppercase"
          >
            Subscribe
          </button>
        </form>

      </div>
    </section>
  );
}