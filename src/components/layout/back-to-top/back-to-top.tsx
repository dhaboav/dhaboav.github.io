'use client';

import { cn } from 'cn';
import { ChevronUpIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { useBackToTop } from './use-back-to-top';

export function BackToTop() {
  const { isVisible, scrollToTop } = useBackToTop();

  return (
    <Button
      onClick={scrollToTop}
      className={cn(
        'text-background fixed right-4 bottom-7 z-50 rounded-full transition-all duration-300 hover:animate-pulse lg:bottom-20',
        isVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <ChevronUpIcon />
    </Button>
  );
}
