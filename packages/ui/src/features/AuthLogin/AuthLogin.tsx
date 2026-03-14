'use client';

import React, { useState } from 'react';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Card } from '../../components/Card/Card';
import { cn } from '../../utils/cn';

export interface AuthLoginValues {
  email: string;
  password: string;
}

export interface AuthLoginProps {
  title?: string;
  subtitle?: string;
  loading?: boolean;
  onEmailPasswordSubmit?: (values: AuthLoginValues) => Promise<void> | void;
  onGoogleSignIn?: () => Promise<void> | void;
  className?: string;
  showRegisterLink?: boolean;
  onRegisterClick?: () => void;
}

export const AuthLogin: React.FC<AuthLoginProps> = ({
  title = 'Welcome Back',
  subtitle = 'Sign in to continue where you left off.',
  loading = false,
  onEmailPasswordSubmit,
  onGoogleSignIn,
  className,
  showRegisterLink = true,
  onRegisterClick,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isBusy = loading || submitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onEmailPasswordSubmit) return;
    setSubmitting(true);
    try {
      await onEmailPasswordSubmit({ email, password });
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleClick = async () => {
    if (!onGoogleSignIn) return;
    setSubmitting(true);
    try {
      await onGoogleSignIn();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={cn('flex min-h-[420px] items-center justify-center', className)}>
      <Card className="w-full max-w-md border-border/70 bg-background/80 backdrop-blur-xl shadow-2xl shadow-primary/5">
        <div className="px-6 pt-6 pb-4 space-y-2 text-center">
          <h1 className="text-h3 font-heading tracking-heading"> {title} </h1>
          <p className="text-xs text-muted-foreground font-body leading-relaxed">{subtitle}</p>
        </div>

        <div className="px-6 pb-6 space-y-6">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              className="w-full"
              loading={isBusy}
            >
              {isBusy ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>

          {onGoogleSignIn && (
            <>
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border/70" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase tracking-[0.21em]">
                  <span className="bg-background px-2 text-muted-foreground font-black">
                    Or continue with
                  </span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full bg-muted/40 hover:bg-muted"
                disabled={isBusy}
                onClick={handleGoogleClick}
              >
                Continue with Google
              </Button>
            </>
          )}

          {showRegisterLink && onRegisterClick && (
            <div className="text-center text-xs text-muted-foreground">
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={onRegisterClick}
                className="text-primary hover:underline font-bold"
              >
                Register
              </button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

