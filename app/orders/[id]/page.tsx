'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, MapPin, Phone, MessageCircle, CheckCircle, Clock, Truck, Package } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { orderService } from '@/lib/firebase-services';

interface Order {
  id: string;
  items: any[];
  totalAmount: number;
  deliveryMethod: 'whatsapp' | 'pod';
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: number;
  updatedAt: number;
  deliveryAddress?: any;
  hubId?: string;
}

const ORDER_STATUSES = [
  { id: 'pending', label: 'Order Placed', icon: Package },
  { id: 'confirmed', label: 'Confirmed', icon: CheckCircle },
  { id: 'processing', label: 'Processing', icon: Clock },
  { id: 'shipped', label: 'Shipped', icon: Truck },
  { id: 'delivered', label: 'Delivered', icon: CheckCircle },
];

const MOCK_HUBS: Record<string, any> = {
  'hub-1': {
    name: 'Lekki Hub',
    address: 'Plot 45, Admiralty Road, Lekki, Lagos',
    phone: '+234 801 234 5678',
  },
  'hub-2': {
    name: 'VI Hub',
    address: '123 Okonkwo Street, Victoria Island, Lagos',
    phone: '+234 802 345 6789',
  },
  'hub-3': {
    name: 'Ikoyi Hub',
    address: '456 Bourdillon Road, Ikoyi, Lagos',
    phone: '+234 803 456 7890',
  },
};

export default function OrderTrackingPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    const loadOrder = async () => {
      try {
        setLoading(true);
        const orderData = await orderService.getOrder(params.id);
        if (!orderData) {
          setError('Order not found');
          return;
        }
        setOrder(orderData as Order);
      } catch (err) {
        console.error('Failed to load order:', err);
        setError('Failed to load order details');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      loadOrder();
    }
  }, [params.id, user]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-border border-t-accent animate-spin mx-auto mb-4"></div>
          <p className="text-foreground">Loading order...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-40 bg-card border-b border-border">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
            <button onClick={() => router.back()} className="p-2 hover:bg-secondary rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <h1 className="text-2xl font-bold text-foreground">Order Details</h1>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-card rounded-lg border border-border p-8 text-center">
            <p className="text-foreground mb-4">{error || 'Order not found'}</p>
            <Link href="/buyer" className="text-accent hover:text-accent/80 font-medium">
              Go back to dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentStatusIndex = ORDER_STATUSES.findIndex((s) => s.id === order.status);
  const hub = order.hubId ? MOCK_HUBS[order.hubId] : null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => router.back()} className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Order #</h1>
            <p className="text-sm text-muted-foreground">{order.id.slice(0, 8).toUpperCase()}</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Status Timeline */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">Order Status</h2>

          <div className="space-y-4">
            {ORDER_STATUSES.map((status, index) => {
              const isCompleted = index <= currentStatusIndex;
              const isCurrent = index === currentStatusIndex;
              const Icon = status.icon;

              return (
                <div key={status.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                        isCompleted
                          ? 'bg-accent text-card'
                          : 'bg-border text-muted-foreground'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : (
                        <span className="text-sm">{index + 1}</span>
                      )}
                    </div>
                    {index < ORDER_STATUSES.length - 1 && (
                      <div
                        className={`w-1 h-12 ${
                          index < currentStatusIndex ? 'bg-accent' : 'bg-border'
                        }`}
                      ></div>
                    )}
                  </div>

                  <div className={`pb-4 ${index === ORDER_STATUSES.length - 1 ? '' : 'border-b border-border'}`}>
                    <p className={`font-semibold ${isCurrent ? 'text-accent' : isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {status.label}
                    </p>
                    {isCurrent && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {order.status === 'pending' && 'Waiting for confirmation from seller'}
                        {order.status === 'confirmed' && 'Your order has been confirmed'}
                        {order.status === 'processing' && 'We are preparing your order'}
                        {order.status === 'shipped' && 'Your order is on its way'}
                        {order.status === 'delivered' && 'Your order has been delivered'}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Items */}
          <div className="lg:col-span-2 space-y-6">
            {/* Items */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Order Items</h2>

              <div className="space-y-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex gap-4 pb-4 border-b border-border last:border-0">
                    <div className="w-16 h-16 bg-secondary rounded-lg flex-shrink-0 flex items-center justify-center">
                      <Package className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground mb-2">
                        Qty: {item.quantity}
                      </p>
                      <div className="flex justify-between">
                        <span className="text-sm text-foreground">
                          ₦{item.price.toLocaleString()}
                        </span>
                        <span className="font-semibold text-primary">
                          ₦{(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Details */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Delivery Information</h2>

              {order.deliveryMethod === 'whatsapp' ? (
                <div className="space-y-4">
                  <div className="p-4 bg-background rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">DELIVERY ADDRESS</p>
                    <div className="space-y-2">
                      <div className="flex gap-2 items-start">
                        <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-foreground">{order.deliveryAddress?.name}</p>
                          <p className="text-sm text-muted-foreground">{order.deliveryAddress?.address}</p>
                          <p className="text-sm text-muted-foreground">{order.deliveryAddress?.city}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-background rounded-lg">
                    <p className="text-xs text-muted-foreground mb-2">CONTACT</p>
                    <div className="flex items-center gap-2 text-foreground mb-3">
                      <Phone className="w-4 h-4 text-accent" />
                      <span>{order.deliveryAddress?.phone}</span>
                    </div>
                    <a
                      href={`https://wa.me/${order.deliveryAddress?.phone.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Message on WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 bg-background rounded-lg">
                    <p className="text-xs text-muted-foreground mb-3">HUB LOCATION</p>
                    <div className="space-y-2">
                      <div className="flex gap-2 items-start">
                        <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-foreground">{hub?.name}</p>
                          <p className="text-sm text-muted-foreground">{hub?.address}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-background rounded-lg">
                    <p className="text-xs text-muted-foreground mb-2">HUB CONTACT</p>
                    <a
                      href={`tel:${hub?.phone}`}
                      className="flex items-center gap-2 text-accent hover:text-accent/80 font-medium mb-3"
                    >
                      <Phone className="w-4 h-4" />
                      {hub?.phone}
                    </a>
                    <p className="text-sm text-foreground bg-blue-50 border border-blue-200 rounded p-3">
                      📦 Your order will be ready for pickup within 24-48 hours. Please bring a valid ID when picking up.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg border border-border p-4 sticky top-20 space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-2">ORDER TOTAL</p>
                <p className="text-2xl font-bold text-primary">₦{order.totalAmount.toLocaleString()}</p>
              </div>

              <div className="pt-4 border-t border-border space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">₦{order.totalAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="text-foreground">Free</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1">ORDER DATE</p>
                <p className="text-sm text-foreground">
                  {new Date(order.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1">DELIVERY METHOD</p>
                <p className="text-sm text-foreground capitalize">
                  {order.deliveryMethod === 'whatsapp' ? 'WhatsApp' : 'Hub Pickup'}
                </p>
              </div>

              <Link
                href="/explore"
                className="w-full block text-center bg-accent text-card py-2 rounded-lg font-medium hover:bg-accent/90 transition-colors text-sm"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
