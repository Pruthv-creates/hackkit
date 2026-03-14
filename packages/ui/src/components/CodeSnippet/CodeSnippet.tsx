'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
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

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? (resolvedTheme === 'dark' || theme === 'dark') : true;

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
  );
};

