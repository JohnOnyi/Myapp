'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Heart, MapPin, Star, Search, ShoppingCart, Menu } from 'lucide-react';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    { id: 'fashion', name: 'Fashion', icon: '👕' },
    { id: 'electronics', name: 'Electronics', icon: '📱' },
    { id: 'food', name: 'Food', icon: '🍔' },
    { id: 'home', name: 'Home', icon: '🏠' },
    { id: 'services', name: 'Services', icon: '🔧' },
  ];

  const featuredProducts = [
    {
      id: 1,
      name: 'Premium Oversized T-Shirt',
      business: 'Urban Threads Co',
      price: 2500,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      rating: 4.8,
      reviews: 342,
      verified: true,
    },
    {
      id: 2,
      name: 'Wireless Earbuds Pro',
      business: 'Tech Hub Nigeria',
      price: 8500,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      rating: 4.6,
      reviews: 128,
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
      verified: true,
    },
  ];

  const featuredBusinesses = [
    {
      id: 1,
      name: 'Fashion Forward',
      category: 'Clothing',
      image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=300&fit=crop',
      rating: 4.8,
      verified: true,
      distance: '2.3 km',
    },
    {
      id: 2,
      name: 'Fresh Eats Restaurant',
      category: 'Food & Beverage',
      image: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=300&fit=crop',
      rating: 4.6,
      verified: true,
      distance: '1.5 km',
    },
    {
      id: 3,
      name: 'Electronics Plus',
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1523206489230-c012066fba03?w=400&h=300&fit=crop',
      rating: 4.5,
      verified: false,
      distance: '3.1 km',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-card shadow-md' : 'bg-background'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-2xl font-bold text-foreground">Vendora</h1>

            <div className="flex-1 hidden sm:flex items-center gap-2 bg-card rounded-lg px-4 py-2 border border-border">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products or businesses..."
                className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground text-sm"
              />
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                <MapPin className="w-5 h-5 text-accent" />
              </button>
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                <ShoppingCart className="w-5 h-5 text-foreground" />
              </button>
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors sm:hidden">
                <Menu className="w-5 h-5 text-foreground" />
              </button>
            </div>
          </div>

          {/* Mobile search */}
          <div className="sm:hidden mt-3 bg-card rounded-lg px-3 py-2 flex items-center gap-2 border border-border">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground text-sm"
            />
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-primary to-accent/40 text-card py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Shop Local, Live Better</h2>
          <p className="text-card/90 text-lg mb-6">
            Discover amazing products from verified local businesses and skilled workers
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/auth/register?role=buyer"
              className="bg-card text-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
            >
              Get Started
            </Link>
            <Link
              href="/explore"
              className="bg-primary/20 text-card px-6 py-3 rounded-lg font-semibold hover:bg-primary/30 transition-colors border border-card/20"
            >
              Browse Now
            </Link>
          </div>
        </div>
      </div>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h3 className="text-xl font-bold text-foreground mb-4">Shop by Category</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`p-4 rounded-lg transition-all text-center ${
                selectedCategory === category.id
                  ? 'bg-accent text-card shadow-md'
                  : 'bg-card text-foreground hover:bg-secondary border border-border'
              }`}
            >
              <div className="text-3xl mb-2">{category.icon}</div>
              <p className="text-sm font-medium">{category.name}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-foreground">Featured Products</h3>
          <Link href="/explore" className="text-accent hover:text-accent/80 text-sm font-medium">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="relative overflow-hidden bg-secondary h-48 sm:h-40">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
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
                <h4 className="font-semibold text-foreground group-hover:text-accent transition-colors line-clamp-2 text-sm">
                  {product.name}
                </h4>
                <p className="text-xs text-muted-foreground mb-2">{product.business}</p>

                <div className="flex items-center gap-1 mb-2">
                  <div className="flex items-center gap-0.5">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="text-sm font-semibold text-foreground">{product.rating}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">({product.reviews})</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">₦{product.price.toLocaleString()}</span>
                  <button className="bg-primary text-card px-3 py-1 rounded text-sm font-medium hover:bg-primary/90 transition-colors">
                    Add
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-foreground">Featured Businesses</h3>
          <Link href="/businesses" className="text-accent hover:text-accent/80 text-sm font-medium">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredBusinesses.map((business) => (
            <Link
              key={business.id}
              href={`/business/${business.id}`}
              className="group bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-32 bg-secondary overflow-hidden">
                <img
                  src={business.image}
                  alt={business.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {business.verified && (
                  <div className="absolute top-2 right-2 bg-accent text-card px-2 py-1 rounded text-xs font-semibold">
                    ✓ Verified
                  </div>
                )}
              </div>

              <div className="p-4">
                <h4 className="font-semibold text-foreground group-hover:text-accent transition-colors text-lg mb-1">
                  {business.name}
                </h4>
                <p className="text-sm text-muted-foreground mb-3">{business.category}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-semibold text-foreground">{business.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-accent text-sm">
                    <MapPin className="w-4 h-4" />
                    {business.distance}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-card my-8 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Become a Seller</h3>
          <p className="mb-6 text-card/90">
            Join thousands of businesses and skilled workers earning with Vendora
          </p>
          <Link
            href="/auth/register?role=business"
            className="inline-block bg-card text-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
          >
            Start Selling Today
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-foreground mb-4">About Vendora</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Feedback
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Follow Us</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between">
            <p className="text-sm text-muted-foreground mb-4 sm:mb-0">
              © 2026 Vendora. All rights reserved.
            </p>
            <div className="flex gap-4">
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                <span className="text-lg">📱</span>
              </button>
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                <span className="text-lg">🌐</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
