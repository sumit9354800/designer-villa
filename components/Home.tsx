import {ChevronRight, MessageCircle, Navigation, Phone, Search} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type {ReactNode} from 'react';
import {
  BANNERS,
  BOUTIQUE,
  CATEGORIES,
  HERO_PANELS,
  OUTFITS,
  TONES,
  buildWhatsAppUrl,
  toneSlug,
} from '@/data/boutique';
import {OutfitCard} from './OutfitCard';
import {ShopWindow} from './ShopWindow';

function Heading({children, href, link}: {children: ReactNode; href?: string; link?: string}) {
  return (
    <div className="mb-2.5 flex items-center justify-between gap-4 lg:mb-7 lg:items-end">
      <h2 className="text-[21px] lg:text-[40px]">{children}</h2>
      {href && (
        <Link href={href} className="-my-2 flex shrink-0 items-center py-2 text-sm font-semibold text-ruby lg:text-base lg:hover:underline">
          {link}
          <ChevronRight size={16} />
        </Link>
      )}
    </div>
  );
}

/** Desktop hero: the four collections as tall photos; the one you point at opens wider. */
function DesktopHero() {
  return (
    <section className="on-navy hidden h-[calc(100svh-88px)] max-h-[760px] min-h-[540px] bg-navy text-ivory lg:flex">
      <div className="flex w-[36%] shrink-0 flex-col justify-center pl-10 pr-8 xl:pl-14 2xl:pl-[max(56px,calc(50vw-704px))]">
        <h1 className="text-[clamp(38px,3.9vw,64px)] leading-[1.08]">Sarees and suits, chosen for your occasion</h1>
        <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-ivory/80">
          Sarees, suits, gowns and Indo-Western wear at our Tilak Nagar boutique.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/shop" className="btn btn-main min-h-[52px] px-7 hover:bg-[#b81a38]">View all outfits</Link>
          <a href={buildWhatsAppUrl()} target="_blank" rel="noopener" className="btn min-h-[52px] border border-gold/70 px-6 hover:bg-white/10">
            <MessageCircle size={18} />WhatsApp
          </a>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 gap-[3px]">
        {HERO_PANELS.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className="group relative min-w-0 flex-1 overflow-hidden transition-[flex-grow] duration-500 ease-out hover:grow-[1.7] focus-visible:grow-[1.7] motion-reduce:transition-none"
          >
            <Image src={p.src} alt={p.alt} loading="eager" sizes="30vw" className="absolute inset-0 size-full object-cover" style={{objectPosition: p.focus}} />
            <span className="absolute inset-x-0 bottom-0 flex h-16 items-center justify-between whitespace-nowrap bg-navy/85 px-4 font-display text-lg transition-colors group-hover:bg-ruby xl:px-5 xl:text-[21px]">
              {p.label}
              <ChevronRight size={18} className="max-xl:hidden" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Home() {
  const picks = OUTFITS.filter((o) => o.category === 'Sarees' || o.category === 'Suits');
  const others = OUTFITS.filter((o) => !picks.includes(o));

  return (
    <>
      <DesktopHero />

      {/* Search sits on the navy bar, like an app header */}
      <div className="on-navy bg-navy px-4 pb-3 lg:hidden">
        <Link href="/search" className="flex h-11 items-center gap-2.5 rounded-[10px] bg-white px-3.5 text-[15px] text-plum">
          <Search size={18} />
          Search sarees, suits, colours
        </Link>
      </div>

      <div className="wrap flex flex-col gap-6 pt-4 lg:gap-20 lg:pt-20 [&>*]:min-w-0">
        <nav aria-label="Categories" className="grid grid-cols-4 gap-2.5 lg:hidden">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/shop/${c.slug}`} className="text-center text-[13px] font-medium active:opacity-80">
              <span className="mx-auto mb-1.5 block aspect-square max-w-[104px] overflow-hidden rounded-full border border-gold p-[3px]">
                <Image src={c.src} alt="" sizes="104px" className="size-full rounded-full object-cover object-[50%_10%]" />
              </span>
              <span className="whitespace-nowrap">{c.name}</span>
            </Link>
          ))}
        </nav>

        <section aria-label="Collections" className="lg:hidden">
          <div className="rail -mx-4 snap-mandatory scroll-px-4 gap-2.5 px-4">
            {BANNERS.map((b, i) => (
              <Link
                key={b.href}
                href={b.href}
                className="on-navy flex h-[164px] w-[88%] max-w-[400px] shrink-0 snap-start overflow-hidden rounded-[14px] text-ivory active:opacity-90"
                style={{background: b.bg}}
              >
                <span className="flex flex-1 flex-col items-start justify-between p-4">
                  <span role="heading" aria-level={i === 0 ? 1 : 2} className="text-balance font-display text-[21px] leading-[1.2]">
                    {b.title}
                  </span>
                  <span className="rounded-lg bg-ivory px-3 py-1.5 text-sm font-semibold text-navy">{b.cta}</span>
                </span>
                <Image src={b.src} alt="" sizes="150px" loading={i === 0 ? 'eager' : 'lazy'} className="h-full w-[38%] object-cover object-[50%_14%]" />
              </Link>
            ))}
          </div>
        </section>

        <section>
          <Heading href="/shop" link="See all">Sarees and suits</Heading>
          <div className="rail gap-3 max-lg:-mx-4 max-lg:scroll-px-4 max-lg:px-4 lg:grid lg:grid-cols-6 lg:gap-5 xl:gap-6">
            {picks.map((item) => (
              <OutfitCard key={item.id} item={item} className="w-[132px] shrink-0 snap-start lg:w-auto" />
            ))}
          </div>
        </section>

        <section className="lg:relative lg:left-1/2 lg:w-screen lg:-translate-x-1/2">
          <div className="lg:hidden">
            <Heading>In our shop window</Heading>
            <p className="-mt-1.5 mb-2.5 text-sm text-plum">Tap an outfit to see it.</p>
          </div>
          <ShopWindow />
        </section>

        <section className="lg:order-1 lg:-mt-4 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:border-y lg:border-line lg:py-9">
          <div className="lg:[&>div]:mb-0"><Heading>Shop by colour</Heading></div>
          <div className="grid grid-cols-7 gap-1 lg:flex lg:gap-8 xl:gap-12">
            {TONES.map((t) => (
              <Link key={t.name} href={`/colour/${toneSlug(t.name)}`} className="group flex flex-col items-center gap-1.5 text-xs font-medium active:opacity-80 lg:gap-2.5 lg:text-[15px]">
                <span className="size-10 rounded-full border border-navy/15 outline-offset-4 outline-navy lg:size-16 lg:group-hover:outline" style={{background: t.hex}} />
                {t.name}
              </Link>
            ))}
          </div>
        </section>

        <section>
          <Heading href="/shop" link={`All ${OUTFITS.length}`}>Gowns and Indo-Western</Heading>
          <div className="grid grid-cols-2 gap-x-3 gap-y-4 min-[480px]:grid-cols-3 lg:grid-cols-6 lg:gap-5 xl:gap-6">
            {others.map((item) => <OutfitCard key={item.id} item={item} />)}
          </div>
        </section>

        <section className="on-navy rounded-[14px] bg-navy p-4 text-ivory lg:hidden">
          <h2 className="text-[21px]">See it in person</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ivory/80">
            Mall Road, opposite Shree and Cantabil, Central Market, Tilak Nagar
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              {label: 'Call', href: BOUTIQUE.phoneHref, Icon: Phone},
              {label: 'WhatsApp', href: buildWhatsAppUrl(), Icon: MessageCircle},
              {label: 'Directions', href: BOUTIQUE.mapsUrl, Icon: Navigation},
            ].map(({label, href, Icon}) => (
              <a key={label} href={href} className="flex h-[66px] flex-col items-center justify-center gap-1.5 rounded-[10px] bg-white/10 text-[13px] font-medium active:bg-white/20">
                <Icon size={20} strokeWidth={1.7} className="text-gold" />
                {label}
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
