# Vendora Implementation Guide

## Project Overview

Vendora is a comprehensive mobile-first e-commerce marketplace platform built with Next.js 16, Firebase/Firestore, and Tailwind CSS. It supports multiple user types (buyers, businesses, skilled workers, hub staff) with distinct dashboards and features.

## Architecture

### Tech Stack
- **Frontend**: Next.js 16 (App Router), React 19.2, Tailwind CSS v4
- **Backend**: Firebase Authentication, Firestore NoSQL Database, Firebase Storage
- **Design System**: Custom color palette (Cream background, Black primary, Sky-blue accents, Deep purple branding)
- **Package Manager**: pnpm

### Database Schema (Firestore Collections)

```
- users
  ├── id (document ID)
  ├── email
  ├── displayName
  ├── role (buyer | business | skilled_worker | hub_staff)
  ├── createdAt
  └── updatedAt

- buyers
  ├── id (user ID)
  ├── addresses (array)
  ├── favoriteBusinesses (array of business IDs)
  ├── paymentMethods (array)
  └── preferences

- businesses
  ├── id (user ID)
  ├── businessName
  ├── category
  ├── location
  ├── verified (boolean)
  ├── verificationTier (unverified | bronze | silver | gold)
  ├── operatingHours
  ├── totalOrders
  └── averageRating

- products
  ├── id (document ID)
  ├── businessId
  ├── name
  ├── price
  ├── discountPrice (optional)
  ├── category
  ├── images (array of URLs)
  ├── stock
  ├── rating
  ├── reviews
  └── createdAt/updatedAt

- orders
  ├── id (document ID)
  ├── buyerId
  ├── items (array of order items)
  ├── totalPrice
  ├── status (pending | confirmed | processing | in_transit | delivered | cancelled)
  ├── paymentMethod (whatsapp | pay_on_delivery | card)
  ├── paymentStatus
  ├── deliveryAddress
  ├── hubId (optional)
  ├── trackingNumber (optional)
  └── createdAt/updatedAt

- carts
  ├── id (user ID)
  ├── userId
  ├── items (array of cart items)
  └── updatedAt

- reviews
  ├── id (document ID)
  ├── productId/businessId
  ├── buyerId
  ├── rating
  ├── comment
  └── createdAt

- hubs
  ├── id (document ID)
  ├── name
  ├── location
  ├── manager
  ├── operatingHours
  ├── capacity
  └── services

- favorites
  ├── id (document ID)
  ├── userId
  ├── businessId
  └── createdAt
```

## File Structure

```
/vercel/share/v0-project/
├── app/
│   ├── layout.tsx                 # Root layout with metadata
│   ├── globals.css                # Vendora design system
│   ├── page.tsx                   # Home page (landing)
│   ├── auth/
│   │   ├── register/page.tsx      # Role-based registration
│   │   └── login/page.tsx         # Login page
│   ├── buyer/
│   │   ├── page.tsx               # Buyer dashboard
│   │   ├── onboarding/page.tsx    # Buyer onboarding
│   │   ├── favorites/page.tsx     # (TODO) Saved items
│   │   ├── orders/page.tsx        # (TODO) Order history
│   │   ├── addresses/page.tsx     # (TODO) Saved addresses
│   │   └── settings/page.tsx      # (TODO) Preferences
│   ├── explore/page.tsx           # Browse products & businesses
│   ├── products/
│   │   └── [id]/page.tsx          # (TODO) Product detail page
│   ├── business/
│   │   └── [id]/page.tsx          # (TODO) Business profile
│   ├── orders/
│   │   └── [id]/page.tsx          # (TODO) Order tracking
│   ├── api/
│   │   └── users/[userId]/route.ts   # User API endpoints
│   └── (other routes)
│
├── lib/
│   ├── firebase.ts                # Firebase config & initialization
│   ├── firebase-services.ts       # API service layer
│   ├── models.ts                  # TypeScript interfaces & types
│   └── utils.ts                   # Utility functions
│
├── contexts/
│   └── auth-context.tsx           # Authentication context & hooks
│
├── components/
│   ├── ui/                        # shadcn/ui components
│   └── (custom components)        # (TODO) Reusable components
│
├── public/
│   └── (static assets)
│
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── next.config.mjs                # Next.js config
├── tailwind.config.js             # Tailwind config
└── components.json                # shadcn/ui config
```

## Implemented Features

### ✅ Core Features (Complete)
- **Authentication System**
  - Role-based registration (buyer, business, skilled_worker)
  - Email/password login
  - Firebase Authentication integration

