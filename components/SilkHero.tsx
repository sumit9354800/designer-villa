'use client';

import {MessageCircle, Pause, Play} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import {useEffect, useState, type CSSProperties} from 'react';
import {buildWhatsAppUrl, findOutfit} from '@/data/boutique';
import {LOOKS} from '@/data/looks';
import {SilkCanvas} from './SilkCanvas';

const SECONDS = 6;

/** Magazine-cover hero: moving silk, a giant collection name, and the model in front of it. */
export function SilkHero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const look = LOOKS[index];

  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % LOOKS.length), SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [playing, index]);

  const choose = (i: number) => {
    setIndex(i);
    setPlaying(false);
  };

  return (
    <section
      aria-label="Collections"
      className="on-navy relative isolate h-[min(560px,72svh)] min-h-[440px] overflow-hidden text-ivory transition-colors duration-1000 lg:-mt-[88px] lg:h-svh lg:max-h-[1000px] lg:min-h-[640px]"
      style={{background: look.silk}}
    >
      <SilkCanvas color={look.silk} />

      {LOOKS.map((l, i) => {
        const on = i === index;
        return (
          <div key={l.word} aria-hidden={!on} className="hero-look absolute inset-0" data-on={on}>
            <p
              aria-hidden="true"
              className="hero-word absolute inset-x-0 top-[4%] whitespace-nowrap text-center font-display leading-none lg:top-[13%]"
              style={{fontSize: l.word.length > 8 ? 'min(14.6vw, 42svh)' : 'min(30vw, 52svh)'}}
            >
              {l.word}
            </p>
            <Image
              src={l.cut}
              alt={on ? findOutfit(l.outfitId)?.alt ?? l.word : ''}
              loading="eager"
              fetchPriority={i === 0 ? 'high' : 'low'}
              sizes="(min-width: 1024px) 640px, 340px"
              className="hero-model absolute left-1/2 top-[9%] w-auto max-w-none max-lg:left-[60%] lg:top-[14%]"
              style={{height: `${l.scale * 100}%`, '--face': `${l.face * -100}%`} as CSSProperties}
            />
          </div>
        );
      })}

      {/* Keeps the words readable over bright folds */}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(12_10_20/.9),rgb(12_10_20/.35)_34%,transparent_58%)] lg:bg-[linear-gradient(to_top,rgb(12_10_20/.72),transparent_46%),linear-gradient(to_bottom,rgb(12_10_20/.72),transparent_22%)]" />

      <div className="wrap absolute inset-x-0 bottom-0 pb-5 lg:flex lg:items-end lg:justify-between lg:gap-10 lg:pb-14">
        <div className="lg:max-w-[430px]">
          <h1 className="max-w-[15ch] text-[27px] leading-[1.12] lg:max-w-none lg:text-[clamp(34px,3vw,50px)]">
            Sarees and suits, chosen for your occasion
          </h1>
          <div className="mt-4 flex gap-2.5 lg:mt-7 lg:gap-3">
            <Link href={look.href} className="btn bg-ivory text-navy lg:min-h-14 lg:px-8 lg:hover:bg-white">
              See {look.word === 'Indo-Western' ? look.word : look.word.toLowerCase()}
            </Link>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener" className="btn border border-ivory/50 lg:min-h-14 lg:px-6 lg:hover:bg-white/10">
              <MessageCircle size={18} />WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-4 flex items-end gap-2 lg:mt-0 lg:gap-3">
          {LOOKS.map((l, i) => (
            <button
              key={l.word}
              type="button"
              aria-label={`Show ${l.word}`}
              aria-pressed={i === index}
              onClick={() => choose(i)}
              className="group relative flex-1 pt-3 text-left text-[13px] lg:w-[104px] lg:flex-none lg:pt-0 lg:text-[15px]"
            >
              <span
                className={`relative hidden h-[124px] overflow-hidden rounded-[4px] transition lg:block ${i === index ? 'ring-2 ring-ivory' : 'opacity-75 group-hover:opacity-100'}`}
                style={{background: l.silk}}
              >
                <Image src={l.cut} alt="" sizes="160px" className="absolute left-1/2 top-3 h-[230%] w-auto max-w-none" style={{translate: `${l.face * -100}%`}} />
              </span>
              <span className="relative mb-2 block h-[3px] overflow-hidden rounded-full bg-ivory/30 lg:mt-3">
                {i === index && (
                  <span key={`${index}${playing}`} className={`absolute inset-0 bg-gold ${playing ? 'hero-progress' : ''}`} style={{animationDuration: `${SECONDS}s`}} />
                )}
              </span>
              <span className={`block whitespace-nowrap ${i === index ? '' : 'text-ivory/70'}`}>{l.word}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            className="-mb-3 -mr-3 grid size-11 shrink-0 place-items-center"
          >
            {playing ? <Pause size={17} /> : <Play size={17} />}
          </button>
        </div>
      </div>
    </section>
  );
}
