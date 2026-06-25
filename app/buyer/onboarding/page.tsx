'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, ShoppingCart, Heart, Check } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Welcome to Vendora',
    description: 'Start discovering amazing local businesses and products',
    icon: ShoppingCart,
  },
  {
    id: 2,
    title: 'Set Your Location',
    description: 'Help us show you nearby businesses and fast delivery options',
    icon: MapPin,
  },
  {
    id: 3,
    title: 'Explore & Shop',
    description: 'Browse verified businesses, add items to cart, and checkout',
    icon: Heart,
  },
];

export default function BuyerOnboarding() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [location, setLocation] = useState('');
  const [saving, setSaving] = useState(false);

  const handleNext = async () => {
    if (currentStep === 1) {
      // Save location
      if (!location.trim()) {
        alert('Please enter your location');
        return;
      }
      setSaving(true);
      // TODO: Save location to user profile
      setSaving(false);
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push('/buyer');
    }
  };

  const handleSkip = () => {
    router.push('/buyer');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Progress Bar */}
      <div className="bg-card border-b border-border">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex gap-2 justify-between items-center">
            {steps.map((step, idx) => (
              <div
                key={step.id}
                className={`flex-1 h-2 rounded-full ${
                  idx <= currentStep ? 'bg-accent' : 'bg-secondary'
                }`}
              />
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-2">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Icon */}
          <div className="text-6xl mb-6 text-center">
            {currentStep === 0 && '🛍️'}
            {currentStep === 1 && '📍'}
            {currentStep === 2 && '❤️'}
          </div>

          {/* Step Content */}
          <h1 className="text-3xl font-bold text-foreground text-center mb-3">
            {steps[currentStep].title}
          </h1>
          <p className="text-muted-foreground text-center mb-8">
            {steps[currentStep].description}
          </p>

          {/* Step 1: Location Input */}
          {currentStep === 1 && (
            <div className="mb-8 space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  City/Area
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter your city or area..."
                    className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder-muted-foreground"
                  />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                We use this to show you the closest businesses and delivery hubs.
              </p>
            </div>
          )}

          {/* Step 2: Features */}
          {currentStep === 2 && (
            <div className="space-y-4 mb-8">
              {[
                'Browse thousands of verified businesses',
                'Easy checkout with multiple payment options',
                'Real-time order tracking',
                'Leave reviews and rate products',
              ].map((feature, idx) => (
                <div key={idx} className="flex gap-3 items-start p-3 bg-secondary rounded-lg">
                  <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground text-sm">{feature}</span>
                </div>
              ))}
            </div>
          )}

          {/* Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleNext}
              disabled={saving}
              className="w-full bg-primary text-card py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {currentStep === steps.length - 1 ? 'Start Shopping' : 'Next'}
            </button>
            <button
              onClick={handleSkip}
              className="w-full bg-secondary text-foreground py-3 rounded-lg font-semibold hover:bg-secondary/80 transition-colors"
            >
              Skip
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