- **Design System**
  - Cream background (#F5F1ED)
  - Black primary CTAs
  - Sky-blue accents (#A5D8FF)
  - Deep purple branding
  - Mobile-first responsive design
  - Tailwind CSS v4 with custom theme

- **Home Page**
  - Hero section with CTA
  - Category browsing
  - Featured products grid
  - Featured businesses carousel
  - Call-to-action for sellers
  - Footer with links

- **Buyer Features**
  - Buyer dashboard with stats
  - Order history view
  - Favorite businesses list
  - Explore/browse page with filters
  - Product & business filtering
  - Search functionality
  - Buyer onboarding flow

- **Authentication Pages**
  - Registration with role selection
  - Login page
  - User context provider

### 🚧 In Progress / Planned

#### Buyer Features (Next)
- [ ] Product detail page with variants
- [ ] Shopping cart system
- [ ] Checkout flow
- [ ] Order tracking with real-time updates
- [ ] Payment integration (Stripe/WhatsApp/Pay-on-Delivery)
- [ ] Reviews and ratings
- [ ] Address management
- [ ] Saved favorites
- [ ] Notification center

#### Business Features
- [ ] Business registration & onboarding
- [ ] Product management dashboard
- [ ] Business analytics & reports
- [ ] Order management
- [ ] Business profile & settings
- [ ] Inventory tracking
- [ ] Review management

#### Skilled Worker Features
- [ ] Worker profile setup
- [ ] Service catalog
- [ ] Availability management
- [ ] Booking system
- [ ] Rating & reviews

#### Hub Staff Features
- [ ] Hub dashboard
- [ ] Order processing
- [ ] Delivery management
- [ ] Staff management

#### Admin/Platform Features
- [ ] Business verification system
- [ ] Admin dashboard
- [ ] Analytics & reporting
- [ ] Dispute resolution
- [ ] Payment processing
- [ ] Marketing tools

## Environment Setup

### Firebase Configuration

Set up environment variables in your Vercel project:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Development

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build

# Run production build
pnpm start
```

## Key Design Decisions

### Color System
- **Background**: Cream (#F5F1ED) - warm, inviting
- **Primary**: Deep Black (#1F2937) - strong CTAs
- **Accent**: Sky Blue (#0EA5E9) - highlights, interactive
- **Neutral**: Grays - text, borders, secondary info

### Layout Approach
- Mobile-first design with responsive breakpoints
- Flexbox for linear layouts, Grid for 2D layouts
- Consistent spacing using Tailwind's spacing scale

### Authentication Flow
- Firebase Auth for secure, production-ready auth
- Role-based registration at signup
- User profile stored in Firestore for extended data

### Database Strategy
- Firestore NoSQL for flexibility and real-time capabilities
- Collections organized by entity type
- Array fields for relationships (favorites, cart items, etc.)
- Timestamps for audit trails

## Development Guidelines

### Adding New Pages
1. Create a new file in the appropriate directory
2. Use client components for interactivity with `'use client'`
3. Follow the established component structure
4. Import and use the design system classes

### Adding Firebase Operations
1. Add queries to `lib/firebase-services.ts`
2. Create corresponding API routes in `app/api/`
3. Use the service methods in components
4. Handle loading and error states

### Styling
- Use Tailwind CSS utility classes
- Prefer the design tokens for colors
- Use `text-balance` for headings
- Ensure proper ARIA labels and semantic HTML

## Next Steps for Completion

1. **Product Details** - Create product detail page with image gallery, variants, reviews
2. **Shopping Cart** - Implement cart system with Firebase storage
3. **Checkout** - Multi-step checkout with delivery & payment options
4. **Business Dashboard** - Product management, orders, analytics
5. **Payments** - Integrate Stripe/WhatsApp/COD options
6. **Order Tracking** - Real-time tracking with maps integration
7. **Reviews System** - Review submission and display
8. **Admin Dashboard** - Business verification, platform analytics
9. **Notifications** - Push notifications for orders & messages
10. **Mobile App** - Consider React Native for iOS/Android

## Support & Documentation

- Next.js: https://nextjs.org/docs
- Firebase: https://firebase.google.com/docs
- Tailwind CSS: https://tailwindcss.com/docs
- React: https://react.dev

## Notes

- All prices are in Nigerian Naira (₦)
- Platform targets Nigerian market initially
- Features designed for mobile-first experience
- Premium verification tiers for businesses
- Hub-based delivery model for logistics efficiency
