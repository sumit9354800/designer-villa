import Link from 'next/link';
import {TONES, toneSlug} from '@/data/boutique';

/** Colours as lengths of cloth hanging side by side. */
export function ColourSwatches() {
  return (
    <div className="flex gap-1 lg:gap-0">
      {TONES.map((t) => (
        <Link
          key={t.name}
          href={`/colour/${toneSlug(t.name)}`}
          className="group min-w-0 flex-1 text-center text-xs font-medium transition-[flex-grow] duration-500 ease-out active:opacity-80 motion-reduce:transition-none lg:text-lg lg:hover:grow-[1.8]"
        >
          <span className="silk relative block h-[116px] overflow-hidden rounded-b-[6px] lg:h-[340px] lg:rounded-none" style={{backgroundColor: t.hex}}>
            <span className={`zari absolute inset-x-0 bottom-1.5 lg:bottom-3 ${['Gold', 'Ivory'].includes(t.name) ? 'zari-dark' : ''}`} />
          </span>
          <span className="mt-2 block lg:mt-4 lg:font-display lg:text-[22px] lg:font-normal">{t.name}</span>
        </Link>
      ))}
    </div>
  );
}
