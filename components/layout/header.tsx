"use client"

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, ShoppingBag, User, Menu } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function Header() {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        
        {/* Left: Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-25 w-auto">
              <Image 
                src="/icon/Logo.png" 
                alt="Nexus Logo" 
                width={120} 
                height={120} 
                className="h-25 w-auto object-contain"
                priority
              />
            </div>
          </Link>
        </div>

        {/* Center-Left: Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {['Shop', 'Men', 'Women', 'New Arrivals', 'Collections'].map((item) => (
            <Link 
              key={item} 
              href={`/${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-6 flex-1 justify-end">
          
          {/* Search Bar */}
          <div className="hidden lg:flex items-center bg-gray-50 rounded-full px-4 py-2.5 w-full max-w-[300px] border border-transparent focus-within:border-gray-200 focus-within:bg-white transition-all">
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input 
              type="text" 
              placeholder="Search style..." 
              className="bg-transparent border-none outline-none text-sm w-full placeholder:text-gray-400 text-gray-900"
            />
          </div>

          <div className="flex items-center gap-4">
            {/* User Icon */}
            <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
              <User className="w-5 h-5 text-black" />
            </button>

            {/* Cart Icon */}
            <Link href="/cart" className="p-2 hover:bg-gray-50 rounded-full transition-colors relative group">
              <ShoppingBag className="w-5 h-5 text-black" />
              {totalItems > 0 && (
                <span className="absolute top-1 right-0.5 bg-black text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full border-2 border-white">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

        </div>

      </div>
    </header>
  );
};


