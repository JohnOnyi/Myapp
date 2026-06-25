'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, ShoppingBag, Plus, Minus, X, Truck, ArrowLeft } from 'lucide-react';
import { useCart } from '@/contexts/cart-context';
import { useAuth } from '@/contexts/auth-context';

export default function CartPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { items, totalPrice, removeItem, updateQuantity, saveCart, getItemsByBusiness } = useCart();
  const [isSaving, setIsSaving] = useState(false);
  const [businesses, setBusinesses] = useState<string[]>([]);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login?redirect=/cart');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    // Get unique businesses
    const uniqueBusinesses = Array.from(new Set(items.map((item) => item.businessId)));
    setBusinesses(uniqueBusinesses);
  }, [items]);

  const handleCheckout = async () => {
    try {
      setIsSaving(true);
      await saveCart();
      router.push('/checkout');
    } catch (error) {
      console.error('Failed to proceed to checkout:', error);
    } finally {
      setIsSaving(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-border border-t-accent animate-spin mx-auto mb-4"></div>
          <p className="text-foreground">Loading cart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => router.back()} className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-2xl font-bold text-foreground">Shopping Cart</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {items.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-30" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">
              Start shopping and add your favorite products!
            </p>
            <Link
              href="/explore"
              className="inline-block bg-primary text-card px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {businesses.map((businessId) => {
                const businessItems = getItemsByBusiness(businessId);
                const businessName = businessItems[0]?.businessName || 'Unknown Business';
                const businessTotal = businessItems.reduce(
                  (sum, item) => sum + (item.discountedPrice || item.price) * item.quantity,
                  0
                );

                return (
                  <div key={businessId} className="bg-card rounded-lg border border-border overflow-hidden">
                    {/* Business Header */}
                    <div className="bg-secondary px-4 py-3 border-b border-border">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-foreground">{businessName}</h3>
                        <div className="text-sm text-muted-foreground">
                          {businessItems.length} item{businessItems.length !== 1 ? 's' : ''}
                        </div>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="divide-y divide-border">
                      {businessItems.map((item) => (
                        <div key={item.productId} className="p-4 flex gap-4 hover:bg-background/50 transition-colors">
                          {/* Product Image */}
                          <div className="flex-shrink-0 w-20 h-20 bg-secondary rounded-lg overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Product Details */}
                          <div className="flex-1 min-w-0">
                            <Link
                              href={`/products/${item.productId}`}
                              className="block font-medium text-foreground hover:text-accent transition-colors truncate mb-1"
                            >
                              {item.name}
                            </Link>

                            <div className="flex items-baseline gap-2 mb-3">
                              {item.discountedPrice ? (
                                <>
                                  <span className="text-lg font-bold text-primary">
                                    ₦{item.discountedPrice.toLocaleString()}
                                  </span>
                                  <span className="text-sm text-muted-foreground line-through">
                                    ₦{item.price.toLocaleString()}
                                  </span>
                                </>
                              ) : (
                                <span className="text-lg font-bold text-primary">
                                  ₦{item.price.toLocaleString()}
                                </span>
                              )}
                            </div>

                            {/* Quantity Controls */}
                            <div className="flex items-center gap-3">
                              <div className="inline-flex items-center gap-2 bg-secondary rounded-lg p-1">
                                <button
                                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                  className="p-1 hover:bg-background rounded transition-colors"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="w-4 h-4 text-foreground" />
                                </button>
                                <span className="w-8 text-center text-foreground font-medium">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                  disabled={item.quantity >= item.maxStock}
                                  className="p-1 hover:bg-background rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="w-4 h-4 text-foreground" />
                                </button>
                              </div>
                              <span className="text-xs text-muted-foreground ml-auto">
                                Stock: {item.maxStock}
                              </span>
                            </div>
                          </div>

                          {/* Remove Button */}
                          <div className="flex flex-col items-end justify-between">
                            <button
                              onClick={() => removeItem(item.productId)}
                              className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-destructive"
                              aria-label="Remove from cart"
                            >
                              <X className="w-5 h-5" />
                            </button>
                            <div className="text-right">
                              <div className="text-sm text-muted-foreground">Subtotal</div>
                              <div className="font-bold text-foreground">
                                ₦{((item.discountedPrice || item.price) * item.quantity).toLocaleString()}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Business Subtotal */}
                    <div className="bg-background px-4 py-3 border-t border-border flex justify-between items-center">
                      <span className="text-foreground font-medium">Business Total:</span>
                      <span className="text-lg font-bold text-primary">
                        ₦{businessTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg border border-border p-4 sticky top-20">
                <h3 className="font-semibold text-foreground mb-4">Order Summary</h3>

                <div className="space-y-3 py-3 border-t border-b border-border">
                  <div className="flex justify-between text-foreground">
                    <span>Subtotal</span>
                    <span className="font-medium">₦{totalPrice.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between text-foreground">
                    <span>Delivery</span>
                    <span className="font-medium">To be calculated</span>
                  </div>

                  <div className="flex justify-between text-foreground">
                    <span>Discount</span>
                    <span className="font-medium text-accent">-₦0</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border flex justify-between items-center mb-4">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-primary">
                    ₦{totalPrice.toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={items.length === 0 || isSaving}
                  className="w-full bg-primary text-card py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-3"
                >
                  {isSaving ? 'Processing...' : 'Proceed to Checkout'}
                </button>

                <Link
                  href="/explore"
                  className="block w-full text-center border border-border text-foreground py-3 rounded-lg font-medium hover:bg-secondary transition-colors"
                >
                  Continue Shopping
                </Link>

                {/* Delivery Info */}
                <div className="mt-6 p-3 bg-background rounded-lg">
                  <div className="flex gap-2 mb-3">
                    <Truck className="w-5 h-5 text-accent flex-shrink-0" />
                    <div className="text-sm text-foreground">
                      <p className="font-medium mb-1">Delivery Options</p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• WhatsApp messaging</li>
                        <li>• Pay on Delivery at hub</li>
                        <li>• Free delivery for orders {'>'} ₦10,000</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Info Cards */}
                <div className="mt-4 space-y-2 text-xs text-muted-foreground">
                  <div className="flex gap-2">
                    <span>✓</span>
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex gap-2">
                    <span>✓</span>
                    <span>Protected payments</span>
                  </div>
                  <div className="flex gap-2">
                    <span>✓</span>
                    <span>Easy returns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
