import React from 'react';
import { 
  Infinity, 
  Globe, 
  Aperture, 
  PlaySquare, 
  Banknote, 
  CreditCard, 
  Package 
} from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Bagian Atas: Grid Konten */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 lg:gap-8 mb-16">
          
          <div className="md:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-6">
              <Image src="/icon/Logo-2.png" alt="Logo" width={150} height={150} />
            </div>
            <p className="text-slate-500 leading-relaxed max-w-sm mb-8">
              Hadir sejak 2021 buat ngasih pilihan pakaian unisex yang nyaman dipakai siapa aja, dengan tetap peduli lingkungan. Nggak ada batasan dalam bergaya.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                <Aperture className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                <PlaySquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Kolom 2: Shop */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-6">Shop</h3>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">New Arrivals</a></li>
              <li><a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">Bestsellers</a></li>
              <li><a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">Sale</a></li>
              <li><a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">Collections</a></li>
            </ul>
          </div>

          {/* Kolom 3: Support */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-6">Support</h3>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">Shipping</a></li>
              <li><a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">Returns</a></li>
              <li><a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Kolom 4: Legal */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-6">Legal</h3>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-slate-500 hover:text-slate-900 transition-colors">Cookies</a></li>
            </ul>
          </div>

        </div>

        {/* Bagian Bawah: Copyright & Payment Icons */}
        <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">
            © 2026 Aura Unisex Fashion. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4 text-slate-400">
            <Banknote className="w-6 h-6" />
            <CreditCard className="w-6 h-6" />
            <Package className="w-6 h-6" />
          </div>
        </div>

      </div>
    </footer>
  );
}