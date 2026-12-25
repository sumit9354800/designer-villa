import {ChevronRight, MessageCircle, Navigation, Phone, Search} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type {ReactNode} from 'react';
import {BOUTIQUE, CATEGORIES, OUTFITS, buildWhatsAppUrl, type OutfitItem} from '@/data/boutique';
import {FEATURES} from '@/data/looks';
import {ColourSwatches} from './ColourSwatches';
import {FeaturePanel} from './FeaturePanel';
import {Occasions} from './Occasions';
import {OutfitCard} from './OutfitCard';
import {ShopWindow} from './ShopWindow';
import {SilkHero} from './SilkHero';

function Heading({children, href, link}: {children: ReactNode; href?: string; link?: string}) {
  return (
    <div className="mb-2.5 flex items-center justify-between gap-4 lg:mb-7 lg:items-end">
      <h2 className="text-[22px] lg:text-[clamp(38px,3.4vw,52px)]">{children}</h2>
      {href && (
        <Link href={href} className="-my-2 flex shrink-0 items-center py-2 text-sm font-semibold text-ruby lg:text-base lg:hover:underline">
          {link}
          <ChevronRight size={16} />
        </Link>
      )}
    </div>
  );
}

interface CollectionProps {
  title: string;
  link: string;
  items: OutfitItem[];
  feature: (typeof FEATURES)[keyof typeof FEATURES];
  flip?: boolean;
}

/** A silk feature panel beside a wall of small cards. */
function Collection({title, link, items, feature, flip}: CollectionProps) {
  return (
    <section className={`wrap grid gap-4 lg:gap-8 xl:gap-10 [&>*]:min-w-0 ${flip ? 'lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)]'}`}>
      <div className={flip ? 'lg:order-2' : ''}><FeaturePanel {...feature} /></div>
      <div>
        <Heading href="/shop" link={link}>{title}</Heading>
        <div className={flip
          ? 'grid grid-cols-2 gap-x-3 gap-y-4 min-[480px]:grid-cols-3 lg:gap-x-5 lg:gap-y-7'
          : 'rail gap-3 max-lg:-mx-4 max-lg:scroll-px-4 max-lg:px-4 lg:grid lg:grid-cols-3 lg:gap-x-5 lg:gap-y-7'}
        >
          {items.map((item) => <OutfitCard key={item.id} item={item} className={flip ? '' : 'w-[132px] shrink-0 snap-start lg:w-auto'} />)}
        </div>
      </div>
    </section>
  );
}

export function Home() {
  const picks = OUTFITS.filter((o) => o.category === 'Sarees' || o.category === 'Suits').slice(0, 6);
  const others = OUTFITS.filter((o) => o.category === 'Gowns' || o.category === 'Indo-Western').slice(0, 6);

  return (
    <>
      {/* Search sits on the navy bar, like an app header */}
      <div className="on-navy bg-navy px-4 pb-3 lg:hidden">
        <Link href="/search" className="flex h-11 items-center gap-2.5 rounded-[10px] bg-white px-3.5 text-[15px] text-plum">
          <Search size={18} />
          Search sarees, suits, colours
        </Link>
      </div>

      <SilkHero />

      <div className="flex flex-col gap-7 pt-5 lg:gap-28 lg:pt-36 [&>*]:min-w-0">
        <nav aria-label="Categories" className="wrap grid grid-cols-4 gap-2.5 lg:hidden">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/shop/${c.slug}`} className="text-center text-[13px] font-medium active:opacity-80">
              <span className="mx-auto mb-1.5 block aspect-square max-w-[104px] overflow-hidden rounded-full border border-gold p-[3px]">
                <Image src={c.src} alt="" sizes="104px" className="size-full rounded-full object-cover object-[50%_10%]" />
              </span>
              <span className="whitespace-nowrap">{c.name}</span>
            </Link>
          ))}
        </nav>

        <Collection title="Sarees and suits" link="See all" items={picks} feature={FEATURES.sarees} />

        <Occasions />

        <section className="max-lg:px-4">
          <div className="lg:hidden">
            <Heading>In our shop window</Heading>
            <p className="-mt-1.5 mb-2.5 text-sm text-plum">Tap an outfit to see it.</p>
          </div>
          <ShopWindow />
        </section>

        <Collection title="Gowns and Indo-Western" link={`All ${OUTFITS.length}`} items={others} feature={FEATURES.evening} flip />

        <section className="max-lg:px-4">
          <div className="mx-auto w-full max-w-[1520px] lg:px-10 xl:px-14"><Heading>Shop by colour</Heading></div>
          <ColourSwatches />
        </section>

        <section className="silk on-navy relative mx-4 overflow-hidden rounded-[14px] bg-navy p-4 pb-12 text-ivory lg:hidden">
          <h2 className="text-[22px]">See it in person</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ivory/85">
            Mall Road, opposite Shree and Cantabil, Central Market, Tilak Nagar
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              {label: 'Call', href: BOUTIQUE.phoneHref, Icon: Phone},
              {label: 'WhatsApp', href: buildWhatsAppUrl(), Icon: MessageCircle},
              {label: 'Directions', href: BOUTIQUE.mapsUrl, Icon: Navigation},
            ].map(({label, href, Icon}) => (
              <a key={label} href={href} className="flex h-[66px] flex-col items-center justify-center gap-1.5 rounded-[10px] bg-navy/70 text-[13px] font-medium active:bg-navy">
                <Icon size={20} strokeWidth={1.7} className="text-gold" />
                {label}
              </a>
            ))}
          </div>
          <span className="zari absolute inset-x-0 bottom-2" />
        </section>
      </div>
    </>
  );
}
