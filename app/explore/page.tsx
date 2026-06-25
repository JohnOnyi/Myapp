'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, MapPin, Star, Search, Filter, ShoppingCart, Menu } from 'lucide-react';

export default function ExplorePage() {
  const [viewType, setViewType] = useState<'products' | 'businesses'>('products');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'electronics', name: 'Electronics' },
    { id: 'food', name: 'Food' },
    { id: 'home', name: 'Home' },
    { id: 'services', name: 'Services' },
  ];

  const products = [
    {
      id: 1,
      name: 'Premium Oversized T-Shirt',
      business: 'Urban Threads',
      price: 2500,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      rating: 4.8,
      reviews: 342,
      category: 'fashion',
      verified: true,
    },
    {
      id: 2,
      name: 'Wireless Earbuds Pro',
      business: 'Tech Hub',
      price: 8500,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      rating: 4.6,
      reviews: 128,
      category: 'electronics',
      verified: true,
    },
    {
      id: 3,
      name: 'Stylish Sneakers',
      business: 'Step Up Boutique',
      price: 5200,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
      rating: 4.9,
      reviews: 521,
      category: 'fashion',
      verified: false,
    },
    {
      id: 4,
      name: 'Cozy Sweatshirt',
      business: 'Comfort Wear',
      price: 3800,
      image: 'https://images.unsplash.com/photo-1556821552-5ff63b1ba62f?w=400&h=400&fit=crop',
      rating: 4.7,
      reviews: 203,
      category: 'fashion',
      verified: true,
    },
  ];

  const businesses = [
    {
      id: 1,
      name: 'Fashion Forward',
      category: 'Clothing',
      image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=300&fit=crop',
      rating: 4.8,
      verified: true,
      distance: '2.3 km',
      products: 45,
    },
    {
      id: 2,
      name: 'Fresh Eats Restaurant',
      category: 'Food & Beverage',
      image: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=300&fit=crop',
      rating: 4.6,
      verified: true,
      distance: '1.5 km',
      products: 120,
    },
    {
      id: 3,
      name: 'Electronics Plus',
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1523206489230-c012066fba03?w=400&h=300&fit=crop',
      rating: 4.5,
      verified: false,
      distance: '3.1 km',
      products: 200,
    },
  ];

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-2xl font-bold text-foreground">Vendora</h1>

            {/* Desktop Search */}
            <div className="flex-1 hidden sm:flex items-center gap-2 bg-background rounded-lg px-4 py-2 border border-border">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products or businesses..."
                className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground text-sm"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                <MapPin className="w-5 h-5 text-accent" />
              </button>
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                <ShoppingCart className="w-5 h-5 text-foreground" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 hover:bg-secondary rounded-lg transition-colors sm:hidden"
              >
                <Menu className="w-5 h-5 text-foreground" />
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="sm:hidden mt-3 bg-background rounded-lg px-3 py-2 flex items-center gap-2 border border-border">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground text-sm"
            />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* View Toggle */}
        <div className="flex gap-2 mb-8 border-b border-border">
          <button
            onClick={() => setViewType('products')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              viewType === 'products'
                ? 'text-accent border-accent'
                : 'text-muted-foreground border-transparent hover:border-border'
            }`}
          >
            Products
          </button>
          <button
            onClick={() => setViewType('businesses')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              viewType === 'businesses'
                ? 'text-accent border-accent'
                : 'text-muted-foreground border-transparent hover:border-border'
            }`}
          >
            Businesses
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <div className="md:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Categories Filter */}
              <div>
                <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === cat.id
                          ? 'bg-accent text-card font-medium'
                          : 'text-foreground hover:bg-secondary'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              {viewType === 'products' && (
                <div>
                  <h3 className="font-bold text-foreground mb-3">Price Range</h3>
                  <div className="space-y-2">
                    {['Under ₦5,000', '₦5,000 - ₦10,000', '₦10,000 - ₦20,000', 'Above ₦20,000'].map(
                      (range) => (
                        <label key={range} className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-border" />
                          <span className="text-sm text-foreground">{range}</span>
                        </label>
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Rating Filter */}
              <div>
                <h3 className="font-bold text-foreground mb-3">Rating</h3>
                <div className="space-y-2">
                  {[4.5, 4, 3.5, 3].map((rating) => (
                    <label key={rating} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-border" />
                      <div className="flex items-center gap-1">
                        <span className="text-sm text-foreground">
                          {rating}
                          <Star className="w-3 h-3 fill-accent text-accent inline" />
                        </span>
                        <span className="text-xs text-muted-foreground">& up</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Products/Businesses Grid */}
          <div className="md:col-span-3">
            {viewType === 'products' ? (
              <div>
                <p className="text-muted-foreground text-sm mb-4">
                  Showing {filteredProducts.length} products
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.id}`}
                      className="group bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-all"
                    >
                      <div className="relative overflow-hidden bg-secondary h-48">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                        />
                        <button className="absolute top-2 right-2 p-2 bg-card rounded-full hover:bg-accent hover:text-card transition-colors">
                          <Heart className="w-5 h-5" />
                        </button>
                        {product.verified && (
                          <div className="absolute top-2 left-2 bg-accent text-card px-2 py-1 rounded text-xs font-semibold">
                            Verified
                          </div>
                        )}
                      </div>

                      <div className="p-3">
                        <h4 className="font-semibold text-foreground group-hover:text-accent line-clamp-2 text-sm mb-1">
                          {product.name}
                        </h4>
                        <p className="text-xs text-muted-foreground mb-2">{product.business}</p>

                        <div className="flex items-center gap-1 mb-2">
                          <Star className="w-4 h-4 fill-accent text-accent" />
                          <span className="text-sm font-semibold text-foreground">{product.rating}</span>
                          <span className="text-xs text-muted-foreground">({product.reviews})</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-primary">₦{product.price.toLocaleString()}</span>
                          <button className="bg-primary text-card px-3 py-1 rounded text-sm font-medium hover:bg-primary/90">
                            Add
                          </button>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <p className="text-muted-foreground text-sm mb-4">Showing {businesses.length} businesses</p>
                <div className="space-y-4">
                  {businesses.map((business) => (
                    <Link
                      key={business.id}
                      href={`/business/${business.id}`}
                      className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all group"
                    >
                      <div className="flex gap-4">
                        <div className="w-32 h-32 bg-secondary overflow-hidden flex-shrink-0">
                          <img
                            src={business.image}
                            alt={business.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                          />
                        </div>
                        <div className="flex-1 p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-lg font-bold text-foreground group-hover:text-accent">
                                {business.name}
                              </h3>
                              <p className="text-sm text-muted-foreground">{business.category}</p>
                            </div>
                            {business.verified && (
                              <div className="bg-accent text-card px-2 py-1 rounded text-xs font-semibold">
                                ✓ Verified
                              </div>
                            )}
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-accent text-accent" />
                                <span className="font-semibold text-foreground">{business.rating}</span>
                              </div>
                              <span className="text-sm text-muted-foreground">
                                {business.products} products
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-accent">
                              <MapPin className="w-4 h-4" />
                              <span className="text-sm">{business.distance}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
