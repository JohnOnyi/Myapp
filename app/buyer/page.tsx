'use client';

import Link from 'next/link';
import { Package, Heart, MapPin, Settings, LogOut, Search, Menu, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

export default function BuyerDashboard() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const recentOrders = [
    {
      id: 'ORD-001',
      date: '2 hours ago',
      items: 'T-Shirt x1, Sweatshirt x1',
      total: 6300,
      status: 'in_transit',
    },
    {
      id: 'ORD-002',
      date: '1 day ago',
      items: 'Wireless Earbuds Pro x1',
      total: 8500,
      status: 'delivered',
    },
  ];

  const favoriteBusinesses = [
    {
      id: 1,
      name: 'Urban Threads',
      category: 'Fashion',
      distance: '1.2 km',
    },
    {
      id: 2,
      name: 'Fresh Eats',
      category: 'Food',
      distance: '2.1 km',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_transit':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'in_transit':
        return 'In Transit';
      case 'delivered':
        return 'Delivered';
      case 'pending':
        return 'Pending';
      default:
        return status;
    }
  };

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
                placeholder="Search products..."
                className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground text-sm"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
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
              placeholder="Search..."
              className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground text-sm"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div
            className={`md:col-span-1 space-y-2 ${
              mobileMenuOpen ? 'block' : 'hidden md:block'
            }`}
          >
            <Link
              href="/explore"
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-foreground"
            >
              <Search className="w-5 h-5" />
              <span>Explore</span>
            </Link>
            <Link
              href="/buyer/favorites"
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-foreground"
            >
              <Heart className="w-5 h-5" />
              <span>Favorites</span>
            </Link>
            <Link
              href="/buyer/orders"
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-foreground"
            >
              <Package className="w-5 h-5" />
              <span>Orders</span>
            </Link>
            <Link
              href="/buyer/addresses"
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-foreground"
            >
              <MapPin className="w-5 h-5" />
              <span>Addresses</span>
            </Link>
            <Link
              href="/buyer/settings"
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-foreground"
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </Link>
            <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-foreground text-left">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>

          {/* Content */}
          <div className="md:col-span-3 space-y-8">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-primary to-accent/40 text-card p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-2">Welcome back, John!</h2>
              <p className="text-card/90">Your location: Lagos, Nigeria</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-card border border-border p-4 rounded-lg">
                <p className="text-muted-foreground text-sm mb-2">Total Orders</p>
                <p className="text-3xl font-bold text-foreground">12</p>
              </div>
              <div className="bg-card border border-border p-4 rounded-lg">
                <p className="text-muted-foreground text-sm mb-2">Saved Items</p>
                <p className="text-3xl font-bold text-foreground">8</p>
              </div>
              <div className="bg-card border border-border p-4 rounded-lg">
                <p className="text-muted-foreground text-sm mb-2">Total Spent</p>
                <p className="text-3xl font-bold text-foreground">₦47,300</p>
              </div>
            </div>

            {/* Recent Orders */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-foreground">Recent Orders</h3>
                <Link href="/buyer/orders" className="text-accent hover:text-accent/80 text-sm font-medium">
                  View All →
                </Link>
              </div>
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <Link
                    key={order.id}
                    href={`/orders/${order.id}`}
                    className="bg-card border border-border p-4 rounded-lg hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{order.id}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{order.items}</p>
                        <p className="text-xs text-muted-foreground">{order.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-foreground mb-2">₦{order.total.toLocaleString()}</p>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {getStatusText(order.status)}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Favorite Businesses */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-foreground">Your Favorite Businesses</h3>
                <Link href="/buyer/favorites" className="text-accent hover:text-accent/80 text-sm font-medium">
                  View All →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {favoriteBusinesses.map((business) => (
                  <Link
                    key={business.id}
                    href={`/business/${business.id}`}
                    className="bg-card border border-border p-4 rounded-lg hover:shadow-md transition-all"
                  >
                    <h4 className="font-semibold text-foreground mb-1">{business.name}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{business.category}</p>
                    <div className="flex items-center gap-1 text-accent text-sm">
                      <MapPin className="w-4 h-4" />
                      {business.distance}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Browse Section */}
            <div className="bg-secondary p-6 rounded-lg text-center">
              <h3 className="text-xl font-bold text-foreground mb-2">Ready to shop?</h3>
              <p className="text-muted-foreground mb-4">Explore new businesses and products</p>
              <Link
                href="/explore"
                className="inline-block bg-primary text-card px-6 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
