'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useStore} from '@/lib/store';

export function Toast() {
  const {toast} = useStore();
  const overActionBar = usePathname().startsWith('/outfit/');
  return (
    <div
      role="status"
      className={`pointer-events-none fixed inset-x-4 z-40 flex justify-center lg:bottom-8 ${
        overActionBar ? 'bottom-[calc(84px+env(safe-area-inset-bottom))]' : 'bottom-[calc(var(--tabs)+12px)]'
      }`}
    >
      {toast && (
        <div className="on-navy pointer-events-auto flex min-h-12 w-full max-w-sm items-center justify-between gap-4 rounded-[10px] border border-gold/50 bg-navy px-4 text-[15px] text-ivory">
          {toast.text}
          {toast.href && (
            <Link href={toast.href} className="py-3 font-semibold text-gold">
              {toast.link}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
