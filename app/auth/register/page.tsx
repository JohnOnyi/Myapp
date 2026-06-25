'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, User, AlertCircle } from 'lucide-react';
import { authService } from '@/lib/firebase-services';

export default function RegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState<string>('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam) {
      setRole(roleParam);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!role) {
      setError('Please select a role');
      return;
    }

    if (!displayName.trim()) {
      setError('Please enter your name');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      await authService.register(email, password, displayName, role);
      // Redirect to role-specific onboarding
      router.push(`/${role}/onboarding`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Vendora</h1>
          <p className="text-muted-foreground">Create your account</p>
        </div>

        {/* Role Selection */}
        {!role && (
          <div className="space-y-3 mb-8">
            <p className="text-sm font-semibold text-foreground mb-4">What brings you here?</p>
            <button
              onClick={() => setRole('buyer')}
              className="w-full p-4 border-2 border-border rounded-lg hover:border-accent hover:bg-secondary transition-all text-center"
            >
              <div className="text-2xl mb-2">🛍️</div>
              <div className="font-semibold text-foreground">I want to buy</div>
              <div className="text-xs text-muted-foreground">Shop from verified businesses</div>
            </button>

            <button
              onClick={() => setRole('business')}
              className="w-full p-4 border-2 border-border rounded-lg hover:border-accent hover:bg-secondary transition-all text-center"
            >
              <div className="text-2xl mb-2">🏪</div>
              <div className="font-semibold text-foreground">I want to sell</div>
              <div className="text-xs text-muted-foreground">Start your business on Vendora</div>
            </button>

            <button
              onClick={() => setRole('skilled_worker')}
              className="w-full p-4 border-2 border-border rounded-lg hover:border-accent hover:bg-secondary transition-all text-center"
            >
              <div className="text-2xl mb-2">💼</div>
              <div className="font-semibold text-foreground">I offer services</div>
              <div className="text-xs text-muted-foreground">Offer your skills to customers</div>
            </button>
          </div>
        )}

        {/* Registration Form */}
        {role && (
          <>
            <button
              onClick={() => setRole('')}
              className="text-sm text-accent hover:text-accent/80 mb-4"
            >
              ← Change role
            </button>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-destructive/10 border border-destructive text-destructive rounded-lg flex gap-2 text-sm">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Display Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                  <input
                    id="name"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder-muted-foreground"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder-muted-foreground"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder-muted-foreground"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                  <input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder-muted-foreground"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-card py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            {/* Login Link */}
            <p className="text-center text-sm text-muted-foreground mt-6">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-accent hover:text-accent/80 font-medium">
                Sign in
              </Link>
            </p>
          </>
        )}

        {/* Terms */}
        <p className="text-center text-xs text-muted-foreground mt-8">
          By creating an account, you agree to our{' '}
          <a href="#" className="text-accent hover:text-accent/80">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="text-accent hover:text-accent/80">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
}
