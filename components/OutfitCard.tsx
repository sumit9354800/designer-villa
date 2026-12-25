'use client';

import {Heart} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import {priceLabel, type OutfitItem} from '@/data/boutique';
import {useStore} from '@/lib/store';

export function SaveButton({item, className = ''}: {item: OutfitItem; className?: string}) {
  const {saved, toggleSaved} = useStore();
  const on = saved.includes(item.id);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`${on ? 'Remove' : 'Save'} ${item.title}`}
      onClick={() => toggleSaved(item)}
      className={`grid size-11 place-items-center ${className}`}
    >
      <span className={`grid size-8 place-items-center rounded-full bg-white/90 ${on ? 'text-ruby' : 'text-navy hover:text-ruby'}`}>
        <Heart size={17} strokeWidth={1.8} fill={on ? 'currentColor' : 'none'} />
      </span>
    </button>
  );
}

/** Small card: photo, name, price. Everything else lives on the outfit screen. */
export function OutfitCard({item, className = ''}: {item: OutfitItem; className?: string}) {
  return (
    <article className={`relative min-w-0 ${className}`}>
      <Link href={`/outfit/${item.id}`} className="group block active:opacity-80">
        <span className="block aspect-[4/5] overflow-hidden rounded-[10px] bg-[#e3dbe0] lg:aspect-[3/4] lg:rounded-[4px]">
          <Image
            src={item.src}
            alt={item.alt}
            sizes="(min-width: 1024px) 20vw, (min-width: 480px) 33vw, 50vw"
            className="size-full object-cover object-[50%_12%] transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
          />
        </span>
        <span className="mt-2 line-clamp-2 min-h-[2.6em] text-sm leading-[1.3] lg:mt-3 lg:min-h-0 lg:text-base lg:group-hover:text-ruby">
          {item.title}
        </span>
        <span
          className={`mt-0.5 block text-sm tabular-nums lg:mt-1 lg:text-[15px] ${
            item.price === null ? 'font-medium text-ruby' : 'font-semibold'
          }`}
        >
          {priceLabel(item)}
        </span>
      </Link>
      <SaveButton item={item} className="absolute right-0 top-0 lg:right-1 lg:top-1" />
    </article>
  );
}
