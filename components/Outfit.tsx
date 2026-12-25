'use client';

import {ArrowLeft, ChevronRight, MessageCircle, ShoppingBag} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import {useState} from 'react';
import {CATEGORIES, NO_SIZE, OUTFITS, buildWhatsAppUrl, findOutfit, priceLabel} from '@/data/boutique';
import {useGoBack} from '@/lib/history';
import {useStore} from '@/lib/store';
import {OutfitCard, SaveButton} from './OutfitCard';

export function Outfit({id}: {id: string}) {
  const item = findOutfit(id)!;
  const {addToBag} = useStore();
  const goBack = useGoBack('/shop');
  const [size, setSize] = useState(item.sizes[0] ?? NO_SIZE);
  const [zoom, setZoom] = useState<string | null>(null);
  const category = CATEGORIES.find((c) => c.name === item.category);
  const similar = OUTFITS.filter((o) => o.id !== item.id)
    .sort((a, b) => Number(b.category === item.category) - Number(a.category === item.category))
    .slice(0, 6);
  const facts = [['Colour', item.color], ['Fabric', item.fabric], ['Occasion', item.occasion]].filter(([, v]) => v);

  return (
    <div className="mx-auto w-full max-w-[1520px] lg:px-10 xl:px-14">
      <nav aria-label="Breadcrumb" className="mx-auto hidden max-w-[1180px] items-center gap-1.5 py-6 text-[15px] text-plum lg:flex">
        <Link href="/shop" className="hover:text-ruby">All outfits</Link>
        <ChevronRight size={15} />
        <Link href={`/shop/${category?.slug}`} className="hover:text-ruby">{item.category}</Link>
        <ChevronRight size={15} />
        <span className="text-navy">{item.title}</span>
      </nav>

      <div className="mx-auto max-w-[1180px] lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-14 xl:gap-24">
        <div className="relative">
          <div
            className="lg:cursor-zoom-in lg:overflow-hidden lg:rounded-[4px]"
            onPointerMove={(e) => {
              if (e.pointerType !== 'mouse') return;
              const box = e.currentTarget.getBoundingClientRect();
              setZoom(`${((e.clientX - box.left) / box.width) * 100}% ${((e.clientY - box.top) / box.height) * 100}%`);
            }}
            onPointerLeave={() => setZoom(null)}
          >
          <Image
            src={item.src}
            alt={item.alt}
            loading="eager"
            sizes="(min-width: 1024px) 900px, 100vw"
            className="h-[52svh] min-h-[320px] w-full bg-[#e3dbe0] object-cover object-[50%_8%] lg:aspect-[3/4] lg:h-[clamp(520px,calc(100svh-190px),720px)] lg:w-auto lg:max-w-[44vw] lg:transition-transform lg:duration-300"
            style={zoom ? {transform: 'scale(2)', transformOrigin: zoom} : undefined}
          />
          </div>
          <button type="button" onClick={goBack} aria-label="Go back" className="absolute left-3 top-[calc(10px+env(safe-area-inset-top))] grid size-11 place-items-center rounded-full bg-white/90 lg:hidden">
            <ArrowLeft size={21} />
          </button>
          <SaveButton item={item} className="absolute right-3 top-[calc(10px+env(safe-area-inset-top))] [&>span]:size-11" />
        </div>

        <div className="relative -mt-4 rounded-t-[18px] bg-pearl px-4 pt-5 lg:mt-0 lg:self-center lg:rounded-none lg:px-0 lg:pt-0">
          <div className="flex items-start justify-between gap-4 lg:block">
            <h1 className="text-[23px] lg:text-[46px] lg:leading-[1.1]">{item.title}</h1>
            <p className="shrink-0 pt-0.5 text-lg font-semibold tabular-nums lg:pt-4 lg:text-2xl">{priceLabel(item)}</p>
          </div>
          <p className="mt-2 max-w-[58ch] text-[15px] leading-relaxed text-plum lg:mt-4 lg:text-[17px]">{item.description}</p>

          <h2 className="mt-4 font-sans text-sm font-semibold lg:mt-7 lg:text-base">Size</h2>
          {item.sizes.length ? (
            <div className="mt-2 flex flex-wrap gap-2 lg:mt-3">
              {item.sizes.map((s) => (
                <button key={s} type="button" aria-pressed={s === size} onClick={() => setSize(s)} className={`h-11 min-w-12 rounded-[10px] border px-3.5 text-[15px] font-medium lg:h-12 lg:min-w-14 ${s === size ? 'border-navy bg-navy text-ivory' : 'border-line bg-white hover:border-navy'}`}>
                  {s}
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-1 text-[15px] text-plum lg:text-base">Ask us on WhatsApp for sizes in stock.</p>
          )}

          <dl className="mt-4 divide-y divide-line border-y border-line text-[15px] lg:mt-7 lg:text-base">
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 py-2.5 lg:py-3">
                <dt className="text-plum">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>

          {/* Fixed action bar on phones, normal buttons on desktop */}
          <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2.5 border-t border-line bg-white px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 lg:static lg:mt-7 lg:flex-row-reverse lg:gap-3 lg:border-0 lg:bg-transparent lg:p-0">
            <a href={buildWhatsAppUrl(`${item.title} (${item.sku})`)} target="_blank" rel="noopener" className="btn btn-line flex-1 lg:min-h-14 lg:hover:border-navy">
              <MessageCircle size={18} />WhatsApp
            </a>
            <button type="button" onClick={() => addToBag(item, size)} className="btn btn-main flex-1 lg:min-h-14 lg:hover:bg-[#b81a38]">
              <ShoppingBag size={18} />Add to bag
            </button>
          </div>
          <p className="mt-3 text-[13px] text-plum lg:mt-4 lg:text-sm">
            {item.sample ? 'Sample photo and price. Check with the shop before you order.' : 'Photographed at our Tilak Nagar shop.'}
          </p>
        </div>
      </div>

      <section className="px-4 pb-6 pt-7 lg:px-0 lg:pt-20">
        <h2 className="mb-3 text-[21px] lg:mb-7 lg:text-[40px]">You may also like</h2>
        <div className="rail -mx-4 scroll-px-4 gap-3 px-4 lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-5 lg:px-0 xl:gap-6">
          {similar.map((o) => <OutfitCard key={o.id} item={o} className="w-[132px] shrink-0 snap-start lg:w-auto" />)}
        </div>
      </section>
    </div>
  );
}
