"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { notify } from "../../hooks/toast-notify";

const formatIDR = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
};

export default function CheckoutPage() {
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Review
  const { cartItems, clearCart } = useCart();
  
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal; // Assuming free shipping or no tax for now

  return (
    <div className="min-h-screen bg-[#faf9f6] font-sans text-slate-900">
      {/* Checkout Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 md:px-12">
          {/* Logo */}
          <Link href="/" className="text-2xl font-light tracking-[0.2em] uppercase">
            ELEVATE
          </Link>

          {/* Steps Indicator */}
          <nav className="hidden items-center gap-8 md:flex">
            <button
              onClick={() => setStep(1)}
              className={`text-xs font-bold tracking-widest uppercase ${
                step === 1 ? "border-b-2 border-slate-900 pb-1" : "text-slate-400"
              }`}
            >
              01 SHIPPING
            </button>
            <button
              onClick={() => setStep(2)}
              className={`text-xs font-bold tracking-widest uppercase ${
                step === 2 ? "border-b-2 border-slate-900 pb-1" : "text-slate-400"
              }`}
            >
              02 PAYMENT
            </button>
            <button
              onClick={() => setStep(3)}
              className={`text-xs font-bold tracking-widest uppercase ${
                step === 3 ? "border-b-2 border-slate-900 pb-1" : "text-slate-400"
              }`}
            >
              03 REVIEW
            </button>
          </nav>

          {/* Back to Bag */}
          <Link href="/collections" className="text-xs font-medium border-b border-slate-900 pb-0.5 hover:text-slate-500 hover:border-slate-500 transition-colors">
            Back to Bag
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-6 py-12 md:px-12">
        <div className="flex flex-col gap-12 lg:flex-row">
          {/* Main Form Area */}
          <div className="flex-1">
            {step === 1 && (
              <div className="animate-in fade-in duration-500">
                <h1 className="mb-12 font-serif text-5xl italic text-slate-900">Shipping Details</h1>
                
                {/* Contact Information */}
                <section className="mb-12">
                  <h3 className="mb-6 text-xs font-bold tracking-widest uppercase text-slate-500">Contact Information</h3>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">First Name</label>
                      <input 
                        type="text" 
                        placeholder="Julianne" 
                        className="border-b border-slate-200 bg-transparent py-2 text-sm outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Last Name</label>
                      <input 
                        type="text" 
                        placeholder="Moore" 
                        className="border-b border-slate-200 bg-transparent py-2 text-sm outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                    <div className="md:col-span-2 flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="j.moore@studio.com" 
                        className="border-b border-slate-200 bg-transparent py-2 text-sm outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                  </div>
                </section>

                {/* Shipping Address */}
                <section className="mb-12">
                  <h3 className="mb-6 text-xs font-bold tracking-widest uppercase text-slate-500">Shipping Address</h3>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="md:col-span-2 flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Street Address</label>
                      <input 
                        type="text" 
                        placeholder="721 Fifth Avenue" 
                        className="border-b border-slate-200 bg-transparent py-2 text-sm outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">City</label>
                      <input 
                        type="text" 
                        placeholder="New York" 
                        className="border-b border-slate-200 bg-transparent py-2 text-sm outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Postal Code</label>
                      <input 
                        type="text" 
                        placeholder="10022" 
                        className="border-b border-slate-200 bg-transparent py-2 text-sm outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                    <div className="md:col-span-2 flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Country</label>
                      <div className="relative border-b border-slate-200">
                        <select className="w-full appearance-none bg-transparent py-2 text-sm outline-none focus:border-slate-900 transition-colors">
                          <option>United States</option>
                          <option>Indonesia</option>
                          <option>United Kingdom</option>
                        </select>
                        <ChevronRight className="absolute right-0 top-1/2 -translate-y-1/2 rotate-90 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </section>

                {/* Checkbox and Button */}
                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 border-slate-300 rounded accent-slate-900" />
                    <span className="text-xs text-slate-500 group-hover:text-slate-900 transition-colors lowercase">Save this information for next time</span>
                  </label>
                  <button 
                    onClick={() => setStep(2)}
                    className="bg-slate-900 px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase text-white hover:bg-slate-800 transition-colors"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <h1 className="mb-12 font-serif text-5xl italic text-slate-900">Payment</h1>
                
                {/* Payment Method */}
                <section className="mb-12">
                  <h3 className="mb-6 text-xs font-bold tracking-widest uppercase text-slate-500">Credit Card</h3>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="md:col-span-2 flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Card Number</label>
                      <input 
                        type="text" 
                        placeholder="0000 0000 0000 0000" 
                        className="border-b border-slate-200 bg-transparent py-2 text-sm outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Expiration Date</label>
                      <input 
                        type="text" 
                        placeholder="MM / YY" 
                        className="border-b border-slate-200 bg-transparent py-2 text-sm outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">CVV</label>
                      <input 
                        type="text" 
                        placeholder="123" 
                        className="border-b border-slate-200 bg-transparent py-2 text-sm outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                  </div>
                </section>

                {/* Billing Address Option */}
                <section className="mb-12">
                  <h3 className="mb-6 text-xs font-bold tracking-widest uppercase text-slate-500">Billing Address</h3>
                  <div className="flex flex-col gap-4">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input type="radio" name="billing" defaultChecked className="w-4 h-4 accent-slate-900" />
                      <span className="text-xs text-slate-500 group-hover:text-slate-900 transition-colors">Same as shipping address</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input type="radio" name="billing" className="w-4 h-4 accent-slate-900" />
                      <span className="text-xs text-slate-500 group-hover:text-slate-900 transition-colors">Use a different billing address</span>
                    </label>
                  </div>
                </section>

                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                  <button 
                    onClick={() => setStep(1)}
                    className="text-xs font-bold tracking-widest uppercase text-slate-400 hover:text-slate-900 transition-colors order-2 md:order-1"
                  >
                    Back to Shipping
                  </button>
                  <button 
                    onClick={() => setStep(3)}
                    className="bg-slate-900 px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase text-white hover:bg-slate-800 transition-colors order-1 md:order-2"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <h1 className="mb-12 font-serif text-5xl italic text-slate-900">Review</h1>
                
                {/* Order Review Details */}
                <div className="space-y-12">
                  <section className="grid grid-cols-1 gap-12 md:grid-cols-2">
                    <div>
                      <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-2">
                        <h3 className="text-xs font-bold tracking-widest uppercase text-slate-500">Shipping</h3>
                        <button onClick={() => setStep(1)} className="text-[10px] font-bold uppercase tracking-widest text-slate-900 underline">Edit</button>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Julianne Moore<br />
                        721 Fifth Avenue<br />
                        New York, 10022<br />
                        United States
                      </p>
                    </div>
                    <div>
                      <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-2">
                        <h3 className="text-xs font-bold tracking-widest uppercase text-slate-500">Payment</h3>
                        <button onClick={() => setStep(2)} className="text-[10px] font-bold uppercase tracking-widest text-slate-900 underline">Edit</button>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Visa ending in 4242<br />
                        Expires 12 / 26
                      </p>
                    </div>
                  </section>

                  <section>
                    <div className="mb-6 border-b border-slate-100 pb-2">
                      <h3 className="text-xs font-bold tracking-widest uppercase text-slate-500">Policies</h3>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed max-w-lg">
                      By clicking "Place Order", you agree to ELEVATE STUDIO's <Link href="#" className="underline">Terms of Service</Link> and <Link href="#" className="underline">Privacy Policy</Link>. Returns are accepted within 30 days of delivery.
                    </p>
                  </section>
                </div>

                <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                  <button 
                    onClick={() => setStep(2)}
                    className="text-xs font-bold tracking-widest uppercase text-slate-400 hover:text-slate-900 transition-colors order-2 md:order-1"
                  >
                    Back to Payment
                  </button>
                  <button 
                    onClick={() => {
                        notify.success('Order Successfully Placed!');
                        clearCart();
                        window.location.href = '/collections';
                    }}
                    className="bg-slate-900 px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase text-white hover:bg-slate-800 transition-colors order-1 md:order-2"
                  >
                    Place Order
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <aside className="w-full lg:w-[400px]">
            <div className="sticky top-24 border border-slate-100 bg-white p-8 shadow-sm">
              <h2 className="mb-8 text-xs font-bold tracking-[0.1em] uppercase text-slate-900">Order Summary</h2>
              
              <div className="flex flex-col gap-6 border-b border-slate-100 pb-6">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="relative h-24 w-20 bg-slate-100 rounded">
                      <Image 
                        src={item.image || "/images/product.webp"} 
                        alt={item.name} 
                        fill 
                        className="object-cover rounded"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between py-1">
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 uppercase">{item.name}</h4>
                        <p className="text-[10px] text-slate-400 tracking-widest uppercase mt-1">{item.variant}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500">Qty {item.quantity}</span>
                        <span className="text-xs font-bold text-slate-900">{formatIDR(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 py-8 border-b border-slate-100">
                <div className="flex justify-between text-xs font-medium text-slate-500">
                  <span>Subtotal</span>
                  <span className="text-slate-900">{formatIDR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-xs font-medium text-slate-500">
                  <span>Shipping</span>
                  <span className="italic text-[10px] uppercase font-bold tracking-widest text-slate-400">Calculated at next step</span>
                </div>
              </div>

              <div className="flex justify-between py-8">
                <span className="font-serif italic text-xl text-slate-900">Total</span>
                <span className="font-bold text-xl text-slate-900">{formatIDR(total)}</span>
              </div>

              <div className="flex flex-col gap-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Promo Code</span>
                <div className="flex border-b border-slate-200">
                  <input type="text" className="w-full bg-transparent py-2 text-xs outline-none uppercase placeholder:text-slate-300" placeholder="Enter code" />
                  <button className="text-[10px] font-bold uppercase tracking-widest text-slate-900 hover:text-slate-500 transition-colors">Apply</button>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              <ShieldCheck className="w-3 h-3 text-slate-300" />
              Secure Checkout
            </div>
          </aside>
        </div>
      </main>

      <footer className="mt-20 border-t border-slate-100 py-12 text-center text-[10px] font-medium tracking-[0.1em] text-slate-400 uppercase">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-8 px-6 md:flex-row md:px-12">
          <div className="flex gap-8">
            <Link href="#" className="hover:text-slate-900">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-900">Terms of Service</Link>
            <Link href="#" className="hover:text-slate-900">Shipping & Returns</Link>
          </div>
          <p>© 2024 ELEVATE STUDIO. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
}
