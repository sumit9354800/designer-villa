'use client';

import type {ReactNode} from 'react';
import {useSlide} from '@/lib/history';

/** Page wrapper that keeps content clear of the tab bar and plays the phone slide. */
export function Screen({children, outfit = false}: {children: ReactNode; outfit?: boolean}) {
  const slide = useSlide(outfit);
  return (
    <main className={`${slide} min-h-[70svh] lg:pb-0 ${outfit ? 'pb-[84px]' : 'pb-[calc(var(--tabs)+20px)]'}`}>
      {children}
    </main>
  );
}
