import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {Outfit} from '@/components/Outfit';
import {Screen} from '@/components/Screen';
import {OUTFITS, findOutfit} from '@/data/boutique';

type Props = {params: Promise<{id: string}>};

export const generateStaticParams = () => OUTFITS.map((o) => ({id: o.id}));

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const item = findOutfit((await params).id);
  if (!item) return {};
  return {title: item.title, description: item.description, openGraph: {title: item.title, images: [item.src.src]}};
}

export default async function Page({params}: Props) {
  const {id} = await params;
  if (!findOutfit(id)) notFound();
  return <Screen key={id} outfit><Outfit id={id} /></Screen>;
}
