// User roles
export type UserRole = 'buyer' | 'business' | 'skilled_worker' | 'hub_staff';

// User model
export interface User {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  phone?: string;
  profileImage?: string;
  createdAt: number;
  updatedAt: number;
}

// Buyer profile
export interface BuyerProfile extends User {
  role: 'buyer';
  addresses: Address[];
  favoriteBusinesses: string[]; // business IDs
  paymentMethods: PaymentMethod[];
  preferences: BuyerPreferences;
}

// Business profile
export interface BusinessProfile extends User {
  role: 'business';
  businessName: string;
  businessImage?: string;
  description: string;
  category: string; // e.g., "Fashion", "Electronics", "Food"
  verified: boolean;
  verificationTier: 'unverified' | 'bronze' | 'silver' | 'gold';
  location: Location;
  operatingHours: OperatingHours;
  phone: string;
  email: string;
  whatsappNumber?: string;
  totalOrders: number;
  averageRating: number;
  hub?: string; // hub ID if using hub for fulfillment
}

// Skilled Worker profile
export interface SkilledWorkerProfile extends User {
  role: 'skilled_worker';
  skills: string[];
  bio: string;
  rating: number;
  reviews: number;
  verified: boolean;
  location: Location;
  serviceRadius: number; // in km
  availabilityStatus: 'available' | 'busy' | 'offline';
  hub?: string; // assigned hub ID
}

// Hub staff profile
export interface HubStaffProfile extends User {
  role: 'hub_staff';
  hubId: string;
  permissions: string[];
}

// Address model
export interface Address {
  id: string;
  label: string; // "Home", "Work", etc.
  street: string;
  city: string;
  state: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  isDefault: boolean;
}

// Location model
export interface Location {
  latitude: number;
  longitude: number;
  address: string;
  city: string;
  state: string;
}

// Payment method
export interface PaymentMethod {
  id: string;
  type: 'card' | 'bank_transfer' | 'wallet';
  isDefault: boolean;
}

// Buyer preferences
export interface BuyerPreferences {
  notificationsEnabled: boolean;
  emailUpdates: boolean;
  showOnlineStatus: boolean;
}

// Operating hours
export interface OperatingHours {
  monday: TimeRange;
  tuesday: TimeRange;
  wednesday: TimeRange;
  thursday: TimeRange;
  friday: TimeRange;
  saturday: TimeRange;
  sunday: TimeRange;
}

export interface TimeRange {
  open: string; // "09:00"
  close: string; // "18:00"
  closed: boolean;
}

// Product model
export interface Product {
  id: string;
  businessId: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  images: string[]; // URLs
  colors?: string[];
  sizes?: string[];
  stock: number;
  rating: number;
  reviews: number;
  createdAt: number;
  updatedAt: number;
}

// Cart item
export interface CartItem {
  productId: string;
  businessId: string;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

// Cart model
export interface Cart {
  id: string;
  userId: string;
  items: CartItem[];
  createdAt: number;
  updatedAt: number;
}

// Order item
export interface OrderItem {
  productId: string;
  productName: string;
  businessId: string;
  businessName: string;
  price: number;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  image: string;
}

// Order model
export interface Order {
  id: string;
  buyerId: string;
  items: OrderItem[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'processing' | 'in_transit' | 'delivered' | 'cancelled';
  paymentMethod: 'whatsapp' | 'pay_on_delivery' | 'card';
  paymentStatus: 'pending' | 'completed' | 'failed';
  deliveryAddress: Address;
  hubId?: string; // if using hub for delivery
  trackingNumber?: string;
  estimatedDelivery?: number;
  actualDelivery?: number;
  paymentProofUrl?: string;
  notes?: string;
  createdAt: number;
  updatedAt: number;
}

// Review model
export interface Review {
  id: string;
  productId?: string;
  businessId?: string;
  buyerId: string;
  rating: number;
  comment: string;
  images?: string[];
  createdAt: number;
}

// Hub model
export interface Hub {
  id: string;
  name: string;
  location: Location;
  phone: string;
  email: string;
  manager: string; // user ID
  operatingHours: OperatingHours;
  capacity: number;
  currentLoad: number;
  services: string[]; // "delivery", "payment", "order_processing"
  createdAt: number;
}

// Favorite model
export interface Favorite {
  id: string;
  userId: string;
  businessId: string;
  createdAt: number;
}
