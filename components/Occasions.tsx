'use client';

import Image from 'next/image';
import Link from 'next/link';
import {useState} from 'react';
import {findOutfit, priceLabel} from '@/data/boutique';
import {OCCASIONS, SILK} from '@/data/looks';

export function Occasions() {
  const [active, setActive] = useState(0);
  const rows = OCCASIONS.flatMap((o) => {
    const item = findOutfit(o.outfitId);
    return item ? [{...o, item}] : [];
  });

  return (
    <div className="silk on-navy relative text-ivory" style={{backgroundColor: SILK.wine}}>
      <span className="zari absolute inset-x-0 top-0 rotate-180" />

      {/* Phone: swipe through the functions */}
      <div className="px-4 pb-7 pt-10 lg:hidden">
        <h2 className="text-[25px]">What are you dressing for?</h2>
        <div className="rail -mx-4 mt-4 scroll-px-4 gap-3 px-4">
          {rows.map(({name, item}) => (
            <Link key={name} href={`/outfit/${item.id}`} className="relative h-[250px] w-[176px] shrink-0 snap-start overflow-hidden rounded-[10px] active:opacity-85">
              <Image src={item.src} alt="" sizes="200px" className="size-full object-cover object-[50%_10%]" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3.5 pb-3 pt-12 font-display text-[23px]">{name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Desktop: point at a function to see an outfit for it */}
      <div className="wrap hidden grid-cols-[minmax(0,1fr)_auto] items-center gap-16 py-24 lg:grid">
        <div>
          <h2 className="text-[26px] text-ivory/85">What are you dressing for?</h2>
          <ul className="mt-5">
            {rows.map(({name, item}, i) => (
              <li key={name} className="border-b border-ivory/20">
                <Link
                  href={`/outfit/${item.id}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="flex items-baseline justify-between gap-8 py-3"
                >
                  <span className={`font-display text-[clamp(40px,4.4vw,66px)] leading-[1.1] transition-[translate,color] duration-300 ${i === active ? 'translate-x-4 text-[#e8c987]' : ''}`}>
                    {name}
                  </span>
                  <span className={`text-right text-[17px] transition-opacity duration-300 ${i === active ? '' : 'opacity-0'}`}>
                    {item.title}, {priceLabel(item)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[3/4] h-[620px] max-w-[36vw] overflow-hidden rounded-t-full border border-gold/70 p-2.5">
          {rows.map(({name, item}, i) => (
            <Image
              key={name}
              src={item.src}
              alt={i === active ? item.alt : ''}
              sizes="480px"
              className={`absolute inset-2.5 h-[calc(100%-20px)] w-[calc(100%-20px)] rounded-t-full object-cover object-[50%_0%] transition-[opacity,scale] duration-700 ${i === active ? '' : 'scale-105 opacity-0'}`}
            />
          ))}
        </div>
      </div>
      <span className="zari absolute inset-x-0 bottom-0" />
    </div>
  );
}
