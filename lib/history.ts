'use client';

import {usePathname, useRouter} from 'next/navigation';
import {useEffect, useRef, useState} from 'react';

/** How many screens deep the visitor is, so "back" never leaves the site by accident. */
let depth = 0;
let started = false;
let popped = false;

/** Mounted once, in the store provider. */
export function useTrackHistory() {
  const pathname = usePathname();
  const last = useRef(pathname);

  useEffect(() => {
    const onPop = () => {
      popped = true;
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (last.current !== pathname) {
      depth = popped ? Math.max(0, depth - 1) : depth + 1;
      last.current = pathname;
    }
    started = true;
    popped = false;
  }, [pathname]);
}

export function useGoBack(fallback: string) {
  const router = useRouter();
  return () => (depth > 0 ? router.back() : router.push(fallback));
}

/** Phone-style slide: forward into an outfit, back out of it. None on first load. */
export function useSlide(forward = false) {
  const [slide] = useState(() => (!started ? '' : popped ? 'go-back' : forward ? 'go-forward' : ''));
  return slide;
}
