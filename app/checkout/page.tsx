'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  MessageCircle,
  MapPin,
  CreditCard,
  Phone,
  Mail,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { useCart } from '@/contexts/cart-context';
import { useAuth } from '@/contexts/auth-context';
import { orderService } from '@/lib/firebase-services';

interface DeliveryAddress {
  name: string;
  phone: string;
  address: string;
  city: string;
}

interface OrderData {
  items: any[];
  totalAmount: number;
  deliveryMethod: 'whatsapp' | 'pod';
  deliveryAddress?: DeliveryAddress;
  hubId?: string;
  status: 'pending';
}

const MOCK_HUBS = [
  {
    id: 'hub-1',
    name: 'Lekki Hub',
    address: 'Plot 45, Admiralty Road, Lekki, Lagos',
    city: 'Lagos',
    phone: '+234 801 234 5678',
    operatingHours: '8:00 AM - 8:00 PM',
  },
  {
    id: 'hub-2',
    name: 'VI Hub',
    address: '123 Okonkwo Street, Victoria Island, Lagos',
    city: 'Lagos',
    phone: '+234 802 345 6789',
    operatingHours: '8:00 AM - 8:00 PM',
  },
  {
    id: 'hub-3',
    name: 'Ikoyi Hub',
    address: '456 Bourdillon Road, Ikoyi, Lagos',
    city: 'Lagos',
    phone: '+234 803 456 7890',
    operatingHours: '8:00 AM - 8:00 PM',
  },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { items, totalPrice, clearCart, saveCart, getItemsByBusiness } = useCart();
  const [step, setStep] = useState<'delivery' | 'summary' | 'success'>('delivery');
  const [deliveryMethod, setDeliveryMethod] = useState<'whatsapp' | 'pod'>('whatsapp');
  const [selectedHub, setSelectedHub] = useState<(typeof MOCK_HUBS)[0] | null>(null);
  const [deliveryAddress, setDeliveryAddress] = useState<DeliveryAddress>({
    name: '',
    phone: '',
    address: '',
    city: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderStatus, setOrderStatus] = useState<'pending' | 'error'>('pending');
  const [orderId, setOrderId] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login?redirect=/checkout');
    }
    if (items.length === 0 && !authLoading) {
      router.push('/cart');
    }
  }, [user, authLoading, router, items.length]);

  const handleAddressChange = (field: keyof DeliveryAddress, value: string) => {
    setDeliveryAddress((prev) => ({ ...prev, [field]: value }));
  };

  const handleDeliveryMethodChange = (method: 'whatsapp' | 'pod') => {
    setDeliveryMethod(method);
    setSelectedHub(null);
  };

  const handleProceedToSummary = () => {
    if (deliveryMethod === 'whatsapp') {
      if (!deliveryAddress.name || !deliveryAddress.phone || !deliveryAddress.address) {
        setErrorMessage('Please fill in all delivery address fields');
        return;
      }
    } else if (deliveryMethod === 'pod') {
      if (!selectedHub) {
        setErrorMessage('Please select a hub');
        return;
      }
    }
    setErrorMessage('');
    setStep('summary');
  };

  const handlePlaceOrder = async () => {
    try {
      setIsProcessing(true);
      setOrderStatus('pending');

      if (!user) {
        setErrorMessage('User not authenticated');
        setOrderStatus('error');
        return;
      }

      // Group items by business
      const businessGroups: { [key: string]: any[] } = {};
      items.forEach((item) => {
        if (!businessGroups[item.businessId]) {
          businessGroups[item.businessId] = [];
        }
        businessGroups[item.businessId].push({
          productId: item.productId,
          name: item.name,
          quantity: item.quantity,
          price: item.discountedPrice || item.price,
          totalPrice: (item.discountedPrice || item.price) * item.quantity,
        });
      });

      // Create order
      const orderData: OrderData = {
        items: items.map((item) => ({
          productId: item.productId,
          businessId: item.businessId,
          name: item.name,
          quantity: item.quantity,
          price: item.discountedPrice || item.price,
        })),
        totalAmount: totalPrice,
        deliveryMethod,
        ...(deliveryMethod === 'whatsapp' && { deliveryAddress }),
        ...(deliveryMethod === 'pod' && { hubId: selectedHub?.id }),
        status: 'pending',
      };

      const newOrderId = await orderService.createOrder(user.uid, orderData);
      setOrderId(newOrderId);
      await clearCart();
      await saveCart();
      setStep('success');
    } catch (error) {
      console.error('Failed to place order:', error);
      setErrorMessage(error instanceof Error ? error.message : 'Failed to place order');
      setOrderStatus('error');
    } finally {
      setIsProcessing(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-border border-t-accent animate-spin mx-auto mb-4"></div>
          <p className="text-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => (step === 'delivery' ? router.back() : setStep('delivery'))}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-2xl font-bold text-foreground">Checkout</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Progress Indicator */}
        <div className="mb-8 flex items-center justify-between">
          <div
            className={`flex flex-col items-center gap-2 ${
              step === 'delivery' || step === 'summary' || step === 'success'
                ? 'text-accent'
                : 'text-muted-foreground'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-accent text-card flex items-center justify-center font-bold">
              1
            </div>
            <span className="text-xs font-medium">Delivery</span>
          </div>

          <div className={`flex-1 h-1 mx-2 rounded ${
            step === 'summary' || step === 'success' ? 'bg-accent' : 'bg-border'
          }`}></div>

          <div
            className={`flex flex-col items-center gap-2 ${
              step === 'summary' || step === 'success' ? 'text-accent' : 'text-muted-foreground'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step === 'summary' || step === 'success'
                  ? 'bg-accent text-card'
                  : 'bg-border text-muted-foreground'
              }`}
            >
              2
            </div>
            <span className="text-xs font-medium">Summary</span>
          </div>

          <div className={`flex-1 h-1 mx-2 rounded ${step === 'success' ? 'bg-accent' : 'bg-border'}`}></div>

          <div
            className={`flex flex-col items-center gap-2 ${
              step === 'success' ? 'text-accent' : 'text-muted-foreground'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step === 'success'
                  ? 'bg-accent text-card'
                  : 'bg-border text-muted-foreground'
              }`}
            >
              3
            </div>
            <span className="text-xs font-medium">Complete</span>
          </div>
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="mb-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
            <p className="text-destructive text-sm">{errorMessage}</p>
          </div>
        )}

        {/* Delivery Step */}
        {step === 'delivery' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Delivery Method Selection */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Delivery Method</h2>

                <div className="space-y-3">
                  {/* WhatsApp Option */}
                  <label className="flex items-start gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-background transition-colors">
                    <input
                      type="radio"
                      name="delivery"
                      value="whatsapp"
                      checked={deliveryMethod === 'whatsapp'}
                      onChange={() => handleDeliveryMethodChange('whatsapp')}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <MessageCircle className="w-5 h-5 text-green-500" />
                        <span className="font-medium text-foreground">WhatsApp Delivery</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        We&apos;ll contact you via WhatsApp to finalize delivery details
                      </p>
                    </div>
                  </label>

                  {/* Pay on Delivery Option */}
                  <label className="flex items-start gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-background transition-colors">
                    <input
                      type="radio"
                      name="delivery"
                      value="pod"
                      checked={deliveryMethod === 'pod'}
                      onChange={() => handleDeliveryMethodChange('pod')}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin className="w-5 h-5 text-blue-500" />
                        <span className="font-medium text-foreground">Pick up at Hub</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Pick up your order at a Vendora hub and pay in cash
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Conditional Form */}
              {deliveryMethod === 'whatsapp' && (
                <div className="bg-card rounded-lg border border-border p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4">Delivery Address</h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={deliveryAddress.name}
                        onChange={(e) => handleAddressChange('name', e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={deliveryAddress.phone}
                        onChange={(e) => handleAddressChange('phone', e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground"
                        placeholder="+234 801 234 5678"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Delivery Address
                      </label>
                      <textarea
                        value={deliveryAddress.address}
                        onChange={(e) => handleAddressChange('address', e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground resize-none"
                        rows={3}
                        placeholder="Street address, apartment number, landmarks..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        City/LGA
                      </label>
                      <input
                        type="text"
                        value={deliveryAddress.city}
                        onChange={(e) => handleAddressChange('city', e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground"
                        placeholder="Lagos"
                      />
                    </div>
                  </div>
                </div>
              )}

              {deliveryMethod === 'pod' && (
                <div className="bg-card rounded-lg border border-border p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4">Select a Hub</h2>

                  <div className="space-y-3">
                    {MOCK_HUBS.map((hub) => (
                      <label
                        key={hub.id}
                        className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedHub?.id === hub.id
                            ? 'border-accent bg-accent/5'
                            : 'border-border hover:border-accent/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="hub"
                          value={hub.id}
                          checked={selectedHub?.id === hub.id}
                          onChange={() => setSelectedHub(hub)}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="font-medium text-foreground mb-1">{hub.name}</div>
                          <div className="text-sm text-muted-foreground space-y-1">
                            <div className="flex items-start gap-2">
                              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                              <span>{hub.address}</span>
                            </div>
                            <div className="flex items-center gap-2 ml-6">
                              <Phone className="w-4 h-4" />
                              <span>{hub.phone}</span>
                            </div>
                            <div className="ml-6 text-xs">Hours: {hub.operatingHours}</div>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg border border-border p-4 sticky top-20">
                <h3 className="font-semibold text-foreground mb-4">Order Summary</h3>

                <div className="space-y-2 py-3 border-t border-b border-border mb-4">
                  <div className="flex justify-between text-sm text-foreground">
                    <span>{items.length} item{items.length !== 1 ? 's' : ''}</span>
                    <span className="font-medium">₦{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-foreground">
                    <span>Delivery</span>
                    <span className="font-medium">TBD</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-xl font-bold text-primary">₦{totalPrice.toLocaleString()}</span>
                </div>

                <button
                  onClick={handleProceedToSummary}
                  className="w-full bg-primary text-card py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Review Order
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Summary Step */}
        {step === 'summary' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Order Items */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Order Items</h2>

                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.productId} className="flex gap-4 pb-4 border-b border-border last:border-0">
                      <div className="w-16 h-16 bg-secondary rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground mb-1">{item.name}</p>
                        <p className="text-sm text-muted-foreground mb-2">{item.businessName}</p>
                        <div className="flex justify-between">
                          <span className="text-sm text-foreground">
                            ₦{(item.discountedPrice || item.price).toLocaleString()} × {item.quantity}
                          </span>
                          <span className="font-semibold text-primary">
                            ₦{((item.discountedPrice || item.price) * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Details */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Delivery Details</h2>

                {deliveryMethod === 'whatsapp' ? (
                  <div className="space-y-2 text-foreground">
                    <div className="flex gap-2">
                      <span className="font-medium w-24">Name:</span>
                      <span>{deliveryAddress.name}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-medium w-24">Phone:</span>
                      <span>{deliveryAddress.phone}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-medium w-24">Address:</span>
                      <span>{deliveryAddress.address}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-medium w-24">City:</span>
                      <span>{deliveryAddress.city}</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="p-3 bg-background rounded-lg">
                      <p className="font-medium text-foreground mb-1">{selectedHub?.name}</p>
                      <p className="text-sm text-muted-foreground mb-2">{selectedHub?.address}</p>
                      <div className="flex items-center gap-2 text-sm text-foreground">
                        <Phone className="w-4 h-4" />
                        {selectedHub?.phone}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Final Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg border border-border p-4 sticky top-20">
                <h3 className="font-semibold text-foreground mb-4">Order Total</h3>

                <div className="space-y-2 py-3 border-t border-b border-border mb-4">
                  <div className="flex justify-between text-sm text-foreground">
                    <span>Subtotal</span>
                    <span className="font-medium">₦{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-foreground">
                    <span>Delivery</span>
                    <span className="font-medium">Free</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-primary">₦{totalPrice.toLocaleString()}</span>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="w-full bg-primary text-card py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? 'Processing...' : 'Place Order'}
                </button>

                <button
                  onClick={() => setStep('delivery')}
                  disabled={isProcessing}
                  className="w-full mt-2 border border-border text-foreground py-2 rounded-lg font-medium hover:bg-secondary transition-colors disabled:opacity-50"
                >
                  Back
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Success Step */}
        {step === 'success' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-lg border border-border p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>

              <h2 className="text-3xl font-bold text-foreground mb-2">Order Confirmed!</h2>
              <p className="text-muted-foreground mb-6">
                Your order has been successfully placed. Your order ID is:
              </p>

              <div className="bg-background rounded-lg p-4 mb-6 font-mono font-bold text-lg text-primary">
                #{orderId.slice(0, 8).toUpperCase()}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
                <p className="text-sm text-blue-900">
                  {deliveryMethod === 'whatsapp'
                    ? '💬 We will contact you via WhatsApp shortly to confirm your delivery details.'
                    : '📍 Your order will be ready for pickup at the selected hub within 24-48 hours.'}
                </p>
              </div>

              <div className="space-y-2 mb-6">
                <Link
                  href={`/orders/${orderId}`}
                  className="block w-full bg-primary text-card py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Track Order
                </Link>
                <Link
                  href="/explore"
                  className="block w-full border border-border text-foreground py-3 rounded-lg font-medium hover:bg-secondary transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>

              <p className="text-sm text-muted-foreground">
                A confirmation email has been sent to your registered email address.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
