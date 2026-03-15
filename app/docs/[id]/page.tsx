'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { COMPONENT_REGISTRY, ModularFile } from '@/lib/registry';
import { ModularView } from '../ModularView';
import { ComponentPreview } from '../ComponentPreview';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ExternalLink, Code2, Bot, Play } from 'lucide-react';
import Link from 'next/link';
import { getFileContent } from '../actions';
import { CodeSnippet } from '@/ui/components/CodeSnippet/CodeSnippet';
import { useAuth } from '@/lib/hooks/useAuth';
import { toast } from 'sonner';
import { Lock } from 'lucide-react';
import { Button } from '@/ui';

export default function ComponentPage() {
  const params = useParams();
  const id = params.id as string;
  const component = COMPONENT_REGISTRY.find(c => c.id === id);

  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  
  const defaultFile = component?.modularStructure.find(f => f.name === 'index.tsx' || f.name === 'index.ts' || f.type === 'file') || component?.modularStructure[0];
  const [selectedFile, setSelectedFile] = useState<ModularFile | undefined>(defaultFile);
  const [fileContent, setFileContent] = useState<string>('');
  const [isCodeLoading, setIsCodeLoading] = useState(false);

  const isRealtime = component?.category === 'Real-Time';
  const isAuthorized = !isRealtime || !!user;

  useEffect(() => {
    if (isRealtime && !user && !authLoading) {
      toast.error('Authentication Required', {
        description: 'You need to be logged in to access Real-Time features.'
      });
    }
  }, [isRealtime, user, authLoading]);

  useEffect(() => {
    if (component && selectedFile && selectedFile.type === 'file') {
      setIsCodeLoading(true);
      getFileContent(component.name, selectedFile.path)
        .then(content => {
          setFileContent(content);
        })
        .finally(() => setIsCodeLoading(false));
    } else {
      setFileContent(`// Code snippets are only available for files.\n// You selected a directory: ${selectedFile?.path || 'unknown text'}`);
    }
  }, [component, selectedFile]);

  if (!component) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4">
        <h1 className="text-h2 font-heading">Component not found</h1>
        <Link href="/docs" className="text-primary hover:underline">Return to Library</Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-12"
    >
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Link href="/docs" className="hover:text-primary transition-colors">Library</Link>
          <span>/</span>
          <span className="text-foreground font-medium">{component.name}</span>
        </div>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 min-w-0 flex-1">
            <h1 className="text-h2 md:text-h1 font-heading tracking-tighter flex flex-wrap items-center gap-3 leading-[0.9] wrap-break-word">
              <component.icon className="text-primary shrink-0" size={32} />
              <span>{component.name}</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {component.description}
            </p>
          </div>
          
          <div className="flex items-center gap-2 shrink-0 self-start md:self-end pb-1">
             <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border whitespace-nowrap ${
               component.difficulty === 'Advanced' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 
               component.difficulty === 'Modular' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 
               'bg-green-500/10 text-green-500 border-green-500/20'
             }`}>
               {component.difficulty} Build
             </span>
          </div>
        </div>
      </div>

      {/* Tabs / Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Preview */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-background border border-border rounded-3xl overflow-hidden shadow-2xl shadow-primary/5">
            <div className="px-6 py-3 border-b border-border bg-muted/20 flex items-center justify-between">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                {activeTab === 'preview' ? 'Interactive Preview' : `Code: ${selectedFile?.name || 'Selected File'}`}
              </span>
            </div>
            <div className="p-8 min-h-[400px] flex items-center justify-center bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat relative">
              {!isAuthorized && !authLoading ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6 max-w-sm"
                >
                  <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center text-primary mx-auto border border-primary/20 shadow-xl shadow-primary/5">
                    <Lock size={40} />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-xl font-black uppercase tracking-widest leading-none">Access Restricted</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Real-time collaboration features require an active agent session for P2P synchronization.
                    </p>
                  </div>
                  <Link href="/auth" className="block">
                    <Button className="w-full font-bold uppercase tracking-widest text-xs h-12">
                      Initialize Session
                    </Button>
                  </Link>
                </motion.div>
              ) : (
                <AnimatePresence mode="wait">
                  {activeTab === 'preview' ? (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="w-full flex items-center justify-center p-8"
                    >
                      <ComponentPreview id={id} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="code"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="w-full"
                    >
                      {isCodeLoading ? (
                        <div className="w-full flex items-center justify-center p-8 text-muted-foreground">
                          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mr-3" />
                          Loading...
                        </div>
                      ) : (
                        <div className="w-full">
                          <CodeSnippet 
                            code={fileContent} 
                            language={selectedFile?.name.endsWith('.ts') ? 'typescript' : 'tsx'}
                            className="max-h-[600px] shadow-2xl" 
                          />
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-sm">
             <button 
               onClick={() => setActiveTab(activeTab === 'preview' ? 'code' : 'preview')}
               className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary text-foreground hover:bg-muted transition-colors font-action"
             >
               {activeTab === 'preview' ? (
                 <>
                   <Code2 size={16} /> View Code Snippets
                 </>
               ) : (
                 <>
                   <Play size={16} /> Back to Preview
                 </>
               )}
             </button>
             <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-all">
               <ExternalLink size={16} /> API Reference
             </button>
          </div>
        </div>

        {/* Right Column: Architecture */}
        <div className="space-y-8">
          <div className="space-y-4">
             <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground/80">Architecture</h3>
             <ModularView 
               component={component} 
               selectedFile={selectedFile}
               onSelectFile={(file) => {
                 setSelectedFile(file);
                 setActiveTab('code');
               }}
             />
          </div>

          <div className="bg-secondary/30 rounded-2xl p-6 space-y-4 border border-border/50">
             <h4 className="text-sm font-bold flex items-center gap-2 italic">
               <Bot size={16} className="text-primary" />
               Agent Note
             </h4>
             <p className="text-xs leading-relaxed text-muted-foreground">
               This component is fully modularized. All business logic is contained within the <code className="text-primary">use{component.name}</code> hook, making the UI components entirely presentational.
             </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
