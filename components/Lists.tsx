'use client';

import {Heart, MessageCircle, Minus, Plus, ShoppingBag, type LucideIcon} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import {OUTFITS, buildOrderUrl, findOutfit, formatINR, priceLabel} from '@/data/boutique';
import {useStore} from '@/lib/store';
import {OutfitCard} from './OutfitCard';

function Empty({Icon, title, text}: {Icon: LucideIcon; title: string; text: string}) {
  return (
    <>
      <div className="flex min-h-[60svh] flex-col items-center justify-center text-center lg:min-h-[380px]">
        <Icon size={34} strokeWidth={1.3} className="text-plum" />
        <h2 className="mt-3 text-[23px] lg:text-[40px]">{title}</h2>
        <p className="mt-1.5 max-w-[32ch] text-[15px] text-plum lg:max-w-[48ch] lg:text-[17px]">{text}</p>
        <Link href="/shop" className="btn btn-main mt-5 lg:px-8">Browse outfits</Link>
      </div>
      <section className="hidden lg:block">
        <h2 className="mb-6 text-[28px]">Start with these</h2>
        <div className="grid grid-cols-6 gap-6">
          {OUTFITS.slice(0, 6).map((item) => <OutfitCard key={item.id} item={item} />)}
        </div>
      </section>
    </>
  );
}

export function Saved() {
  const {saved, ready} = useStore();
  const items = saved.flatMap((id) => findOutfit(id) ?? []);
  if (!ready) return null;
  if (!items.length) {
    return <div className="wrap"><Empty Icon={Heart} title="Nothing saved yet" text="Tap the heart on any outfit to keep it here." /></div>;
  }
  return (
    <div className="wrap pt-4 lg:pt-12">
      <h1 className="mb-8 hidden text-[44px] lg:block">Saved</h1>
      <div className="grid grid-cols-2 gap-x-3 gap-y-4 min-[480px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-6 lg:gap-y-9">
        {items.map((item) => <OutfitCard key={item.id} item={item} />)}
      </div>
    </div>
  );
}

export function Bag() {
  const {cart, changeQty, ready} = useStore();
  const rows = cart.flatMap((entry) => {
    const item = findOutfit(entry.productId);
    return item ? [{...entry, item}] : [];
  });
  if (!ready) return null;
  if (!rows.length) {
    return <div className="wrap"><Empty Icon={ShoppingBag} title="Your bag is empty" text="Add outfits you like, then send the list to the shop on WhatsApp." /></div>;
  }

  const total = rows.reduce((sum, r) => sum + (r.item.price ?? 0) * r.quantity, 0);
  const toAsk = rows.some((r) => r.item.price === null);
  const step = 'grid size-11 place-items-center active:bg-pearl lg:hover:text-ruby';

  return (
    <div className="wrap pb-[150px] pt-3 lg:max-w-[1240px] lg:pb-0 lg:pt-12">
      <h1 className="mb-8 hidden text-[44px] lg:block">Bag</h1>
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-14">
        <ul className="space-y-2.5 lg:space-y-0 lg:divide-y lg:divide-line lg:border-y lg:border-line">
          {rows.map(({item, size, quantity}) => (
            <li key={item.id + size} className="flex gap-3 rounded-[12px] border border-line bg-white p-2.5 lg:gap-6 lg:rounded-none lg:border-x-0 lg:border-b-0 lg:bg-transparent lg:px-0 lg:py-6 lg:first:border-t-0">
              <Link href={`/outfit/${item.id}`} className="shrink-0">
                <Image src={item.src} alt="" sizes="120px" className="h-[104px] w-[82px] rounded-lg object-cover object-[50%_12%] lg:h-[152px] lg:w-[114px] lg:rounded-[4px]" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <Link href={`/outfit/${item.id}`} className="line-clamp-1 text-[15px] font-medium lg:font-display lg:text-[22px] lg:font-normal lg:hover:text-ruby">{item.title}</Link>
                  <p className="mt-0.5 text-sm text-plum lg:mt-1 lg:text-base">{size}</p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[15px] font-semibold tabular-nums lg:text-lg">{item.price === null ? priceLabel(item) : formatINR(item.price * quantity)}</p>
                  <div className="flex items-center rounded-[10px] border border-line lg:bg-white">
                    <button type="button" className={step} aria-label={quantity === 1 ? `Remove ${item.title}` : `One less ${item.title}`} onClick={() => changeQty(item.id, size, -1)}><Minus size={16} /></button>
                    <span className="w-5 text-center text-[15px] font-medium tabular-nums">{quantity}</span>
                    <button type="button" className={step} aria-label={`One more ${item.title}`} onClick={() => changeQty(item.id, size, 1)}><Plus size={16} /></button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="fixed inset-x-0 bottom-[var(--tabs)] z-20 border-t border-line bg-white px-4 py-3 lg:sticky lg:bottom-auto lg:top-[120px] lg:rounded-[4px] lg:border lg:p-7">
          <h2 className="mb-5 hidden text-2xl lg:block">Your order</h2>
          <div className="mb-2.5 flex items-baseline justify-between gap-4 lg:mb-5">
            <p className="text-sm text-plum lg:text-base">{toAsk ? 'Total, plus outfits marked “Ask price”' : 'Total'}</p>
            <p className="shrink-0 text-lg font-semibold tabular-nums lg:text-2xl">{total ? formatINR(total) : 'Ask price'}</p>
          </div>
          <a href={buildOrderUrl(cart)} target="_blank" rel="noopener" className="btn btn-main w-full lg:min-h-14 lg:hover:bg-[#b81a38]"><MessageCircle size={18} />Send order on WhatsApp</a>
          <p className="mt-2 text-center text-[13px] text-plum lg:mt-3 lg:text-sm">The shop confirms price and stock. Nothing is charged here.</p>
        </div>
      </div>
    </div>
  );
}
