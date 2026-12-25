'use client';

import {ArrowLeft, Heart, Phone, Search, ShoppingBag} from 'lucide-react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect, useState} from 'react';
import {BOUTIQUE, CATEGORIES, TONES, toneSlug} from '@/data/boutique';
import {useGoBack} from '@/lib/history';
import {useStore} from '@/lib/store';
import {Count} from './Count';
import {Crest} from './Crest';

const TAB_PATHS = ['/', '/shop', '/saved', '/bag', '/visit'];

function phoneTitle(path: string) {
  if (path === '/saved') return 'Saved';
  if (path === '/bag') return 'Bag';
  if (path === '/visit') return 'Visit us';
  const tone = TONES.find((t) => path === `/colour/${toneSlug(t.name)}`);
  if (tone) return `${tone.name} outfits`;
  return CATEGORIES.find((c) => path === `/shop/${c.slug}`)?.name ?? 'All outfits';
}

const icon = 'relative grid size-11 place-items-center rounded-full active:bg-white/10 lg:hover:bg-white/10';

export function TopBar() {
  const path = usePathname();
  const goBack = useGoBack('/');
  const {saved, bagCount} = useStore();
  const isHome = path === '/';
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 60);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    // On phones the outfit screen has its own back button over the photo
    <header
      className={`on-navy sticky top-0 z-30 bg-navy pt-[env(safe-area-inset-top)] text-ivory transition-colors duration-300 ${isHome && atTop ? 'lg:bg-transparent' : ''} ${
        path.startsWith('/outfit/') ? 'hidden lg:block' : ''
      }`}
    >
      {/* Phone and tablet */}
      <div className="wrap flex h-14 items-center gap-2 lg:hidden">
        {!TAB_PATHS.includes(path) && (
          <button type="button" onClick={goBack} aria-label="Go back" className={`${icon} -ml-2.5`}>
            <ArrowLeft size={22} strokeWidth={1.8} />
          </button>
        )}
        {isHome ? (
          <>
            <Link href="/" className="flex min-w-0 flex-1 items-center gap-2.5">
              <Crest />
              <span className="min-w-0">
                <span className="block truncate font-display text-[19px] leading-tight">{BOUTIQUE.brandName}</span>
                <span className="block truncate text-xs text-ivory/75">{BOUTIQUE.locality}</span>
              </span>
            </Link>
            <a href={BOUTIQUE.phoneHref} aria-label={`Call ${BOUTIQUE.phoneDisplay}`} className={`${icon} -mr-2`}>
              <Phone size={20} strokeWidth={1.7} />
            </a>
          </>
        ) : (
          <p className="min-w-0 flex-1 truncate font-display text-[19px]">{phoneTitle(path)}</p>
        )}
      </div>

      {/* Desktop: collections, signboard, tools */}
      <div className="wrap hidden h-[88px] grid-cols-[1fr_auto_1fr] items-center gap-8 lg:grid">
        <nav aria-label="Collections" className="-ml-3 flex">
          {CATEGORIES.map((c) => {
            const on = path === `/shop/${c.slug}`;
            return (
              <Link
                key={c.slug}
                href={`/shop/${c.slug}`}
                aria-current={on ? 'page' : undefined}
                className="group whitespace-nowrap px-3 py-3 text-[15px] xl:px-4 xl:text-base"
              >
                <span
                  className={`border-b pb-1 transition-colors ${on ? 'border-gold' : 'border-transparent group-hover:border-gold/70'}`}
                >
                  {c.name}
                </span>
              </Link>
            );
          })}
        </nav>

        <Link href="/" className="flex items-center gap-3.5">
          <Crest size={46} />
          <span>
            <span className="block font-display text-[27px] leading-none">{BOUTIQUE.brandName}</span>
            <span className="mt-1.5 block border-t border-gold/60 pt-1.5 text-[13px] leading-none text-ivory/80">
              Collection &amp; Boutique
            </span>
          </span>
        </Link>

        <div className="-mr-2.5 flex items-center justify-end gap-1">
          <a
            href={BOUTIQUE.phoneHref}
            className="mr-2 hidden items-center gap-2 py-2.5 text-[15px] tabular-nums hover:text-gold xl:flex"
          >
            <Phone size={17} strokeWidth={1.7} />
            {BOUTIQUE.phoneDisplay}
          </a>
          <Link href="/search" aria-label="Search" className={icon}>
            <Search size={21} strokeWidth={1.6} />
          </Link>
          <Link href="/saved" aria-label={`Saved, ${saved.length}`} className={icon}>
            <span className="relative">
              <Heart size={21} strokeWidth={1.6} />
              <Count n={saved.length} />
            </span>
          </Link>
          <Link href="/bag" aria-label={`Bag, ${bagCount}`} className={icon}>
            <span className="relative">
              <ShoppingBag size={21} strokeWidth={1.6} />
              <Count n={bagCount} />
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
