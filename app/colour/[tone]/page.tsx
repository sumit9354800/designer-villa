import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {Screen} from '@/components/Screen';
import {Shop} from '@/components/Shop';
import {TONES, toneSlug} from '@/data/boutique';

type Props = {params: Promise<{tone: string}>};
const find = (slug: string) => TONES.find((t) => toneSlug(t.name) === slug);

export const generateStaticParams = () => TONES.map((t) => ({tone: toneSlug(t.name)}));

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const tone = find((await params).tone);
  return {title: tone && `${tone.name} outfits`};
}

export default async function Page({params}: Props) {
  const {tone} = await params;
  if (!find(tone)) notFound();
  return <Screen><Shop tone={tone} /></Screen>;
}
