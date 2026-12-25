'use client';

import {Search, X} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect, useRef} from 'react';
import {CATEGORIES, OUTFITS, TONES, toneSlug} from '@/data/boutique';
import {SHOP_BANNERS} from '@/data/looks';
import {useStore} from '@/lib/store';
import {OutfitCard} from './OutfitCard';

interface ShopProps {
  category?: string;
  tone?: string;
  focusSearch?: boolean;
}

export function Shop({category: categorySlug, tone: toneParam, focusSearch}: ShopProps) {
  const {query, setQuery, sort, setSort} = useStore();
  const router = useRouter();
  const phoneInput = useRef<HTMLInputElement>(null);
  const deskInput = useRef<HTMLInputElement>(null);

  const category = CATEGORIES.find((c) => c.slug === categorySlug);
  const tone = TONES.find((t) => toneSlug(t.name) === toneParam);

  useEffect(() => {
    if (!focusSearch) return;
    // Only the field that is visible at this screen size can take focus
    phoneInput.current?.focus();
    deskInput.current?.focus();
  }, [focusSearch]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const list = OUTFITS.filter((item) => {
    const text = [item.title, item.category, item.color, item.tone, item.fabric, item.occasion].join(' ').toLowerCase();
    return (
      (!category || item.category === category.name) &&
      (!tone || item.tone === tone.name) &&
      words.every((w) => text.includes(w))
    );
  });
  if (sort !== 'featured') {
    // Outfits without a listed price always go last
    const dir = sort === 'low' ? 1 : -1;
    list.sort((a, b) => (a.price === null ? 1 : b.price === null ? -1 : (a.price - b.price) * dir));
  }

  const field = (ref: typeof phoneInput, id: string) => (
    <label className="flex h-11 items-center gap-2.5 rounded-[10px] border border-line bg-white px-3.5 focus-within:border-navy">
      <Search size={18} className="shrink-0 text-plum" />
      <input
        ref={ref}
        id={id}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        type="text"
        enterKeyHint="search"
        autoComplete="off"
        aria-label="Search outfits"
        placeholder={id === 'search-phone' ? 'Search sarees, suits, colours' : 'Search outfits'}
        className="h-full w-full min-w-0 flex-1 text-base outline-none placeholder:text-plum"
      />
      {query && (
        <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="-mr-3 grid size-11 shrink-0 place-items-center">
          <X size={18} />
        </button>
      )}
    </label>
  );

  const chip = (on: boolean) =>
    `flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap ${
      on ? 'border-navy bg-navy text-ivory' : 'border-line bg-white'
    }`;
  const row = (on: boolean) =>
    `flex min-h-10 items-center gap-3 text-base hover:text-ruby ${on ? 'font-semibold text-ruby' : ''}`;
  const all = !category && !tone;
  const banner = SHOP_BANNERS[category?.slug ?? 'all'] ?? SHOP_BANNERS.all;
  const heading = category?.name ?? (tone ? `${tone.name} outfits` : 'All outfits');

  return (
    <>
    <div className="silk on-navy relative hidden h-[270px] overflow-hidden text-ivory lg:block" style={{backgroundColor: banner.silk}}>
      <Image src={banner.cut} alt="" loading="eager" sizes="420px" className="absolute right-[14%] top-5 h-[290%] w-auto max-w-none" />
      <div className="wrap relative flex h-full items-center pb-6">
        <h1 className="text-[clamp(64px,7vw,104px)] leading-none">{heading}</h1>
      </div>
      <span className="zari absolute inset-x-0 bottom-0" />
    </div>
    <div className="wrap lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-12 lg:pt-12 xl:gap-16">
      {/* Desktop filters */}
      <aside className="hidden lg:block">
        <div className="sticky top-[120px]">
          {field(deskInput, 'search-desktop')}
          <h2 className="mb-2 mt-8 text-xl">Collections</h2>
          <ul>
            <li><Link href="/shop" aria-current={all ? 'page' : undefined} className={row(all)}>All outfits<span className="ml-auto text-sm font-normal text-plum">{OUTFITS.length}</span></Link></li>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/shop/${c.slug}`} aria-current={c === category ? 'page' : undefined} className={row(c === category)}>
                  {c.name}
                  <span className="ml-auto text-sm font-normal text-plum">{OUTFITS.filter((o) => o.category === c.name).length}</span>
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mb-2 mt-7 text-xl">Colour</h2>
          <ul>
            {TONES.map((t) => (
              <li key={t.name}>
                <Link href={`/colour/${toneSlug(t.name)}`} aria-current={t === tone ? 'page' : undefined} className={row(t === tone)}>
                  <span className="size-5 rounded-full border border-navy/15" style={{background: t.hex}} />
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="sticky top-[calc(56px+env(safe-area-inset-top))] z-20 -mx-4 bg-pearl px-4 pb-2.5 pt-3 lg:hidden">
          {field(phoneInput, 'search-phone')}
          <div className="rail -mx-4 mt-2.5 gap-2 px-4">
            {tone && (
              <Link href="/shop" aria-label={`Remove colour ${tone.name}`} className={chip(true)}>
                <span className="size-3.5 rounded-full border border-white/50" style={{background: tone.hex}} />
                {tone.name}
                <X size={15} />
              </Link>
            )}
            <Link href="/shop" aria-current={all ? 'page' : undefined} className={chip(all)}>All</Link>
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/shop/${c.slug}`} aria-current={c === category ? 'page' : undefined} className={chip(c === category)}>
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-6 py-1 text-sm text-plum lg:mb-7 lg:items-end lg:border-b lg:border-line lg:pb-4 lg:pt-0 lg:text-base">
          <div className="lg:flex lg:items-baseline lg:gap-4">
            <p aria-live="polite">{list.length} {list.length === 1 ? 'outfit' : 'outfits'}</p>
          </div>
          <select id="shop-sort" aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)} className="h-11 bg-transparent text-base font-medium text-navy">
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>

        {list.length ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-4 min-[480px]:grid-cols-3 md:grid-cols-4 lg:gap-x-6 lg:gap-y-9">
            {list.map((item) => <OutfitCard key={item.id} item={item} />)}
          </div>
        ) : (
          <div className="py-14 text-center">
            <p className="font-display text-xl lg:text-3xl">No outfits match</p>
            <p className="mt-1.5 text-[15px] text-plum">Try a colour or a style, like “navy” or “sharara”.</p>
            <button type="button" className="btn btn-line mt-5" onClick={() => { setQuery(''); router.push('/shop'); }}>
              Show all outfits
            </button>
          </div>
        )}
      </div>
    </div>
    </>
  );
}
