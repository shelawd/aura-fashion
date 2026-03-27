"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';

// Fungsi format Rupiah
const formatIDR = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
};

export default function Cart() {
  const { cartItems, updateQuantity, removeItem } = useCart();

  // Kalkulasi Harga
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 1000000 ? 0 : 25000; // Contoh: Gratis ongkir jika di atas 1 Juta
  const tax = 0; // Rp 0
  const total = subtotal > 0 ? subtotal + shipping + tax : 0;

  return (
    <div className="bg-[#faf9f6] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            Your Selection
          </h1>
          <p className="text-slate-500 text-sm">
            {cartItems.length} items in your atelier bag
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Your bag is empty</h2>
            <Link href="/collections" className="px-6 py-3 bg-slate-900 text-white font-bold text-sm tracking-widest uppercase rounded hover:bg-slate-800 transition-colors">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* LEFT COLUMN: Item List */}
            <div className="lg:col-span-8 space-y-8">
              {cartItems.map((item, index) => (
                <div key={item.id} className={`flex flex-col sm:flex-row gap-6 ${index !== cartItems.length - 1 ? 'pb-8 border-b border-slate-200' : ''}`}>
                  
                  {/* Gambar Produk */}
                  <div className="relative w-full sm:w-40 h-52 shrink-0 rounded-lg overflow-hidden bg-slate-100">
                    <Image 
                      src={item.image} 
                      alt={item.name} 
                      fill 
                      className="object-cover" 
                    />
                  </div>

                  {/* Detail Produk */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">{item.name}</h3>
                        <p className="text-xs text-slate-500 italic font-serif mb-2">{item.variant}</p>
                        <span className="text-[10px] font-bold tracking-widest uppercase text-yellow-600">
                          {item.stockStatus}
                        </span>
                      </div>
                      <p className="text-base font-bold text-slate-900">
                        {formatIDR(item.price)}
                      </p>
                    </div>

                    {/* Kontrol Kuantitas & Hapus */}
                    <div className="flex items-center justify-between mt-6 sm:mt-0">
                      
                      {/* Tombol Kuantitas */}
                      <div className="flex items-center gap-4 bg-[#fcfaf6] border border-slate-200 px-3 py-1.5 rounded-md">
                        <button 
                          onClick={() => updateQuantity(item.id, 'decrease')}
                          className="text-slate-400 hover:text-slate-900 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-sm font-semibold w-4 text-center text-slate-900">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.id, 'increase')}
                          className="text-slate-400 hover:text-slate-900 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Tombol Remove */}
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-red-600 uppercase tracking-widest transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>

                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT COLUMN: Order Summary */}
            <div className="lg:col-span-4 bg-[#fdfbf7] border border-slate-100 p-8 rounded-2xl sticky top-8">
              <h2 className="text-base font-bold text-slate-900 uppercase tracking-widest mb-6">
                Summary
              </h2>

              <div className="space-y-4 text-sm text-slate-600 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">{formatIDR(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span className="font-semibold text-slate-900">
                    {shipping === 0 ? 'Free' : formatIDR(shipping)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span className="font-semibold text-slate-900">{formatIDR(tax)}</span>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-6 mb-8 flex justify-between items-end">
                <span className="text-sm font-bold text-slate-900 uppercase tracking-widest">Total</span>
                <span className="text-2xl font-extrabold text-slate-900">{formatIDR(total)}</span>
              </div>

              {/* Promo Code Input */}
              <div className="mb-8">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Promo Code</p>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Enter code" 
                    className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400"
                  />
                  <button className="px-6 py-2 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-slate-800 transition-colors shrink-0">
                    Apply
                  </button>
                </div>
              </div>

              {/* Checkout Button */}
              <Link href="/checkout" className="w-full">
                <button className="w-full py-4 bg-slate-900 text-white text-sm font-bold uppercase tracking-widest rounded-lg hover:bg-slate-800 transition-colors mb-6 shadow-md shadow-slate-900/10">
                  Proceed to Checkout
                </button>
              </Link>

              {/* Trust Badges */}
              <div className="space-y-3">
                <div className="flex items-start gap-3 text-xs text-slate-500">
                  <Truck className="w-4 h-4 text-yellow-600 shrink-0" />
                  <p>Free shipping on orders over {formatIDR(1000000)}</p>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-yellow-600 shrink-0" />
                  <p>Secure encrypted checkout</p>
                </div>
              </div>

            </div>

          </div>
        )}
      </div>
    </div>
  );
}