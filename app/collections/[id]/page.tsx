"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { 
  Heart, 
  ChevronRight, 
  ChevronDown, 
  Star,
  ShoppingCart,
  ChevronLeft
} from 'lucide-react';
import { useCart } from '../../../context/CartContext';
import { notify } from '../../../hooks/toast-notify';

import dummyData from '../../../data/data-dummy.json';

const formatIDR = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
};

export default function ProductDetails() {
  const params = useParams();
  const id = Number(params?.id);
  const { addToCart } = useCart();
  
  const product = dummyData.products.find(p => p.id === id) || dummyData.products[0];
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [isShippingOpen, setIsShippingOpen] = useState(false);

  // Related products (dummy logic)
  const relatedProducts = dummyData.products.filter(p => p.category === product.category && p.id !== id).slice(0, 4);
  if (relatedProducts.length < 4) {
      relatedProducts.push(...dummyData.products.filter(p => p.id !== id && !relatedProducts.includes(p)).slice(0, 4 - relatedProducts.length));
  }

  if (!product) return <div className="min-h-screen flex items-center justify-center">Product not found</div>;

  return (
    <div className="bg-[#faf9f6] min-h-screen pb-20">
      
      {/* Top Section */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center text-xs tracking-widest text-slate-500 mb-8 uppercase font-medium">
          <a href="#" className="hover:text-slate-900">Shop</a>
          <ChevronRight className="w-3 h-3 mx-2" />
          <a href="/collections" className="hover:text-slate-900">{product.category}</a>
          <ChevronRight className="w-3 h-3 mx-2" />
          <span className="text-slate-900">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left: Images */}
          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            {/* Main Image */}
            <div className="relative aspect-[3/4] w-full bg-[#e8e8e8] rounded-md overflow-hidden">
              <Image 
                src={product.images[selectedImage] || product.images[0]} 
                alt={product.name}
                fill
                className="object-cover object-center"
                priority
              />
            </div>
            
            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative aspect-square bg-[#e8e8e8] rounded-md overflow-hidden border-2 transition-all ${
                    selectedImage === idx ? 'border-yellow-500' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image 
                    src={img} 
                    alt={`${product.name} thumbnail`}
                    fill
                    className="object-cover"
                  />
                  {idx === 3 && product.images.length > 4 && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-medium">
                          +{product.images.length - 3}
                      </div>
                  )}
                </button>
              )).slice(0, 4)}
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="w-full lg:w-1/2 flex flex-col pt-2 md:pt-6">
            
            {/* Title & Price & Rating */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">{product.name}</h1>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-2xl text-slate-900">{formatIDR(product.price)}</p>
                <div className="flex items-center gap-2">
                  <div className="flex text-yellow-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className={`w-4 h-4 ${star <= Math.round(product.rating) ? 'fill-current' : 'fill-slate-200 text-slate-200'}`} />
                    ))}
                  </div>
                  <span className="text-xs text-slate-500 font-medium">{product.reviews?.length || 0} Reviews</span>
                </div>
              </div>
            </div>

            {/* Colors */}
            <div className="mb-8">
              <p className="text-xs font-bold tracking-widest text-slate-900 uppercase mb-3 text-slate-500">
                Color: <span className="text-slate-900">{selectedColor}</span>
              </p>
              <div className="flex gap-3">
                {product.colors.map((color) => {
                  // Mock color hexes based on name for visual realism
                  const getHex = (c: string) => {
                    const map: Record<string, string> = {
                        'Camel': '#C19A6B', 'Black': '#111111', 'Grey': '#808080', 
                        'White': '#FFFFFF', 'Brown': '#8B4513', 'Blue': '#1E3A8A',
                        'Pink': '#FFC0CB', 'Nude': '#E3BC9A', 'Silver': '#C0C0C0',
                        'Navy': '#000080', 'Beige': '#F5F5DC', 'Cream': '#FFFDD0'
                    };
                    return map[c] || '#cccccc';
                  };
                  return (
                    <button 
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${selectedColor === color ? 'border-yellow-500' : 'border-transparent'}`}
                    >
                      <span className="w-6 h-6 rounded-full border border-black/10 shadow-inner" style={{ backgroundColor: getHex(color) }} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <p className="text-xs font-bold tracking-widest text-slate-500 uppercase">Size</p>
                <button className="text-xs font-bold text-yellow-600 hover:text-yellow-700 hover:underline">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {product.sizes.map((size) => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 flex items-center justify-center border rounded-md text-sm font-medium transition-all ${
                      selectedSize === size 
                        ? 'border-yellow-500 text-yellow-700 bg-yellow-50 shadow-sm' 
                        : 'border-slate-200 text-slate-600 hover:border-slate-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart Actions */}
            <div className="flex gap-4 mb-12">
              <button 
                onClick={() => {
                  addToCart({
                    id: product.id,
                    name: product.name,
                    variant: `${selectedColor} • Size ${selectedSize}`,
                    price: product.price,
                    quantity: 1,
                    stockStatus: "IN STOCK",
                    image: product.images[selectedImage] || product.images[0]
                  });
                  notify.success('Item added to cart!');
                }}
                className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 rounded-md flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <ShoppingCart className="w-5 h-5" />
                ADD TO CART
              </button>
              <button className="w-14 h-14 flex items-center justify-center bg-white border border-slate-200 rounded-md text-slate-600 hover:border-slate-400 hover:text-slate-900 transition-colors shadow-sm">
                <Heart className="w-5 h-5" />
              </button>
            </div>

            {/* Description Dropdown (visually always open in design) */}
            <div className="border-t border-slate-200 py-6">
              <h3 className="text-xs font-bold tracking-widest text-slate-900 uppercase mb-4">Description</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {product.description}
              </p>
              <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
                <li>{product.specs_material}</li>
                <li>Premium quality materials</li>
                <li>Designed for modern lifestyle</li>
              </ul>
            </div>

            {/* Shipping & Returns */}
            <div className="border-t border-b border-slate-200">
              <button 
                onClick={() => setIsShippingOpen(!isShippingOpen)}
                className="w-full py-6 flex items-center justify-between group"
              >
                <h3 className="text-xs font-bold tracking-widest text-slate-900 uppercase">Shipping & Returns</h3>
                <ChevronDown className={`w-4 h-4 text-slate-400 group-hover:text-slate-900 transition-transform ${isShippingOpen ? 'rotate-180' : ''}`} />
              </button>
              {isShippingOpen && (
                <div className="pb-6 text-sm text-slate-600 leading-relaxed">
                  {product.shipping_returns}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      <div className="h-px bg-slate-200 w-full my-16 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8" />

      {/* Reviews Section */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          
          {/* Review Summary */}
          <div className="w-full lg:w-1/3">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Customer Reviews</h2>
            <div className="flex items-end gap-4 mb-6">
              <span className="text-6xl font-bold tracking-tighter text-slate-900">{product.rating}</span>
              <div className="pb-1.5 flex flex-col gap-1">
                <div className="flex text-yellow-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className={`w-4 h-4 ${star <= Math.round(product.rating) ? 'fill-current' : 'fill-slate-200 text-slate-200'}`} />
                    ))}
                </div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Based on {product.reviews?.length || 0} Reviews</span>
              </div>
            </div>
            <button className="w-full py-4 bg-transparent border border-slate-300 rounded-md text-sm font-bold text-slate-900 hover:border-slate-900 transition-colors uppercase tracking-widest">
              Write a Review
            </button>
          </div>

          {/* Review List */}
          <div className="w-full lg:w-2/3 flex flex-col gap-10">
            {product.reviews && product.reviews.length > 0 ? (
                product.reviews.map((review, idx) => (
                  <div key={idx} className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-slate-900">{review.name}</span>
                        <div className="flex text-yellow-500">
                            {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className={`w-3 h-3 ${star <= review.rating ? 'fill-current' : 'fill-slate-200 text-slate-200'}`} />
                            ))}
                        </div>
                      </div>
                      <span className="text-xs text-slate-400">2 weeks ago</span>
                    </div>
                    <p className="text-sm text-slate-600 italic leading-relaxed">
                      "{review.comment}"
                    </p>
                  </div>
                ))
            ) : (
                <p className="text-sm text-slate-500 italic">No reviews yet.</p>
            )}
          </div>
          
        </div>
      </div>

      {/* Complete the Look Section */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mb-20 bg-[#faf9f6]">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-bold tracking-widest uppercase text-slate-900">Complete the look</h2>
          <div className="flex gap-2">
            <button className="w-10 h-10 flex items-center justify-center border border-slate-200 rounded-full text-slate-500 hover:border-slate-900 hover:text-slate-900 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center border border-slate-200 rounded-full text-slate-500 hover:border-slate-900 hover:text-slate-900 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {relatedProducts.map((item) => (
            <a href={`/collections/${item.id}`} key={item.id} className="group flex flex-col cursor-pointer">
              <div className="relative aspect-[3/4] bg-[#e8e8e8] w-full rounded-md overflow-hidden mb-4">
                <Image 
                  src={item.images[0] || '/images/product.webp'}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-sm text-slate-900 mb-1">{item.name}</h3>
              <p className="text-sm text-slate-500">{formatIDR(item.price)}</p>
            </a>
          ))}
        </div>
      </div>

    </div>
  );
}
