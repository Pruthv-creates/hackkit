'use client';

import React, { useState } from 'react';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Card } from '../../components/Card/Card';
import { cn } from '../../utils/cn';

export interface AuthRegisterValues {
  name: string;
  email: string;
  password?: string;
}

export interface AuthRegisterProps {
  title?: string;
  subtitle?: string;
  loading?: boolean;
  onRegisterSubmit?: (values: AuthRegisterValues) => Promise<void> | void;
  onGoogleSignUp?: () => Promise<void> | void;
  className?: string;
  showLoginLink?: boolean;
  onLoginClick?: () => void;
}

export const AuthRegister: React.FC<AuthRegisterProps> = ({
  title = 'Create Account',
  subtitle = 'Join us and start your journey today.',
  loading = false,
  onRegisterSubmit,
  onGoogleSignUp,
  className,
  showLoginLink = true,
  onLoginClick,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isBusy = loading || submitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onRegisterSubmit) return;
    setSubmitting(true);
    try {
      await onRegisterSubmit({ name, email, password });
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleClick = async () => {
    if (!onGoogleSignUp) return;
    setSubmitting(true);
    try {
      await onGoogleSignUp();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={cn('flex min-h-[480px] items-center justify-center', className)}>
      <Card className="w-full max-w-md border-border/70 bg-background/80 backdrop-blur-xl shadow-2xl shadow-primary/5">
        <div className="px-6 pt-6 pb-4 space-y-2 text-center">
          <h1 className="text-h3 font-heading tracking-heading"> {title} </h1>
          <p className="text-xs text-muted-foreground font-body leading-relaxed">{subtitle}</p>
        </div>

        <div className="px-6 pb-6 space-y-6">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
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
              minLength={8}
            />

            <Button
              type="submit"
              className="w-full"
              loading={isBusy}
            >
              {isBusy ? 'Creating account…' : 'Sign Up'}
            </Button>
          </form>

          {onGoogleSignUp && (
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
                Sign up with Google
              </Button>
            </>
          )}

          {showLoginLink && onLoginClick && (
            <div className="text-center text-xs text-muted-foreground">
              Already have an account?{' '}
              <button
                type="button"
                onClick={onLoginClick}
                className="text-primary hover:underline font-bold"
              >
                Log in
              </button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
