'use client';

import Image from 'next/image';
import Link from 'next/link';
import {useState} from 'react';
import {WINDOW_PHOTO, findOutfit, priceLabel} from '@/data/boutique';

/** The real shop front. Tap a mannequin; on desktop the list beside it lights up too. */
export function ShopWindow() {
  const [active, setActive] = useState<string | null>(null);
  const hover = (id: string) => ({
    onMouseEnter: () => setActive(id),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(id),
    onBlur: () => setActive(null),
  });

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1.55fr)_minmax(340px,1fr)] lg:bg-[#e6dfe4]">
      <div className="rail max-lg:-mx-4 lg:overflow-hidden">
        <div className="relative aspect-[1142/765] h-[320px] shrink-0 lg:h-full lg:min-h-[560px] lg:w-full lg:min-w-full">
          <Image
            src={WINDOW_PHOTO.src}
            alt={WINDOW_PHOTO.alt}
            sizes="(min-width: 1024px) 62vw, 480px"
            className="size-full object-cover lg:object-fill"
          />
          {WINDOW_PHOTO.spots.map(({id, x, y}) => (
            <Link
              key={id}
              href={`/outfit/${id}`}
              aria-label={findOutfit(id)?.title}
              {...hover(id)}
              className="group absolute grid h-[56%] w-[13%] -translate-x-1/2 -translate-y-1/2 place-items-center"
              style={{left: `${x}%`, top: `${y}%`}}
            >
              <span
                className={`grid size-7 place-items-center rounded-full border-2 border-white transition group-active:scale-90 ${
                  active === id ? 'bg-ruby lg:scale-150' : 'bg-navy/55'
                }`}
              >
                <span className="size-2 rounded-full bg-white" />
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="hidden flex-col justify-center px-10 py-10 lg:flex xl:px-14">
        <h2 className="text-[34px] xl:text-[40px]">In our shop window</h2>
        <p className="mt-2 text-plum">Photographed at our Tilak Nagar shop. Pick an outfit to see it.</p>
        <ul className="mt-6 divide-y divide-navy/15 border-y border-navy/15">
          {WINDOW_PHOTO.spots.map(({id}) => {
            const item = findOutfit(id);
            if (!item) return null;
            return (
              <li key={id}>
                <Link
                  href={`/outfit/${id}`}
                  {...hover(id)}
                  className={`flex min-h-[52px] items-center justify-between gap-6 transition-colors ${active === id ? 'text-ruby' : ''}`}
                >
                  <span className="text-[17px]">{item.title}</span>
                  <span className="shrink-0 text-sm text-plum">{priceLabel(item)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
