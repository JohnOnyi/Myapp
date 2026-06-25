import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  getDocs,
  addDoc,
  QueryConstraint,
  QueryFieldFilterConstraint,
} from 'firebase/firestore';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { db, auth } from './firebase';
import {
  User,
  BuyerProfile,
  BusinessProfile,
  SkilledWorkerProfile,
  Product,
  Cart,
  Order,
  Review,
} from './models';

// ============ AUTHENTICATION SERVICES ============

export const authService = {
  async register(email: string, password: string, displayName: string, role: string) {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Create user profile in Firestore
    const userDoc: User = {
      id: user.uid,
      email,
      displayName,
      role: role as any,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    await setDoc(doc(db, 'users', user.uid), userDoc);

    // Create role-specific profile
    if (role === 'buyer') {
      const buyerProfile: BuyerProfile = {
        ...userDoc,
        role: 'buyer',
        addresses: [],
        favoriteBusinesses: [],
        paymentMethods: [],
        preferences: {
          notificationsEnabled: true,
          emailUpdates: true,
          showOnlineStatus: false,
        },
      };
      await setDoc(doc(db, 'buyers', user.uid), buyerProfile);
    } else if (role === 'business') {
      const businessProfile: BusinessProfile = {
        ...userDoc,
        role: 'business',
        businessName: '',
        description: '',
        category: '',
        verified: false,
        verificationTier: 'unverified',
        location: { latitude: 0, longitude: 0, address: '', city: '', state: '' },
        operatingHours: {
          monday: { open: '09:00', close: '18:00', closed: false },
          tuesday: { open: '09:00', close: '18:00', closed: false },
          wednesday: { open: '09:00', close: '18:00', closed: false },
          thursday: { open: '09:00', close: '18:00', closed: false },
          friday: { open: '09:00', close: '18:00', closed: false },
          saturday: { open: '09:00', close: '18:00', closed: false },
          sunday: { open: '09:00', close: '18:00', closed: true },
        },
        phone: '',
        email,
        totalOrders: 0,
        averageRating: 0,
      };
      await setDoc(doc(db, 'businesses', user.uid), businessProfile);
    }

    return user;
  },

  async login(email: string, password: string) {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  },

  async logout() {
    await signOut(auth);
  },

  onAuthStateChanged(callback: (user: FirebaseUser | null) => void) {
    return onAuthStateChanged(auth, callback);
  },
};

// ============ USER SERVICES ============

export const userService = {
  async getUser(userId: string) {
    const docSnap = await getDoc(doc(db, 'users', userId));
    return docSnap.exists() ? docSnap.data() : null;
  },

  async updateUser(userId: string, updates: Partial<User>) {
    await updateDoc(doc(db, 'users', userId), {
      ...updates,
      updatedAt: Date.now(),
    });
  },

  async getUserByRole(userId: string, role: string) {
    const collection_name = role === 'buyer' ? 'buyers' : role === 'business' ? 'businesses' : 'skilled_workers';
    const docSnap = await getDoc(doc(db, collection_name, userId));
    return docSnap.exists() ? docSnap.data() : null;
  },
};

// ============ PRODUCT SERVICES ============

export const productService = {
  async getProduct(productId: string) {
    const docSnap = await getDoc(doc(db, 'products', productId));
    return docSnap.exists() ? docSnap.data() : null;
  },

  async getProductsByBusiness(businessId: string) {
    const q = query(collection(db, 'products'), where('businessId', '==', businessId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },

  async createProduct(businessId: string, productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) {
    const docRef = await addDoc(collection(db, 'products'), {
      ...productData,
      businessId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    return docRef.id;
  },

  async updateProduct(productId: string, updates: Partial<Product>) {
    await updateDoc(doc(db, 'products', productId), {
      ...updates,
      updatedAt: Date.now(),
    });
  },

  async searchProducts(category?: string, searchTerm?: string) {
    let constraints: QueryFieldFilterConstraint[] = [];

    if (category) {
      constraints.push(where('category', '==', category));
    }

    const q = query(collection(db, 'products'), ...(constraints as QueryConstraint[]));
    const querySnapshot = await getDocs(q);
    let results = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    // Client-side search for searchTerm
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      results = results.filter((product: any) => product.name.toLowerCase().includes(term) || product.description.toLowerCase().includes(term));
    }

    return results;
  },
};

// ============ CART SERVICES ============

export const cartService = {
  async getCart(userId: string) {
    const docSnap = await getDoc(doc(db, 'carts', userId));
    return docSnap.exists()
      ? docSnap.data()
      : {
          id: userId,
          userId,
          items: [],
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
  },

  async updateCart(userId: string, items: any[]) {
    await setDoc(doc(db, 'carts', userId), {
      id: userId,
      userId,
      items,
      updatedAt: Date.now(),
    });
  },

  async clearCart(userId: string) {
    await setDoc(
      doc(db, 'carts', userId),
      {
        items: [],
        updatedAt: Date.now(),
      },
      { merge: true }
    );
  },
};

// ============ ORDER SERVICES ============

export const orderService = {
  async createOrder(buyerId: string, orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) {
    const docRef = await addDoc(collection(db, 'orders'), {
      ...orderData,
      buyerId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    return docRef.id;
  },

  async getOrder(orderId: string) {
    const docSnap = await getDoc(doc(db, 'orders', orderId));
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  },

  async getOrdersByBuyer(buyerId: string) {
    const q = query(collection(db, 'orders'), where('buyerId', '==', buyerId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },

  async getOrdersByBusiness(businessId: string) {
    const q = query(collection(db, 'orders'), where('items', 'array-contains', { businessId }));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },

  async updateOrder(orderId: string, updates: Partial<Order>) {
    await updateDoc(doc(db, 'orders', orderId), {
      ...updates,
      updatedAt: Date.now(),
    });
  },
};

// ============ REVIEW SERVICES ============

export const reviewService = {
  async createReview(reviewData: Omit<Review, 'id' | 'createdAt'>) {
    const docRef = await addDoc(collection(db, 'reviews'), {
      ...reviewData,
      createdAt: Date.now(),
    });
    return docRef.id;
  },

  async getReviewsByProduct(productId: string) {
    const q = query(collection(db, 'reviews'), where('productId', '==', productId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },

  async getReviewsByBusiness(businessId: string) {
    const q = query(collection(db, 'reviews'), where('businessId', '==', businessId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },
};
