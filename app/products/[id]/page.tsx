'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Heart, Star, Share2, ChevronLeft, ShoppingCart, MapPin, Truck } from 'lucide-react';
import { useCart, CartItem } from '@/contexts/cart-context';
import { useAuth } from '@/contexts/auth-context';

export default function ProductDetail({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { user } = useAuth();
  const { addItem, saveCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('blue');
  const [selectedSize, setSelectedSize] = useState('M');
  const [liked, setLiked] = useState(false);
  const [adding, setAdding] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Mock product data
  const product = {
    id: params.id,
    name: 'Oversized Fit Printed Mesh T-Shirt',
    business: 'Urban Threads Co',
    businessVerified: true,
    price: 2500,
    originalPrice: 3000,
    rating: 4.8,
    reviews: 342,
    description:
      'Premium quality oversized t-shirt made from 100% organic cotton. Perfect for casual wear, gym sessions, or lounging. The oversized fit provides maximum comfort with a trendy look.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1556821552-5ff63b1ba62f?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
    ],
    colors: ['blue', 'black', 'white', 'gray'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    stock: 45,
    deliveryTime: '2-3 days',
    shippingFree: true,
    features: [
      'Premium organic cotton',
      '100% authentic',
      'Easy returns within 7 days',
      'Verified seller',
    ],
    reviews_list: [
      {
        id: 1,
        author: 'Chidi M.',
        rating: 5,
        date: '2 days ago',
        comment: 'Great quality! True to size and very comfortable. Highly recommend!',
      },
      {
        id: 2,
        author: 'Amara K.',
        rating: 4,
        date: '1 week ago',
        comment: 'Good shirt, but a bit loose. Fits like XL even though I ordered M.',
      },
    ],
  };

  const [mainImage, setMainImage] = useState(product.images[0]);

  const handleAddToCart = async () => {
    if (!user) {
      router.push('/auth/login?redirect=' + encodeURIComponent(`/products/${params.id}`));
      return;
    }

    setAdding(true);
    try {
      const cartItem: CartItem = {
        id: `${product.id}-${selectedColor}-${selectedSize}`,
        productId: product.id,
        businessId: 'business-1', // This would come from product data in real app
        name: product.name,
        image: mainImage,
        price: product.originalPrice,
        discountedPrice: product.price,
        quantity,
        maxStock: product.stock,
        businessName: product.business,
      };

      addItem(cartItem);
      await saveCart();

      setToastMessage(`Added ${quantity} item${quantity > 1 ? 's' : ''} to cart!`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      setToastMessage('Failed to add to cart. Please try again.');
      setShowToast(true);
    } finally {
      setAdding(false);
    }
  };

  const handleBuyNow = async () => {
    if (!user) {
      router.push('/auth/login?redirect=' + encodeURIComponent(`/products/${params.id}`));
      return;
    }
    await handleAddToCart();
    setTimeout(() => router.push('/checkout'), 300);
  };

  const colorMap: Record<string, string> = {
    blue: 'bg-blue-500',
    black: 'bg-black',
    white: 'bg-white border border-border',
    gray: 'bg-gray-400',
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 bg-primary text-card px-4 py-3 rounded-lg shadow-lg animate-in slide-in-from-top-2 fade-in">
          <p className="font-medium">{toastMessage}</p>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => router.back()} className="p-2 hover:bg-secondary rounded-lg">
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </button>
          <h1 className="text-xl font-bold text-foreground">Product Details</h1>
          <button className="p-2 hover:bg-secondary rounded-lg">
            <Share2 className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="bg-secondary rounded-lg overflow-hidden aspect-square flex items-center justify-center">
              <img
                src={mainImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    mainImage === img ? 'border-accent' : 'border-border'
                  }`}
                >
                  <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            {/* Title & Business */}
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{product.name}</h1>
              <Link href={`/business/1`} className="text-accent hover:text-accent/80 font-medium mb-3 inline-block">
                {product.business}{product.businessVerified && ' ✓'}
              </Link>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-accent text-accent" />
                  <span className="font-bold text-foreground">{product.rating}</span>
                </div>
                <span className="text-muted-foreground">({product.reviews} reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-primary">₦{product.price.toLocaleString()}</span>
                <span className="text-lg text-muted-foreground line-through">₦{product.originalPrice.toLocaleString()}</span>
                <span className="bg-destructive text-card px-2 py-1 rounded text-sm font-semibold">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{product.stock} in stock</p>
            </div>

            {/* Colors */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">Color</label>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      selectedColor === color ? 'border-foreground' : 'border-border'
                    } ${colorMap[color]}`}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">Size</label>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 rounded-lg border-2 font-medium transition-all ${
                      selectedSize === size
                        ? 'border-accent bg-accent text-card'
                        : 'border-border text-foreground hover:border-accent'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">Quantity</label>
              <div className="flex items-center gap-3 bg-secondary rounded-lg w-fit px-3 py-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-foreground font-bold"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-12 text-center bg-transparent outline-none text-foreground font-semibold"
                  min="1"
                  max={product.stock}
                />
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="text-foreground font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="bg-secondary p-4 rounded-lg space-y-3">
              <div className="flex gap-3">
                <Truck className="w-5 h-5 text-accent flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Free Delivery</p>
                  <p className="text-sm text-muted-foreground">{product.deliveryTime}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Delivery to Hub</p>
                  <p className="text-sm text-muted-foreground">Pick up from nearest hub</p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-3 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={adding}
                className="w-full bg-secondary text-foreground border-2 border-border py-3 rounded-lg font-semibold hover:bg-secondary/80 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                disabled={adding}
                className="w-full bg-primary text-card py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                Buy Now
              </button>
              <button
                onClick={() => setLiked(!liked)}
                className="w-full border-2 border-border text-foreground py-3 rounded-lg font-semibold hover:bg-secondary transition-colors"
              >
                <Heart className={`w-5 h-5 inline mr-2 ${liked ? 'fill-destructive text-destructive' : ''}`} />
                Save for Later
              </button>
            </div>
          </div>
        </div>

        {/* Description & Features */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Description */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-foreground mb-4">About this product</h2>
            <p className="text-foreground mb-6 leading-relaxed">{product.description}</p>

            <h3 className="text-lg font-bold text-foreground mb-3">Features</h3>
            <ul className="space-y-2">
              {product.features.map((feature, idx) => (
                <li key={idx} className="flex gap-3 items-start">
                  <span className="text-accent text-lg mt-0.5">✓</span>
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Info */}
          <div>
            <div className="bg-card border border-border rounded-lg p-4 space-y-3">
              <div>
                <p className="text-xs text-muted-foreground mb-1">SELLER INFORMATION</p>
                <p className="font-semibold text-foreground">{product.business}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">SELLER RATING</p>
                <p className="font-semibold text-foreground">{product.rating} / 5.0</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">RESPONSE TIME</p>
                <p className="font-semibold text-foreground">Usually within 1 hour</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Customer Reviews</h2>

          {/* Review Stats */}
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6 pb-6 border-b border-border">
              <div className="text-center">
                <p className="text-4xl font-bold text-foreground">{product.rating}</p>
                <div className="flex gap-1 justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-accent text-accent' : 'text-border'}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-2">Based on {product.reviews} reviews</p>
              </div>
            </div>
          </div>

          {/* Individual Reviews */}
          <div className="space-y-4">
            {product.reviews_list.map((review) => (
              <div key={review.id} className="border-b border-border pb-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-foreground">{review.author}</p>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < review.rating ? 'fill-accent text-accent' : 'text-border'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{review.date}</p>
                </div>
                <p className="text-foreground">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
