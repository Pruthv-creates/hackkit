'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface CodeSnippetProps {
  code: string;
  language?: string;
  inline?: boolean;
  className?: string;
}

export const CodeSnippet: React.FC<CodeSnippetProps> = ({
  code,
  language,
  inline = false,
  className,
}) => {
  const { resolvedTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? (resolvedTheme === 'dark' || theme === 'dark') : true;

  const handleCopy = () => {
    navigator.clipboard.writeText(code.replace(/\n$/, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (inline) {
    return (
      <code
        className={cn(
          'bg-primary/15 px-1.5 py-0.5 rounded font-mono text-sm text-primary',
          className,
        )}
      >
        {code}
      </code>
    );
  }

  return (
    <div className="relative group">
      {/* Copy button */}
      <button
        onClick={handleCopy}
        aria-label="Copy code"
        className={cn(
          'absolute top-3 right-3 z-10 p-2 rounded-lg transition-all duration-200',
          'opacity-0 group-hover:opacity-100',
          copied
            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
            : 'bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20',
        )}
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>

      <SyntaxHighlighter
        style={isDark ? vscDarkPlus : oneLight}
        language={language}
        PreTag="div"
        className={cn(
          'rounded-2xl m-0 border border-border/50 text-sm! font-mono! leading-relaxed! shadow-2xl',
          className,
        )}
        customStyle={{
          margin: 0,
          padding: '2rem',
          borderRadius: '1rem',
        }}
      >
        {code.replace(/\n$/, '')}
      </SyntaxHighlighter>
    </div>
  );
};
