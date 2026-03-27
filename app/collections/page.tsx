"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Heart, 
  ChevronRight, 
  ChevronDown, 
  LayoutGrid, 
  List,
  ChevronLeft,
  X // Import ikon X (silang) baru untuk tombol clear
} from 'lucide-react';

import dummyData from '../../data/data-dummy.json';

// Fungsi format Rupiah
const formatIDR = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
};

export default function Collections() {
  const [viewMode, setViewMode] = useState('grid');
  const [favorites, setFavorites] = useState<number[]>([]);

  // 1. STATE UNTUK FILTER
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(1000000); 

  // 2. FUNGSI HANDLER UNTUK MENGUBAH STATE FILTER
  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  const handleCategoryChange = (categoryName: string) => {
    setSelectedCategories(prev => 
      prev.includes(categoryName) 
        ? prev.filter(name => name !== categoryName) 
        : [...prev, categoryName] 
    );
  };

  const handleSizeChange = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) 
        ? prev.filter(s => s !== size) 
        : [...prev, size]
    );
  };

  // FUNGSI BARU: Untuk mereset semua filter ke nilai awal
  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setMaxPrice(1000000);
  };

  // Variabel untuk mengecek apakah ada filter yang sedang aktif
  const isFilterActive = selectedCategories.length > 0 || selectedSizes.length > 0 || maxPrice < 1000000;

  // 3. LOGIKA PENYARINGAN DATA (FILTERING)
  const filteredProducts = dummyData?.products?.filter((product: any) => {
    const matchCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
    const matchSize = selectedSizes.length === 0 || product.sizes?.some((size: string) => selectedSizes.includes(size));
    const matchPrice = product.price <= maxPrice;

    return matchCategory && matchSize && matchPrice;
  }) || [];

  return (
    <div className="bg-[#faf9f6] min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center text-xs text-slate-500 mb-6">
          <a href="#" className="hover:text-slate-900">Home</a>
          <ChevronRight className="w-3 h-3 mx-2" />
          <span className="text-slate-900 font-medium">Semua Koleksi</span>
        </div>

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-3">Semua Koleksi</h1>
            <p className="text-slate-500 max-w-xl text-sm leading-relaxed">
              Temuin gaya andalan yang paling pas buat nemenin aktivitasmu tiap hari.
            </p>
          </div>
          <p className="text-sm text-slate-500 font-medium whitespace-nowrap">
            {filteredProducts.length} Items
          </p>
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-10">
          {/* SIDEBAR (Filters) */}
          <aside className="w-full lg:w-64 shrink-0">
            {/* Categories */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                Categories
              </h3>
              <div className="space-y-3">
                {dummyData?.categories?.map((cat: {id: number, name: string}) => (
                  <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={selectedCategories.includes(cat.name)}
                      onChange={() => handleCategoryChange(cat.name)}
                      className="w-4 h-4 rounded border-gray-300 text-yellow-500 focus:ring-yellow-500 cursor-pointer"
                    />
                    <span className="text-sm text-slate-600 group-hover:text-slate-900">{cat.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range (Real Input Slider) */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Max Price</h3>
              <input 
                type="range" 
                min="0" 
                max="1000000" 
                step="50000" 
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1 bg-slate-200 rounded-full appearance-none cursor-pointer accent-yellow-600"
              />
              <div className="flex justify-between text-xs text-slate-500 font-medium mt-4">
                <span>Rp 0</span>
                <span className="text-yellow-600 font-bold">{formatIDR(maxPrice)}</span>
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Size</h3>
              <div className="flex flex-wrap gap-2">
                {['XS', 'S', 'M', 'L', 'XL', 'All Size'].map(size => {
                  const isSelected = selectedSizes.includes(size);
                  return (
                    <button 
                      key={size} 
                      onClick={() => handleSizeChange(size)}
                      className={`h-10 px-3 flex items-center justify-center border rounded text-xs font-medium transition-colors ${
                        isSelected 
                          ? 'border-slate-900 bg-slate-900 text-white' 
                          : 'border-slate-200 text-slate-600 hover:border-slate-900 hover:text-slate-900' 
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
            {/* Tombol Clear */}
              {isFilterActive && (
                <button 
                  onClick={clearFilters}
                  className="text-xs font-semibold w-full text-slate-500 hover:text-red-600 flex items-center justify-center gap-1 transition-colors rounded-md border border-slate-200 px-4 py-2"
                >
                  <X className="w-3 h-3" /> Clear All
                </button>
              )}
          </aside>

          {/* PRODUCT GRID AREA */}
          <div className="flex-1">
            
            {/* Toolbar (Sort & View) */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-500">Sort by:</span>
                <button className="font-semibold text-slate-900 flex items-center gap-1 hover:text-slate-600">
                  Newest Arrivals <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-yellow-50 text-yellow-600' : 'text-slate-400 hover:text-slate-900'}`}
                >
                  <LayoutGrid className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-yellow-50 text-yellow-600' : 'text-slate-400 hover:text-slate-900'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Empty State / Cek apakah ada produk */}
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 mb-4 text-slate-200">
                  <LayoutGrid className="w-full h-full" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Tidak ada produk ditemukan</h3>
                <p className="text-slate-500 mb-6">Coba ubah kriteria filter Anda.</p>
                <button 
                  onClick={clearFilters} // Sekarang menggunakan fungsi clearFilters
                  className="px-6 py-2 bg-slate-900 text-white text-sm font-bold uppercase tracking-widest rounded hover:bg-slate-800 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              /* Menampilkan Grid/List Produk */
              <div className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8" : "flex flex-col gap-6"}>
                {filteredProducts.map((product: any) => (
                  <Link 
                    href={`/collections/${product.id}`}
                    key={product.id} 
                    className={`group cursor-pointer ${
                      viewMode === 'list' 
                        ? 'flex flex-col sm:flex-row gap-6 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all' 
                        : ''
                    }`}
                  >
                    {/* Image Container */}
                    <div className={`relative bg-slate-100 rounded-xl overflow-hidden shrink-0 ${
                      viewMode === 'grid' 
                        ? 'aspect-[3/4] mb-4' 
                        : 'w-full sm:w-48 h-64 sm:h-48' 
                    }`}>
                      <Image 
                        src={product.images[0]} 
                        alt={product.name}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleFavorite(product.id);
                        }}
                        className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-slate-900 hover:bg-white transition-colors shadow-sm z-10"
                      >
                        <Heart className={`w-4 h-4 transition-colors ${favorites.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                      </button>
                    </div>

                    {/* Product Info */}
                    <div className={`flex gap-4 ${
                      viewMode === 'grid' 
                        ? 'items-start justify-between' 
                        : 'flex-col justify-center flex-1'
                    }`}>
                      <div>
                        <h3 className={`font-bold text-slate-900 mb-1 ${viewMode === 'list' ? 'text-lg md:text-xl' : 'text-sm'}`}>
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-500 italic font-serif mb-2">
                          {product.specs_material}
                        </p>
                        
                        {viewMode === 'list' && (
                          <p className="text-sm text-slate-600 line-clamp-2 max-w-lg mb-4">
                            {product.description}
                          </p>
                        )}
                      </div>
                      
                      <p className={`font-bold text-yellow-600 ${viewMode === 'list' ? 'text-xl' : 'text-sm'}`}>
                        {formatIDR(product.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Pagination */}
            {filteredProducts.length > 0 && (
              <div className="mt-16 flex items-center justify-center gap-2">
                <button className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-200 text-slate-400 hover:text-slate-900 hover:border-slate-900 transition-colors">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-full bg-yellow-400 text-yellow-900 font-bold">1</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-200 text-slate-400 hover:text-slate-900 hover:border-slate-900 transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}