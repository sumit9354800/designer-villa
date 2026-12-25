import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {Screen} from '@/components/Screen';
import {Shop} from '@/components/Shop';
import {CATEGORIES} from '@/data/boutique';

type Props = {params: Promise<{category: string}>};
const find = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export const generateStaticParams = () => CATEGORIES.map((c) => ({category: c.slug}));

export async function generateMetadata({params}: Props): Promise<Metadata> {
  return {title: find((await params).category)?.name};
}

export default async function Page({params}: Props) {
  const {category} = await params;
  if (!find(category)) notFound();
  return <Screen><Shop category={category} /></Screen>;
}
