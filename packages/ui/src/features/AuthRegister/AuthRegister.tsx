'use client';

import React, { useState } from 'react';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '../../components/Card/Card';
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
  /** Optional extra fields to show (e.g. checkbox for terms) */
  extraFields?: React.ReactNode;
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
  extraFields,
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
    <div className={cn('flex items-center justify-center p-4', className)}>
      <Card className="w-full max-w-md border-border/70 bg-background/80 backdrop-blur-xl shadow-2xl shadow-primary/5 overflow-hidden">
        <CardHeader className="space-y-1 text-center pb-2">
          <CardTitle className="text-h3 font-heading tracking-tight">{title}</CardTitle>
          <CardDescription className="text-xs text-muted-foreground font-body leading-relaxed">
            {subtitle}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 pt-4">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={isBusy}
            />
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isBusy}
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              disabled={isBusy}
            />

            {extraFields}

            <Button
              type="submit"
              className="w-full h-11 font-semibold tracking-wide"
              loading={isBusy}
            >
              {isBusy ? 'Creating account…' : 'Create Account'}
            </Button>
          </form>

          {onGoogleSignUp && (
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border/70" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase tracking-[0.21em]">
                  <span className="bg-card px-3 text-muted-foreground/60 font-black">
                    Or continue with
                  </span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full h-11 bg-muted/30 hover:bg-muted border-border/50 text-foreground transition-all duration-200"
                disabled={isBusy}
                onClick={handleGoogleClick}
              >
                <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                  <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
                </svg>
                Sign up with Google
              </Button>
            </div>
          )}
        </CardContent>

        {showLoginLink && onLoginClick && (
          <CardFooter className="flex flex-wrap justify-center text-xs text-muted-foreground border-t border-border/40 bg-muted/5 py-4">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onLoginClick}
              className="ml-1 text-primary hover:underline font-bold transition-colors"
            >
              Log in
            </button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
};
