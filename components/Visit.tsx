import {ChevronRight, MessageCircle, Navigation, Phone} from 'lucide-react';
import Image from 'next/image';
import {BOUTIQUE, WINDOW_PHOTO, buildWhatsAppUrl} from '@/data/boutique';

export function Visit() {
  const rows = [
    {title: 'Call', text: BOUTIQUE.phoneDisplay, href: BOUTIQUE.phoneHref, Icon: Phone},
    {title: 'WhatsApp', text: 'Ask about an outfit, size or price', href: buildWhatsAppUrl(), Icon: MessageCircle},
    {title: 'Directions', text: 'Open in Google Maps', href: BOUTIQUE.mapsUrl, Icon: Navigation},
  ];
  return (
    <div className="lg:-mb-20 lg:grid lg:min-h-[620px] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <Image
        src={WINDOW_PHOTO.src}
        alt={WINDOW_PHOTO.alt}
        loading="eager"
        sizes="(min-width: 1024px) 58vw, 100vw"
        className="h-[230px] w-full object-cover object-top lg:h-full lg:object-[35%_0%]"
      />
      <div className="px-4 pt-5 lg:flex lg:max-w-[620px] lg:flex-col lg:justify-center lg:px-14 lg:py-16 xl:px-20">
        <h1 className="text-[25px] lg:text-[52px]">Visit the shop</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-plum lg:mt-5 lg:text-lg">{BOUTIQUE.address}</p>
        {BOUTIQUE.timings && <p className="mt-2 text-[15px] font-medium lg:text-lg">{BOUTIQUE.timings}</p>}
        <ul className="mt-5 divide-y divide-line overflow-hidden rounded-[12px] border border-line bg-white lg:mt-8">
          {rows.map(({title, text, href, Icon}) => (
            <li key={title}>
              <a href={href} className="flex min-h-[66px] items-center gap-3.5 px-4 hover:bg-pearl active:bg-pearl lg:min-h-[78px] lg:px-5">
                <Icon size={21} strokeWidth={1.7} className="shrink-0 text-ruby" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold lg:text-base">{title}</span>
                  <span className="block text-sm text-plum tabular-nums lg:text-[15px]">{text}</span>
                </span>
                <ChevronRight size={18} className="text-plum" />
              </a>
            </li>
          ))}
        </ul>
        {BOUTIQUE.instagramUrl && <a href={BOUTIQUE.instagramUrl} className="btn btn-line mt-3 w-full">Instagram</a>}
      </div>
    </div>
  );
}
