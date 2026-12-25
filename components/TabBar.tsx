'use client';

import {Heart, House, LayoutGrid, MapPin, ShoppingBag} from 'lucide-react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useStore} from '@/lib/store';
import {Count} from './Count';

const TABS = [
  {href: '/', label: 'Home', Icon: House, match: /^\/$/},
  {href: '/shop', label: 'Shop', Icon: LayoutGrid, match: /^\/(shop|colour|search)/},
  {href: '/saved', label: 'Saved', Icon: Heart, match: /^\/saved/},
  {href: '/bag', label: 'Bag', Icon: ShoppingBag, match: /^\/bag/},
  {href: '/visit', label: 'Visit', Icon: MapPin, match: /^\/visit/},
];

/** Fixed bottom tabs on phones, edge to edge like a native app. */
export function TabBar() {
  const path = usePathname();
  const {saved, bagCount} = useStore();
  if (path.startsWith('/outfit/')) return null;

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="mx-auto grid h-[57px] max-w-xl grid-cols-5">
        {TABS.map(({href, label, Icon, match}) => {
          const on = match.test(path);
          return (
            <Link
              key={href}
              href={href}
              aria-current={on ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 text-xs ${
                on ? 'font-semibold text-ruby' : 'font-medium text-plum'
              }`}
            >
              <span className="relative">
                <Icon size={22} strokeWidth={on ? 2.1 : 1.7} fill={on && label === 'Saved' ? 'currentColor' : 'none'} />
                <Count n={label === 'Bag' ? bagCount : label === 'Saved' ? saved.length : 0} />
              </span>
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
