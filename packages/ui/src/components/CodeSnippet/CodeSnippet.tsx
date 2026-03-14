'use client';

import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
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
  if (inline) {
    return (
      <code
        className={cn(
          'bg-primary/15 px-1 rounded font-mono text-[11px] text-primary',
          className,
        )}
      >
        {code}
      </code>
    );
  }

  return (
    <SyntaxHighlighter
      style={vscDarkPlus}
      language={language}
      PreTag="div"
      className={cn(
        'rounded-lg bg-code-bg/80 p-3 m-0 border border-code-border text-2xs',
        className,
      )}
    >
      {code.replace(/\n$/, '')}
    </SyntaxHighlighter>
  );
};

