import {ChevronRight} from 'lucide-react';
import type {StaticImageData} from 'next/image';
import Image from 'next/image';
import Link from 'next/link';

interface FeaturePanelProps {
  title: string;
  cta: string;
  href: string;
  cut: StaticImageData;
  silk: string;
}

/** Silk panel with a zari hem; the model steps out over its top edge. */
export function FeaturePanel({title, cta, href, cut, silk}: FeaturePanelProps) {
  return (
    <Link href={href} className="on-navy group relative mt-7 block h-[196px] text-ivory lg:mt-0 lg:h-full lg:min-h-[560px]">
      <span className="silk absolute inset-0 rounded-[14px] lg:rounded-[4px]" style={{backgroundColor: silk}} />
      <span className="absolute inset-x-0 -top-7 bottom-0 overflow-hidden rounded-b-[14px] lg:-top-14 lg:rounded-b-[4px]">
        <Image
          src={cut}
          alt=""
          sizes="(min-width: 1024px) 460px, 240px"
          className="absolute right-2 top-0 h-[205%] w-auto max-w-none origin-top transition-transform duration-700 motion-safe:group-hover:scale-[1.03] lg:left-1/2 lg:right-auto lg:h-[116%] lg:-translate-x-1/2"
        />
      </span>
      <span className="absolute inset-0 rounded-[14px] bg-gradient-to-r from-black/45 via-black/10 to-transparent lg:rounded-[4px] lg:bg-gradient-to-t lg:from-black/85 lg:via-black/25 lg:to-transparent lg:to-55%" />
      <span className="absolute inset-x-0 bottom-0 flex h-[196px] flex-col justify-between p-4 pb-10 lg:h-auto lg:p-8 lg:pb-14">
        <span className="max-w-[10ch] text-balance font-display text-[23px] leading-[1.12] lg:max-w-[14ch] lg:text-[36px]">{title}</span>
        <span className="flex items-center text-[15px] font-semibold lg:mt-3 lg:text-base">{cta}<ChevronRight size={17} /></span>
      </span>
      <span className="zari absolute inset-x-0 bottom-2" />
    </Link>
  );
}
