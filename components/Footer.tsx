import {MessageCircle, Navigation, Phone} from 'lucide-react';
import Link from 'next/link';
import {BOUTIQUE, CATEGORIES, buildWhatsAppUrl} from '@/data/boutique';
import {Crest} from './Crest';

/** Desktop only: phones have the tab bar and the Visit screen instead. */
export function Footer() {
  const link = 'inline-block py-1.5 text-ivory/80 hover:text-gold';
  return (
    <footer className="on-navy relative mt-28 hidden bg-navy pt-[26px] text-ivory lg:block">
      <span className="zari absolute inset-x-0 top-0 rotate-180" />
      <div className="wrap grid grid-cols-[minmax(0,1.5fr)_auto_auto_minmax(280px,0.8fr)] gap-x-14 py-16 xl:gap-x-24">
        <div>
          <div className="flex items-center gap-4">
            <Crest size={58} />
            <p className="font-display text-[32px] leading-none">{BOUTIQUE.brandName}</p>
          </div>
          <p className="mt-6 max-w-[46ch] leading-relaxed text-ivory/80">{BOUTIQUE.address}</p>
          {BOUTIQUE.timings && <p className="mt-2 text-ivory/80">{BOUTIQUE.timings}</p>}
        </div>

        <nav aria-label="Footer collections">
          <h2 className="mb-3 text-xl">Collections</h2>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/shop/${c.slug}`} className={link}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer pages">
          <h2 className="mb-3 text-xl">Shop</h2>
          <ul>
            <li><Link href="/shop" className={link}>All outfits</Link></li>
            <li><Link href="/saved" className={link}>Saved</Link></li>
            <li><Link href="/bag" className={link}>Bag</Link></li>
            <li><Link href="/visit" className={link}>Visit us</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-xl">Talk to the shop</h2>
          <div className="flex flex-col gap-2.5">
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener" className="btn bg-ivory text-navy hover:bg-white">
              <MessageCircle size={18} />Chat on WhatsApp
            </a>
            <a href={BOUTIQUE.phoneHref} className="btn border border-ivory/35 tabular-nums hover:border-gold">
              <Phone size={18} />{BOUTIQUE.phoneDisplay}
            </a>
            <a href={BOUTIQUE.mapsUrl} target="_blank" rel="noopener" className="btn border border-ivory/35 hover:border-gold">
              <Navigation size={18} />Get directions
            </a>
          </div>
          {BOUTIQUE.instagramUrl && (
            <a href={BOUTIQUE.instagramUrl} target="_blank" rel="noopener" className={`${link} mt-3`}>Instagram</a>
          )}
        </div>
      </div>
      <div className="border-t border-gold/30">
        <p className="wrap py-5 text-sm text-ivory/70">{BOUTIQUE.fullName}, {BOUTIQUE.locality}</p>
      </div>
    </footer>
  );
}
